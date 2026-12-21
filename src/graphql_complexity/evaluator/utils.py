from __future__ import annotations

from typing import TYPE_CHECKING, Any

from graphql import (
    Undefined,
    get_named_type,
    is_introspection_type,
    value_from_ast_untyped,
)

if TYPE_CHECKING:
    from graphql import DirectiveNode, FieldNode


def get_argument_default(arg_def) -> Any:
    """Return an argument definition's default value, or Undefined if it has none.

    Supports graphql-core 3.2 (``default_value``) and 3.3 (``default`` holding a
    value or an AST literal).
    """
    value = getattr(arg_def, "default_value", Undefined)
    if value is not Undefined:
        return value
    default = getattr(arg_def, "default", None)
    if default is None:
        return Undefined
    if default.value is not Undefined:
        return default.value
    if default.literal is not None:
        return value_from_ast_untyped(default.literal)
    return Undefined


def get_node_argument_value(
    node: FieldNode | DirectiveNode,
    arg_name: str,
    variables: dict[str, Any],
    type_info=None,
) -> Any:
    """Return an argument's runtime value, including variable and schema defaults."""
    arg = next((arg for arg in node.arguments or () if arg.name.value == arg_name), None)
    if arg is not None:
        return value_from_ast_untyped(arg.value, variables)

    # GraphQL applies schema argument defaults when the client omits an argument.
    if type_info is not None:
        field_def = type_info.get_field_def()
        arg_def = field_def.args.get(arg_name) if field_def is not None else None
        if arg_def is not None:
            default = get_argument_default(arg_def)
            if default is not Undefined:
                return default

    raise ValueError(f"Value for {arg_name!r} not found in arguments")


def is_meta_type(type_, node) -> bool:
    """Return True if the field is a GraphQL meta field (__typename or introspection).

    Two cheap short-circuit checks run before the more expensive get_named_type /
    is_introspection_type calls:
      1. Exact match on "__typename" — the most common meta field.
      2. Prefix check on "__" — all meta fields share this prefix, so anything
         else can be rejected immediately without touching the type system.
    """
    name = node.name.value
    if name == "__typename":
        return True
    if not name.startswith("__"):
        return False

    unwrapped_type = get_named_type(type_)
    return unwrapped_type is not None and is_introspection_type(unwrapped_type)
