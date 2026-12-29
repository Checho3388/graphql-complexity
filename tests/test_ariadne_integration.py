import pytest

ariadne = pytest.importorskip("ariadne")

from graphql_complexity import ArgumentsEstimator, SimpleEstimator
from graphql_complexity.extensions.validation_rule import build_complexity_rule


def test_ariadne_rejects_complex_query():
    schema = ariadne.make_executable_schema(
        "type Query { a: String b: String }",
        ariadne.QueryType(),
    )
    rule = build_complexity_rule(SimpleEstimator(), max_complexity=1)

    ok, result = ariadne.graphql_sync(schema, {"query": "{ a b }"}, validation_rules=[rule])

    assert ok is False
    assert "too complex" in result["errors"][0]["message"]


def test_ariadne_passes_request_variables_to_the_rule():
    schema = ariadne.make_executable_schema(
        "type Query { items(limit: Int): [String] }",
        ariadne.QueryType(),
    )

    def rules(context_value, document, data):
        return [build_complexity_rule(ArgumentsEstimator(multipliers=["limit"]), 10, variables=data.get("variables"))]

    data = {"query": "query ($n: Int) { items(limit: $n) }", "variables": {"n": 100}}
    ok, result = ariadne.graphql_sync(schema, data, validation_rules=rules)

    assert ok is False
    assert "estimated complexity is 100" in result["errors"][0]["message"]
