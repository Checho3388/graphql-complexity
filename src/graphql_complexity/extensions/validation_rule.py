"""Framework-agnostic integration: a ``graphql-core`` validation rule.

Works with anything that accepts ``graphql-core`` validation rules, such as
Ariadne (``validation_rules=[...]``) or a plain ``graphql.validate`` call."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from graphql import GraphQLError, ValidationRule

from graphql_complexity import SimpleEstimator, get_complexity

if TYPE_CHECKING:
    from graphql_complexity.config import Config
    from graphql_complexity.estimators import ComplexityEstimator


def build_complexity_rule(
    estimator: ComplexityEstimator | None = None,
    max_complexity: int | None = None,
    variables: dict[str, Any] | None = None,
    config: Config | None = None,
) -> type[ValidationRule]:
    """Build a validation rule rejecting operations above ``max_complexity``.

    ``graphql-core`` doesn't expose request variables to validation rules, so pass
    them as ``variables`` and build a new rule for each request.
    """
    _estimator = estimator or SimpleEstimator()

    class ComplexityRule(ValidationRule):
        def enter_document(self, node, *_args):
            if max_complexity is None:
                return
            try:
                complexity = get_complexity(
                    query=node,
                    schema=self.context.schema,
                    estimator=_estimator,
                    variables=variables,
                    config=config,
                )
            except GraphQLError as error:
                self.report_error(error)
                return
            if complexity > max_complexity:
                self.report_error(
                    GraphQLError(
                        f"Query is too complex. Max complexity is {max_complexity}, estimated complexity is {complexity}"
                    )
                )

    return ComplexityRule
