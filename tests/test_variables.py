from graphql import build_schema

from graphql_complexity import ArgumentsEstimator, SimpleEstimator, get_complexity

SCHEMA = build_schema("""
    type Query {
        a: String
        users(limit: Int): [String!]!
    }
""")


def test_variable_without_default_value_does_not_crash():
    query = "query ($n: Int) { users(limit: $n) }"

    assert get_complexity(query, SCHEMA, SimpleEstimator()) == 1


def test_variable_without_default_works_with_arguments_estimator():
    query = "query ($n: Int) { users(limit: $n) }"
    estimator = ArgumentsEstimator(multipliers=["limit"])

    # Variable values are unknown at analysis time, so the multiplier falls back to 1.
    assert get_complexity(query, SCHEMA, estimator) == 1


def test_variable_with_default_value_is_still_used_by_include_directive():
    query = "query ($show: Boolean = false) { a @include(if: $show) }"

    assert get_complexity(query, SCHEMA, SimpleEstimator()) == 0


def test_include_directive_with_variable_without_default_counts_the_field():
    query = "query ($show: Boolean) { a @include(if: $show) }"

    # Unknown at analysis time: be conservative and count the field.
    assert get_complexity(query, SCHEMA, SimpleEstimator()) == 1


def test_skip_directive_with_variable_without_default_counts_the_field():
    query = "query ($hide: Boolean) { a @skip(if: $hide) }"

    assert get_complexity(query, SCHEMA, SimpleEstimator()) == 1
