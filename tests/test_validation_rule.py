from graphql import build_schema, parse, validate

from graphql_complexity import SimpleEstimator
from graphql_complexity.extensions.validation_rule import build_complexity_rule

SCHEMA = build_schema("""
    type Query { a: String b: String }
""")


def _errors(query: str, max_complexity):
    rule = build_complexity_rule(SimpleEstimator(complexity=1), max_complexity)
    return validate(SCHEMA, parse(query), [rule])


def test_within_limit_has_no_errors():
    assert _errors("{ a b }", max_complexity=2) == []


def test_over_limit_reports_error():
    errors = _errors("{ a b }", max_complexity=1)
    assert len(errors) == 1
    assert "too complex" in errors[0].message
    assert "estimated complexity is 2" in errors[0].message


def test_no_limit_never_errors():
    assert _errors("{ a b }", max_complexity=None) == []
