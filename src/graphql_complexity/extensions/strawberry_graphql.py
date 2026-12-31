from __future__ import annotations

from typing import TYPE_CHECKING

from graphql import GraphQLError
from strawberry.extensions import SchemaExtension

from graphql_complexity import get_complexity

if TYPE_CHECKING:
    from graphql_complexity.config import Config
    from graphql_complexity.estimators import ComplexityEstimator


def build_complexity_extension(
    estimator: ComplexityEstimator,
    max_complexity: int | None = None,
    config: Config | None = None,
) -> type[SchemaExtension]:
    class ComplexityExtension(SchemaExtension):
        estimated_complexity: int | None = None

        def on_validate(
            self,
        ):
            self.estimated_complexity = get_complexity(
                query=self.execution_context.graphql_document,
                schema=self.execution_context.schema._schema,
                estimator=estimator,
                variables=self.execution_context.variables,
                config=config,
            )

            if max_complexity and self.estimated_complexity > max_complexity:
                error = GraphQLError(
                    f"Query is too complex. Max complexity is {max_complexity}, estimated "
                    f"complexity is {self.estimated_complexity}"
                )
                raise error

        def get_results(self):
            if self.estimated_complexity is None:
                return {}
            return {"complexity": {"value": self.estimated_complexity}}

    return ComplexityExtension
