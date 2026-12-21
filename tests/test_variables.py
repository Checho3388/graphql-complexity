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


def test_runtime_variable_is_used_by_arguments_estimator():
    query = "query ($n: Int) { users(limit: $n) }"
    estimator = ArgumentsEstimator(multipliers=["limit"])

    assert get_complexity(query, SCHEMA, estimator, variables={"n": 7}) == 7


def test_variable_default_is_used_by_arguments_estimator():
    query = "query ($n: Int = 6) { users(limit: $n) }"
    estimator = ArgumentsEstimator(multipliers=["limit"])

    assert get_complexity(query, SCHEMA, estimator) == 6


def test_explicit_null_does_not_get_replaced_by_variable_default():
    query = "query ($n: Int = 6) { users(limit: $n) }"
    estimator = ArgumentsEstimator(multipliers=["limit"])

    assert get_complexity(query, SCHEMA, estimator, variables={"n": None}) == 1


def test_list_variable_is_used_as_list_length_multiplier():
    estimator = ArgumentsEstimator(multipliers=["ids"])
    schema = build_schema("type Query { search(ids: [String!]): String }")

    assert (
        get_complexity(
            "query ($ids: [String!]) { search(ids: $ids) }",
            schema,
            estimator,
            variables={"ids": ["a", "b", "c"]},
        )
        == 3
    )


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
