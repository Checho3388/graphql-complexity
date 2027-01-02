import pytest
from graphql import build_schema, parse, validate

from graphql_complexity import ArgumentsEstimator, SimpleEstimator
from graphql_complexity.extensions.validation_rule import build_complexity_rule

SCHEMA = build_schema("""
    type Query { a: String b: String }
""")


def _errors(query: str, max_complexity):
    rule = build_complexity_rule(SimpleEstimator(complexity=1), max_complexity)
    return validate(SCHEMA, parse(query), [rule])


@pytest.mark.spec("limit-enforcement: At the limit")
def test_within_limit_has_no_errors():
    assert _errors("{ a b }", max_complexity=2) == []


@pytest.mark.spec("limit-enforcement: Over the limit")
def test_over_limit_reports_error():
    errors = _errors("{ a b }", max_complexity=1)
    assert len(errors) == 1
    assert "Max complexity is 1," in errors[0].message
    assert "estimated complexity is 2" in errors[0].message


def test_no_limit_never_errors():
    assert _errors("{ a b }", max_complexity=None) == []


def test_variables_are_used_to_estimate_complexity():
    schema = build_schema("type Query { items(limit: Int): [String] }")
    rule = build_complexity_rule(ArgumentsEstimator(multipliers=["limit"]), max_complexity=10, variables={"n": 100})

    errors = validate(schema, parse("query ($n: Int) { items(limit: $n) }"), [rule])

    assert len(errors) == 1
    assert "estimated complexity is 100" in errors[0].message
