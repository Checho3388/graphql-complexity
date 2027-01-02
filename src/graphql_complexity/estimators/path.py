"""Estimator that reads field costs from an external ``Type.field`` mapping."""

from __future__ import annotations

from collections.abc import Mapping

from graphql import get_named_type

from graphql_complexity.estimators.base import ComplexityEstimator

WILDCARD = "*"


class PathEstimator(ComplexityEstimator):
    """Complexity estimator that reads field costs from an external mapping.

    Keys are ``"Type.field"`` paths. Wildcards are supported on either side:
    ``"Type.*"`` (every field of a type) and ``"*.field"`` (a field on any type).
    When several entries match, the most specific wins:
    ``Type.field`` > ``Type.*`` > ``*.field``. Fields with no match cost
    ``missing_complexity``. Arguments don't change a field's own cost.

    Example:
        >>> PathEstimator({"Query.users": 5, "User.posts": 10, "Post.*": 2})
    """

    def __init__(self, costs: Mapping[str, int], missing_complexity: int = 1):
        """Build the estimator.

        Args:
            costs: Cost per ``"Type.field"`` path; wildcards allowed on either side.
            missing_complexity: Cost of fields matching no entry.

        Raises:
            ValueError: If a path is not ``Type.field`` or a cost is not a
                non-negative integer.
        """
        self._exact: dict[tuple[str, str], int] = {}
        self._by_type: dict[str, int] = {}
        self._by_field: dict[str, int] = {}
        self._any: int | None = None
        self._missing = self._validate_cost("missing_complexity", missing_complexity)

        for path, cost in costs.items():
            type_name, sep, field_name = path.partition(".")
            if not sep or not type_name or not field_name or "." in field_name:
                raise ValueError(f"Invalid path {path!r}: expected 'Type.field'")
            cost = self._validate_cost(path, cost)
            if type_name == WILDCARD and field_name == WILDCARD:
                self._any = cost
            elif field_name == WILDCARD:
                self._by_type[type_name] = cost
            elif type_name == WILDCARD:
                self._by_field[field_name] = cost
            else:
                self._exact[(type_name, field_name)] = cost

    @staticmethod
    def _validate_cost(name: str, cost) -> int:
        """Return ``cost`` if it is a non-negative integer, else raise ``ValueError``."""
        if isinstance(cost, bool) or not isinstance(cost, int) or cost < 0:
            raise ValueError(f"Cost for {name!r} must be a non-negative integer")
        return cost

    def get_field_complexity(self, node, type_info, path) -> int:
        """Return the cost of the field using the most specific matching entry."""
        field_name = node.name.value
        parent = type_info.get_parent_type()
        type_name = get_named_type(parent).name if parent is not None else None

        if (type_name, field_name) in self._exact:
            return self._exact[(type_name, field_name)]
        if type_name in self._by_type:
            return self._by_type[type_name]
        if field_name in self._by_field:
            return self._by_field[field_name]
        if self._any is not None:
            return self._any
        return self._missing
