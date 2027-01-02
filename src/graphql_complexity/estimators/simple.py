from graphql_complexity.estimators.base import ComplexityEstimator


class SimpleEstimator(ComplexityEstimator):
    """Gives every field the same own cost, whatever its type, arguments or depth.

    Example:
        With ``SimpleEstimator(complexity=1)``:
            - ``{ user { id name } }`` costs 1 + (1 + 1) = 3
            - ``{ users(first: 10) { id name } }`` costs 1 + 10 * (1 + 1) = 21
    """

    def __init__(self, complexity: int = 1):
        if complexity < 0:
            raise ValueError("'complexity' must be a positive integer (greater or equal than 0)")
        self.__complexity_constant = complexity
        super().__init__()

    def get_field_complexity(self, *_, **__) -> int:
        return self.__complexity_constant
