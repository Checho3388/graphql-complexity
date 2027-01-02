from __future__ import annotations

from typing import TYPE_CHECKING, Any

from graphql import (
    SKIP,
    GraphQLIncludeDirective,
    GraphQLSkipDirective,
    Undefined,
    Visitor,
)

from graphql_complexity.estimators.base import ComplexityEstimator

from ..config import Config
from . import nodes
from .utils import get_node_argument_value

if TYPE_CHECKING:
    from collections.abc import Iterable

    from graphql import DirectiveNode, OperationDefinitionNode, TypeInfo


class ComplexityVisitor(Visitor):
    """Visitor that calculates the complexity of the operations in the document.
    The complexity is calculated by visiting the document and using the
    ComplexityEstimator to get the complexity of each field.

    The complexity of a field is its own cost plus the complexity of the fields it
    selects, which is multiplied by the requested size when the field is a list.

    The complexity of the operations is calculated by summing the complexity of
    the fields in the operation.
    """

    def __init__(
        self,
        estimator: ComplexityEstimator,
        type_info: TypeInfo,
        config: Config = None,
        variables: dict[str, Any] | None = None,
        operations: Iterable[OperationDefinitionNode] | None = None,
    ):
        if not isinstance(estimator, ComplexityEstimator):
            raise ValueError("Estimator must be of type 'ComplexityEstimator'")
        self.config = config or Config()
        self.estimator: ComplexityEstimator = estimator
        self.variables = dict(variables or {})
        self._operation_ids = None if operations is None else {id(operation) for operation in operations}
        self.type_info = type_info
        self.fragments: dict[str, nodes.ComplexityNode] = {}
        self.root = nodes.RootNode(name="root")
        self.current_node = self.root
        self._previous_current_node = None
        super().__init__()

    @property
    def complexity_tree(self) -> nodes.ComplexityNode:
        """Return the complexity tree after visiting the document.
        The tree is represented by a RootNode with the complexity of the operations
        represented as Node children. Each node is evaluated returning the complexity."""
        return self.root

    def enter_operation_definition(self, node, *args, **kwargs):
        """Visit only the requested operations, if any were given."""
        return SKIP if self._operation_ids is not None and id(node) not in self._operation_ids else None

    def enter_field(self, node, key, parent, path, ancestors):
        """Add the complexity of the current field to the current complexity list."""
        complexity = self.estimator.get_field_complexity_with_variables(
            node,
            self.type_info,
            path,
            self.variables,
            self.config.max_multiplier,
        )

        cn = nodes.build_node(node, self.type_info, complexity, self.variables, self.config)
        self.current_node.add_child(cn)
        self.current_node = cn
        if self._is_skipped(node):
            # Children are still visited, but the wrapper makes them free.
            self.current_node = nodes.SkippedField.wrap(cn)

    def leave_field(self, node, key, parent, path, ancestors):
        self.current_node = self.current_node.parent

    def enter_fragment_definition(self, *args, **kwargs):
        """Start a new complexity list for the current fragment."""
        self._previous_current_node = self.current_node
        self.current_node = nodes.RootNode(name="fragment")

    def leave_fragment_definition(self, node, *args, **kwargs):
        """Add the current complexity list to the fragments dict."""
        self.fragments[node.name.value] = self.current_node
        self.current_node = self._previous_current_node

    def enter_inline_fragment(self, node, *args, **kwargs):
        """Leave out a skipped inline fragment, without affecting its parent."""
        return SKIP if self._is_skipped(node) else None

    def enter_fragment_spread(self, node, *args, **kwargs):
        """Add a lazy fragment to the current complexity list."""
        if self._is_skipped(node):
            return
        self.current_node.add_child(nodes.FragmentSpreadNode(name=node.name.value, fragments_definition=self.fragments))

    def _is_skipped(self, node) -> bool:
        """Return True if a ``@skip`` or ``@include`` on this selection excludes it."""
        return not all(should_include_field(directive, self.variables) for directive in node.directives or ())


def should_include_field(node: DirectiveNode, variables: dict[str, Any]) -> bool:
    """Check if a field should be ignored based on the 'skip' and 'include' directives."""
    if node.name.value in (GraphQLIncludeDirective.name, GraphQLSkipDirective.name):
        value = get_node_argument_value(node=node, arg_name="if", variables=variables)
        if value is None or value is Undefined:
            # The value is a variable that is only known at execution time. Be
            # conservative: count the field, otherwise a client could hide cost.
            return True
        if node.name.value == GraphQLIncludeDirective.name:
            return bool(value)
        return not bool(value)

    return True
