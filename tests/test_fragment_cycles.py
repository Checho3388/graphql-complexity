import pytest
import strawberry
from graphql import GraphQLError, build_schema, parse, validate

from graphql_complexity import SimpleEstimator, explain_complexity, get_complexity
from graphql_complexity.evaluator.nodes import Field
from graphql_complexity.extensions.strawberry_graphql import build_complexity_extension
from graphql_complexity.extensions.validation_rule import build_complexity_rule

SCHEMA = build_schema("type Query { a: String }")


@pytest.mark.parametrize(
    "query",
    [
        "{ ...F } fragment F on Query { a ...F }",
        "{ ...F } fragment F on Query { ...G } fragment G on Query { ...F }",
    ],
)
@pytest.mark.parametrize("calculate", [get_complexity, explain_complexity])
@pytest.mark.spec("cost-calculation: Fragment cycle")
def test_fragment_cycle_raises_graphql_error(query, calculate):
    with pytest.raises(GraphQLError, match="Fragment cycle"):
        calculate(query, SCHEMA, SimpleEstimator(1))


@pytest.mark.spec("cost-calculation: Fragment used twice")
def test_fragment_used_twice_is_not_a_cycle():
    query = "{ ...F ...F } fragment F on Query { a }"

    assert get_complexity(query, SCHEMA, SimpleEstimator(1)) == 2


def test_validation_rule_reports_fragment_cycle():
    rule = build_complexity_rule(SimpleEstimator(1), max_complexity=10)

    errors = validate(SCHEMA, parse("{ ...F } fragment F on Query { ...F }"), [rule])

    assert [error.message for error in errors] == ["Fragment cycle detected at 'F'"]


def test_strawberry_extension_returns_error_on_fragment_cycle():
    @strawberry.type
    class Query:
        a: str = "a"

    schema = strawberry.Schema(query=Query, extensions=[build_complexity_extension(SimpleEstimator(1), 10)])

    result = schema.execute_sync("{ ...F } fragment F on Query { ...F }")

    assert result.errors
    assert any("cycle" in error.message.lower() or "within itself" in error.message for error in result.errors)


@pytest.mark.parametrize("calculate", [get_complexity, explain_complexity])
@pytest.mark.spec("cost-calculation: Fragments nested many times over")
def test_each_fragment_is_calculated_once(calculate, monkeypatch):
    levels = 10
    query = "{ ...F0 } " + " ".join(f"fragment F{i} on Query {{ ...F{i + 1} ...F{i + 1} }}" for i in range(levels))
    query += f" fragment F{levels} on Query {{ a }}"
    calls = []
    original = Field.evaluate
    monkeypatch.setattr(Field, "evaluate", lambda node, *args: calls.append(node) or original(node, *args))

    result = calculate(query, SCHEMA, SimpleEstimator(1))

    assert getattr(result, "total_complexity", result) == 2**levels
    # A handful of reads of the single field, not one per expansion.
    assert len(calls) < levels
