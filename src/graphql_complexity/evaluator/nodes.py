from __future__ import annotations

import dataclasses
import logging
from typing import TYPE_CHECKING, Any

from graphql import GraphQLError, GraphQLList, GraphQLNonNull

from graphql_complexity.evaluator.utils import get_node_argument_value, is_meta_type

if TYPE_CHECKING:
    from graphql import FieldNode, TypeInfo

    from graphql_complexity.config import Config

logger = logging.getLogger(__name__)


@dataclasses.dataclass(kw_only=True)
class ComplexityNode:
    name: str
    parent: ComplexityNode = None
    children: list[ComplexityNode] = dataclasses.field(default_factory=list)

    def evaluate(self) -> int:
        raise NotImplementedError

    def describe(self, depth=0) -> str:
        """Return a friendly representation of the node and its children complexity."""
        return (
            f"{chr(9) * depth}{self.name} ({self.__class__.__name__}) = {self.evaluate()}"
            + f"{chr(10) if self.children else ''}"
            + "\n".join(c.describe(depth=depth + 1) for c in self.children)
        )

    def add_child(self, node: ComplexityNode) -> None:
        """Add a child to the current node."""
        if not isinstance(node, ComplexityNode):
            raise TypeError(f"Children must be ComplexityNode instances, got {type(node)}")
        self.children.append(node)
        node.parent = self


@dataclasses.dataclass(kw_only=True)
class RootNode(ComplexityNode):
    # Set for fragment definitions once evaluated, so repeated spreads don't recompute it.
    cached_cost: int | None = dataclasses.field(default=None, repr=False)

    def evaluate(self) -> int:
        return sum(child.evaluate() for child in self.children)


@dataclasses.dataclass
class FragmentSpreadNode(ComplexityNode):
    fragments_definition: dict
    _evaluating: bool = dataclasses.field(default=False, repr=False)

    def evaluate(self):
        fragment = self.fragments_definition.get(self.name)
        if not fragment:
            return 0
        if fragment.cached_cost is not None:
            return fragment.cached_cost
        if self._evaluating:
            raise GraphQLError(f"Fragment cycle detected at '{self.name}'")
        self._evaluating = True
        try:
            fragment.cached_cost = fragment.evaluate()
            return fragment.cached_cost
        finally:
            self._evaluating = False


@dataclasses.dataclass
class Field(ComplexityNode):
    complexity: int

    def evaluate(self) -> int:
        return self.complexity + sum(child.evaluate() for child in self.children)


@dataclasses.dataclass
class ListField(Field):
    count: int

    def evaluate(self) -> int:
        return self.complexity + self.count * sum(child.evaluate() for child in self.children)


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

    def evaluate(self) -> int:
        return 0


class MetaField(ComplexityNode):
    def evaluate(self) -> int:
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

    count = max(0, count)
    if config.max_multiplier is not None:
        count = min(count, config.max_multiplier)
    return ListField(
        name=node.name.value,
        complexity=complexity,
        count=count,
    )


def _list_size(node: FieldNode, type_info: TypeInfo, variables: dict[str, Any], config: Config) -> int:
    """Return the largest size among the configured arguments of a list field."""
    names = config.count_arg_name
    if isinstance(names, str):
        names = (names,)

    sizes = []
    for name in names:
        try:
            value = get_node_argument_value(node=node, arg_name=name, variables=variables, type_info=type_info)
            sizes.append(int(value))
        except (TypeError, ValueError):
            logger.debug("Missing or invalid value for argument '%s' in node '%s'", name, node)

    return max(sizes, default=config.count_missing_arg_value)
