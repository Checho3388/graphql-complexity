from __future__ import annotations

from functools import lru_cache
from typing import TYPE_CHECKING, Any

from graphql import (
    DocumentNode,
    GraphQLError,
    OperationDefinitionNode,
    TypeInfo,
    TypeInfoVisitor,
    parse,
    print_ast,
    value_from_ast_untyped,
    visit,
)

from . import nodes
from .visitor import ComplexityVisitor

if TYPE_CHECKING:
    from graphql import GraphQLSchema

    from ..config import Config
    from ..estimators import ComplexityEstimator


# The document is visited once per distinct set of variable defaults. This bounds
# visits x document characters, so a small request can't cause quadratic work.
MAX_REPEATED_VISIT_LENGTH = 500_000


@lru_cache(maxsize=256)
def _parse_cached(query: str) -> DocumentNode:
    return parse(query)


def get_complexity(
    query: str | DocumentNode,
    schema: GraphQLSchema,
    estimator: ComplexityEstimator,
    config: Config = None,
    variables: dict[str, Any] | None = None,
) -> int:
    """Calculate query complexity, resolving supplied operation variables."""
    tree = build_complexity_tree(query, schema, estimator, config, variables)

    return tree.evaluate()


def build_complexity_tree(
    query: str | DocumentNode,
    schema: GraphQLSchema,
    estimator: ComplexityEstimator,
    config: Config | None = None,
    variables: dict[str, Any] | None = None,
) -> nodes.ComplexityNode:
    """Calculate the complexity of a query using the provided estimator."""
    ast = query if isinstance(query, DocumentNode) else _parse_cached(query)
    root = nodes.RootNode(name="root")

    # Fragments depend on the variables of the operation using them, so operations
    # with different defaults are visited separately.
    groups = _group_by_variables(ast, variables or {})
    if len(groups) > 1 and len(groups) * _document_length(ast) > MAX_REPEATED_VISIT_LENGTH:
        raise GraphQLError("Too many operations with different variable defaults")

    for operations, operation_variables in groups:
        type_info = TypeInfo(schema)
        visitor = ComplexityVisitor(
            estimator=estimator,
            type_info=type_info,
            config=config,
            variables=operation_variables,
            operations=operations,
        )
        visit(ast, TypeInfoVisitor(type_info, visitor))
        for child in visitor.complexity_tree.children:
            root.add_child(child)

    return root


def _document_length(ast: DocumentNode) -> int:
    return ast.loc.end if ast.loc else len(print_ast(ast))


def _group_by_variables(
    ast: DocumentNode, variables: dict[str, Any]
) -> list[tuple[list[OperationDefinitionNode], dict[str, Any]]]:
    """Group the operations that share the same variable values, defaults included."""
    groups: dict[tuple, tuple[list[OperationDefinitionNode], dict[str, Any]]] = {}
    for operation in ast.definitions:
        if not isinstance(operation, OperationDefinitionNode):
            continue
        defaults = {
            definition.variable.name.value: definition.default_value
            for definition in operation.variable_definitions or ()
            if definition.default_value is not None and definition.variable.name.value not in variables
        }
        key = tuple(sorted((name, print_ast(value)) for name, value in defaults.items()))
        if key not in groups:
            values = {name: value_from_ast_untyped(value) for name, value in defaults.items()}
            groups[key] = ([], {**variables, **values})
        groups[key][0].append(operation)
    return list(groups.values())
