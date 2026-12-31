from __future__ import annotations

import dataclasses
import logging
from typing import TYPE_CHECKING, Any

from graphql import GraphQLError, GraphQLList, GraphQLNonNull, get_nullable_type

from graphql_complexity.evaluator.utils import get_node_argument_value, is_meta_type

if TYPE_CHECKING:
    from graphql import FieldNode, TypeInfo

    from graphql_complexity.config import Config

logger = logging.getLogger(__name__)

CONNECTION_LIST_FIELDS = ("edges", "nodes")


@dataclasses.dataclass(kw_only=True)
class ComplexityNode:
    name: str
    parent: ComplexityNode = None
    children: list[ComplexityNode] = dataclasses.field(default_factory=list)

    def evaluate(self, size: int | None = None) -> int:
        """Return the cost; ``size`` is the page size of an enclosing connection."""
        raise NotImplementedError

    def describe(self, depth=0, size: int | None = None) -> str:
        """Return a friendly representation of the node and its children complexity."""
        return (
            f"{chr(9) * depth}{self.name} ({self.__class__.__name__}) = {self.evaluate(size)}"
            + f"{chr(10) if self.children else ''}"
            + "\n".join(c.describe(depth=depth + 1, size=self.child_size(size)) for c in self.children)
        )

    def child_size(self, size: int | None) -> int | None:
        """Return the connection page size that applies to this node's children."""
        return None

    def add_child(self, node: ComplexityNode) -> None:
        """Add a child to the current node."""
        if not isinstance(node, ComplexityNode):
            raise TypeError(f"Children must be ComplexityNode instances, got {type(node)}")
        self.children.append(node)
        node.parent = self


@dataclasses.dataclass(kw_only=True)
class RootNode(ComplexityNode):
    # Cost of a fragment definition per page size, so repeated spreads don't recompute it.
    cached_costs: dict[int | None, int] = dataclasses.field(default_factory=dict, repr=False)

    def child_size(self, size):
        return size

    def evaluate(self, size: int | None = None) -> int:
        return sum(child.evaluate(size) for child in self.children)


@dataclasses.dataclass
class FragmentSpreadNode(ComplexityNode):
    fragments_definition: dict
    _evaluating: bool = dataclasses.field(default=False, repr=False)

    def evaluate(self, size: int | None = None) -> int:
        fragment = self.fragments_definition.get(self.name)
        if not fragment:
            return 0
        if size in fragment.cached_costs:
            return fragment.cached_costs[size]
        if self._evaluating:
            raise GraphQLError(f"Fragment cycle detected at '{self.name}'")
        self._evaluating = True
        try:
            fragment.cached_costs[size] = fragment.evaluate(size)
            return fragment.cached_costs[size]
        finally:
            self._evaluating = False


@dataclasses.dataclass
class Field(ComplexityNode):
    complexity: int

    def evaluate(self, size: int | None = None) -> int:
        return self.complexity + sum(child.evaluate() for child in self.children)


@dataclasses.dataclass
class ListField(Field):
    count: int

    def multiplier(self, size: int | None = None) -> int:
        return self.count

    def evaluate(self, size: int | None = None) -> int:
        return self.complexity + self.multiplier(size) * sum(child.evaluate() for child in self.children)


@dataclasses.dataclass
class ConnectionField(Field):
    """A field returning a connection, holding the page size requested for it."""

    size: int

    def child_size(self, size):
        return self.size

    def evaluate(self, size: int | None = None) -> int:
        return self.complexity + sum(child.evaluate(self.size) for child in self.children)


@dataclasses.dataclass
class ConnectionList(ListField):
    """``edges`` or ``nodes`` of a connection, sized by the enclosing field."""

    def multiplier(self, size: int | None = None) -> int:
        return self.count if size is None else size


@dataclasses.dataclass
class SkippedField(ComplexityNode):
    wraps: ComplexityNode

    @classmethod
    def wrap(cls, node: ComplexityNode):
        wrapper = cls(
            name=node.name,
            parent=node.parent,
            children=node.children,
            wraps=node,
        )
        node.parent.children.remove(node)
        node.parent.add_child(wrapper)
        return wrapper

    def evaluate(self, size: int | None = None) -> int:
        return 0


class MetaField(ComplexityNode):
    def evaluate(self, size: int | None = None) -> int:
        return 0


def build_node(
    node: FieldNode,
    type_info: TypeInfo,
    complexity: int,
    variables: dict[str, Any],
    config: Config,
) -> ComplexityNode:
    """Build a complexity node from a field node."""
    type_ = type_info.get_type()
    if is_meta_type(type_, node):
        return MetaField(name=node.name.value)
    while isinstance(type_, GraphQLNonNull):
        type_ = type_.of_type
    if isinstance(type_, GraphQLList):
        return build_list_node(node, type_info, complexity, variables, config)
    if config.connections:
        size = _connection_size(node, type_, type_info, variables, config)
        if size is not None:
            return ConnectionField(name=node.name.value, complexity=complexity, size=size)
    return Field(
        name=node.name.value,
        complexity=complexity,
    )


def build_list_node(
    node: FieldNode,
    type_info: TypeInfo,
    complexity: int,
    variables: dict[str, Any],
    config: Config,
) -> ListField:
    """Build a list complexity node from a field node."""
    if config.count_arg_name:
        count = _list_size(node, type_info, variables, config)
    else:
        count = 1

    is_connection_list = (
        config.connections
        and config.count_arg_name
        and node.name.value in CONNECTION_LIST_FIELDS
        and _is_connection(type_info.get_parent_type())
    )
    node_class = ConnectionList if is_connection_list else ListField
    return node_class(
        name=node.name.value,
        complexity=complexity,
        count=_clamp(count, config),
    )


def _clamp(count: int, config: Config) -> int:
    """Keep a multiplier between zero and ``config.max_multiplier``."""
    count = max(0, count)
    if config.max_multiplier is not None:
        count = min(count, config.max_multiplier)
    return count


def _size_names(config: Config) -> tuple[str, ...]:
    names = config.count_arg_name
    if not names:
        return ()
    return (names,) if isinstance(names, str) else tuple(names)


def _is_connection(type_) -> bool:
    """Return True for a type with a list field named ``edges`` or ``nodes``."""
    fields = getattr(type_, "fields", {})
    for name in CONNECTION_LIST_FIELDS:
        field = fields.get(name)
        if field is not None and isinstance(get_nullable_type(field.type), GraphQLList):
            return True
    return False


def _connection_size(node, type_, type_info, variables, config) -> int | None:
    """Return the page size of a connection field, or None if it isn't a sized connection."""
    field_def = type_info.get_field_def()
    if field_def is None or not _is_connection(type_):
        return None
    if not any(name in field_def.args for name in _size_names(config)):
        return None
    return _clamp(_list_size(node, type_info, variables, config), config)


def _list_size(node: FieldNode, type_info: TypeInfo, variables: dict[str, Any], config: Config) -> int:
    """Return the largest size among the configured arguments of a list field."""
    sizes = []
    for name in _size_names(config):
        try:
            value = get_node_argument_value(node=node, arg_name=name, variables=variables, type_info=type_info)
            sizes.append(int(value))
        except (TypeError, ValueError):
            logger.debug("Missing or invalid value for argument '%s' in node '%s'", name, node)

    return max(sizes, default=config.count_missing_arg_value)
