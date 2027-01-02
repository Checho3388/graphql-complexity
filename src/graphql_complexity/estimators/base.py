import abc


class ComplexityEstimator(abc.ABC):
    """Sets the own cost of each field, without the fields it selects.

    The library combines the costs in the same way for every estimator::

        cost of a field = own cost + cost of the fields it selects
        cost of a list  = own cost + requested size * cost of the fields it selects
    """

    @abc.abstractmethod
    def get_field_complexity(self, node, type_info, path) -> int:
        """Return the own cost of the field, without the fields it selects."""

    def get_field_complexity_with_variables(self, node, type_info, path, variables, max_multiplier=None) -> int:
        """Backward-compatible hook for estimators that use runtime variables."""
        return self.get_field_complexity(node, type_info, path)
