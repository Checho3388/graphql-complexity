from typing import Any

from graphql import Visitor, parse, visit

from graphql_complexity.estimators.base import ComplexityEstimator

DIRECTIVE_ESTIMATOR_FIELD_COMPLEXITY_NAME = "value"
DEFAULT_COMPLEXITY_DIRECTIVE_NAME = "complexity"
DEFAULT_COMPLEXITY_VALUE = 1


class DirectivesVisitor(Visitor):
    """Collect directive costs keyed by ``"Type.field"``."""

    def __init__(self, directive_name: str, collector: dict[str, int]):
        self._collector = collector
        self.directive_name = directive_name
        self.interfaces: dict[str, set[str]] = {}
        self._type_name = None
        super().__init__()

    def _enter_type(self, node, *_):
        self._type_name = node.name.value
        self.interfaces.setdefault(self._type_name, set()).update(i.name.value for i in node.interfaces or ())

    enter_object_type_definition = enter_object_type_extension = _enter_type
    enter_interface_type_definition = enter_interface_type_extension = _enter_type

    def enter_field_definition(self, node, key, parent, path, ancestors):
        for directive in node.directives or ():
            if directive.name.value == self.directive_name:
                complexity = next(
                    arg.value.value
                    for arg in directive.arguments or ()
                    if arg.name.value == DIRECTIVE_ESTIMATOR_FIELD_COMPLEXITY_NAME
                )
                self._collector[f"{self._type_name}.{node.name.value}"] = int(complexity)
                break


def _inherit_interface_costs(costs: dict[str, int], interfaces: dict[str, set[str]]) -> dict[str, int]:
    """Fill in costs that are only declared on the other side of an ``implements``.

    A type's own annotation always wins. Otherwise it inherits the interface's,
    and an unannotated interface field takes its most expensive implementation.
    """
    from_interfaces: dict[str, int] = {}
    from_implementations: dict[str, int] = {}
    for type_name, implemented in interfaces.items():
        for path, cost in costs.items():
            owner, field_name = path.split(".")
            for interface in implemented:
                if owner == interface:
                    target = f"{type_name}.{field_name}"
                    from_interfaces[target] = max(cost, from_interfaces.get(target, 0))
                if owner == type_name:
                    target = f"{interface}.{field_name}"
                    from_implementations[target] = max(cost, from_implementations.get(target, 0))
    return {**from_implementations, **from_interfaces, **costs}


class DirectivesEstimator(ComplexityEstimator):
    """Reads the own cost of each field from a directive in the schema.

    Fields without the directive take the cost declared through an interface, if any, or
    ``missing_complexity``. Arguments don't change a field's own cost.

    Example:
        Given the following schema:
        ```qgl
            directive @complexity(
              value: Int!
            ) on FIELD_DEFINITION

            type Query {
              oneField: String @complexity(value: 5)
              otherField: String @complexity(value: 1)
            }
        ```
        The complexity of the fields will be:
            - oneField: 5
            - otherField: 1
        And the total complexity will be 6.
    """

    def __init__(
        self,
        schema: str,
        directive_name: str = DEFAULT_COMPLEXITY_DIRECTIVE_NAME,
        missing_complexity: int = DEFAULT_COMPLEXITY_VALUE,
    ):
        self.__directive_name = directive_name
        self.__missing_complexity = int(missing_complexity)
        self.__complexity_map = self.collect_from_schema(schema=schema, directive_name=directive_name)
        super().__init__()

    @staticmethod
    def collect_from_schema(schema: str, directive_name: str) -> dict[str, int]:
        collector: dict[str, Any] = {}
        ast = parse(schema)
        visitor = DirectivesVisitor(collector=collector, directive_name=directive_name)
        visit(ast, visitor)
        return _inherit_interface_costs(collector, visitor.interfaces)

    def get_field_complexity(self, node, type_info, path) -> int:
        parent = type_info.get_parent_type()
        path_key = f"{parent.name if parent else None}.{node.name.value}"
        return self.__complexity_map.get(path_key, self.__missing_complexity)
