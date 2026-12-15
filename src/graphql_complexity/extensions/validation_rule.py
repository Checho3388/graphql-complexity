"""
Framework-agnostic integration: a ``graphql-core`` validation rule.

Works with anything that accepts ``graphql-core`` validation rules, such as
Ariadne (``validation_rules=[...]``) or a plain ``graphql.validate`` call.
"""
from __future__ import annotations

from typing import TYPE_CHECKING

from graphql import GraphQLError, ValidationRule

from graphql_complexity import SimpleEstimator, get_complexity

if TYPE_CHECKING:
    from typing import Type
    from graphql_complexity.estimators import ComplexityEstimator


def build_complexity_rule(
    estimator: ComplexityEstimator | None = None,
    max_complexity: int | None = None,
) -> Type[ValidationRule]:
    """Build a validation rule rejecting operations above ``max_complexity``."""
    _estimator = estimator or SimpleEstimator()

    class ComplexityRule(ValidationRule):
        def enter_document(self, node, *_args):
            if max_complexity is None:
                return
            complexity = get_complexity(
                query=node,
                schema=self.context.schema,
                estimator=_estimator,
            )
            if complexity > max_complexity:
                self.report_error(
                    GraphQLError(
                        f"Query is too complex. Max complexity is {max_complexity}, "
                        f"estimated complexity is {complexity}"
                    )
                )

    return ComplexityRule
