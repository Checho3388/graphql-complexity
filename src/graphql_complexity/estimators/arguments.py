from graphql import Undefined, value_from_ast_untyped

from graphql_complexity.estimators.base import ComplexityEstimator
from graphql_complexity.evaluator.utils import get_argument_default


class ArgumentsEstimator(ComplexityEstimator):
    """
    Estimates complexity by multiplying a base value by
    numeric argument values (e.g. first, limit) or by the length of list arguments (e.g. ids).

    On a list field, this pays for the items returned. What each item selects is multiplied
    separately, by the size read from ``Config.count_arg_name`` (``first`` by default), so
    set both when your lists use another argument.

    Example:
        With ``ArgumentsEstimator(multipliers=["first"])``,
        ``{ users(first: 10) { id name } }`` costs 10 + 10 * (1 + 1) = 30.

    Usage:
        estimator = ArgumentsEstimator(
            multipliers=["limit", "first", "ids"],
            default_complexity=1,
        )
    """

    def __init__(
        self,
        multipliers: list[str],
        default_complexity: int = 1,
    ):
        self.multipliers = multipliers
        self.default_complexity = default_complexity

    def get_field_complexity(self, node, type_info, path) -> int:
        return self.default_complexity * self._get_multiplier(node, type_info, {}, None)

    def get_field_complexity_with_variables(self, node, type_info, path, variables, max_multiplier=None) -> int:
        multiplier = self._get_multiplier(node, type_info, variables, max_multiplier)
        return self.default_complexity * multiplier

    def _get_multiplier(self, node, type_info, variables, max_multiplier) -> int:
        multiplier = self._multiplier_from_query(node, variables)
        if multiplier is None:
            # If the client omitted the argument, GraphQL may supply a schema default.
            multiplier = self._multiplier_from_schema_default(type_info)
        if multiplier is None:
            return 1
        return multiplier if max_multiplier is None else min(multiplier, max_multiplier)

    def _multiplier_from_query(self, node, variables) -> int | None:
        for arg in node.arguments or []:
            if arg.name.value not in self.multipliers:
                continue
            multiplier = self._extract_value(value_from_ast_untyped(arg.value, variables))
            if multiplier is not None:
                return multiplier
        return None

    def _multiplier_from_schema_default(self, type_info) -> int | None:
        field_def = type_info.get_field_def()
        if field_def is None:
            return None
        for name in self.multipliers:
            arg_def = field_def.args.get(name)
            if arg_def is None:
                continue
            default = get_argument_default(arg_def)
            if default is Undefined:
                continue
            multiplier = self._extract_value(default)
            if multiplier is not None:
                return multiplier
        return None

    def _extract_value(self, value) -> int | None:
        if isinstance(value, int) and not isinstance(value, bool):
            return max(0, value)
        if isinstance(value, list):
            return len(value)
        return None
