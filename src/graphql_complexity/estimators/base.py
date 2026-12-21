import abc


class ComplexityEstimator(abc.ABC):
    @abc.abstractmethod
    def get_field_complexity(self, node, type_info, path) -> int:
        """Return the complexity of the field."""

    def get_field_complexity_with_variables(
        self, node, type_info, path, variables, max_multiplier=None
    ) -> int:
        """Backward-compatible hook for estimators that use runtime variables."""
        return self.get_field_complexity(node, type_info, path)
