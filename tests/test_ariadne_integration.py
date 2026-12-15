import pytest

ariadne = pytest.importorskip("ariadne")

from graphql_complexity import SimpleEstimator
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
