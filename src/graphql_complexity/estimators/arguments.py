from graphql import Undefined, value_from_ast_untyped

from graphql_complexity.evaluator.utils import get_argument_default
from graphql_complexity.estimators.base import ComplexityEstimator


class ArgumentsEstimator(ComplexityEstimator):
    """
    Estimates complexity by multiplying a base value by
    numeric argument values (e.g. first, limit, ids).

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

    def get_field_complexity_with_variables(
        self, node, type_info, path, variables, max_multiplier=None
    ) -> int:
        multiplier = self._get_multiplier(
            node, type_info, variables, max_multiplier
        )
        return self.default_complexity * multiplier

    def _get_multiplier(self, node, type_info, variables, max_multiplier) -> int:
        for arg in node.arguments or []:
            if arg.name.value not in self.multipliers:
                continue
            value = value_from_ast_untyped(arg.value, variables)
            multiplier = self._extract_value(value)
            if multiplier is not None:
                return (
                    min(multiplier, max_multiplier)
                    if max_multiplier is not None
                    else multiplier
                )

        # If the client omitted the argument, GraphQL may supply a schema default.
        field_def = type_info.get_field_def()
        if field_def is not None:
            for name in self.multipliers:
                arg_def = field_def.args.get(name)
                if arg_def is not None:
                    default = get_argument_default(arg_def)
                    if default is not Undefined:
                        multiplier = self._extract_value(default)
                        if multiplier is not None:
                            return (
                                min(multiplier, max_multiplier)
                                if max_multiplier is not None
                                else multiplier
                            )
        return 1

    def _extract_value(self, value) -> int | None:
        if isinstance(value, int) and not isinstance(value, bool):
            return max(0, value)
        if isinstance(value, list):
            return len(value)
        return None
