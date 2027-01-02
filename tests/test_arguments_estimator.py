import pytest
from graphql import build_schema

from graphql_complexity import get_complexity
from graphql_complexity.estimators import ArgumentsEstimator

_schema = """
type Query {
    books(limit: Int, ids: [String], name: String, after: Int): String
    version: String
    user: User
}

type User {
    id: String
    name: String
    posts(limit: Int): String
}
"""


def _evaluate_complexity(query: str, multipliers: list[str], default_complexity: int = 1):
    estimator = ArgumentsEstimator(multipliers=multipliers, default_complexity=default_complexity)
    return get_complexity(query, build_schema(_schema), estimator)


def test_field_without_matching_argument_returns_default_complexity():
    query = """query { version }"""
    complexity = _evaluate_complexity(query, multipliers=["limit"])
    assert complexity == 1


def test_int_argument_multiplies_complexity():
    query = """query { books(limit: 10) }"""
    complexity = _evaluate_complexity(query, multipliers=["limit"])
    assert complexity == 10


@pytest.mark.spec("estimators: List argument")
def test_list_argument_uses_length_as_multiplier():
    query = """query { books(ids: ["a", "b", "c"]) }"""
    complexity = _evaluate_complexity(query, multipliers=["ids"])
    assert complexity == 3


@pytest.mark.spec("estimators: Number argument")
def test_custom_default_complexity_scales_with_multiplier():
    query = """query { books(limit: 5) }"""
    complexity = _evaluate_complexity(query, multipliers=["limit"], default_complexity=3)
    assert complexity == 15


@pytest.mark.spec("estimators: No matching argument")
def test_non_matching_argument_is_ignored():
    query = """query { books(name: "foo") }"""
    complexity = _evaluate_complexity(query, multipliers=["limit"])
    assert complexity == 1


def test_non_int_non_list_argument_falls_back_to_default_multiplier():
    """String-valued argument matching a multiplier name is ignored (non-extractable), so multiplier stays 1."""
    query = """query { books(name: "graphql") }"""
    complexity = _evaluate_complexity(query, multipliers=["name"])
    assert complexity == 1


def test_first_matching_query_argument_is_used():
    """When multiple query arguments match multipliers, the first one in query order wins."""
    query = """query { books(limit: 5, after: 10) }"""
    complexity = _evaluate_complexity(query, multipliers=["limit", "after"])
    assert complexity == 5


def test_multiple_root_fields_complexities_are_summed():
    query = """query { books(limit: 3) version }"""
    complexity = _evaluate_complexity(query, multipliers=["limit"])
    assert complexity == 4  # books=3, version=1


def test_nested_field_with_matching_argument():
    query = """query { user { posts(limit: 7) } }"""
    complexity = _evaluate_complexity(query, multipliers=["limit"])
    assert complexity == 8  # user=1, posts=7


def test_field_without_arguments_uses_default_complexity():
    query = """query { user { id name } }"""
    complexity = _evaluate_complexity(query, multipliers=["limit"])
    assert complexity == 3  # user=1, id=1, name=1


def test_empty_list_argument_results_in_zero_complexity():
    query = """query { books(ids: []) }"""
    complexity = _evaluate_complexity(query, multipliers=["ids"])
    assert complexity == 0  # len([]) = 0 → default_complexity * 0 = 0


@pytest.mark.spec("estimators: Argument with a schema default")
def test_schema_argument_default_is_used_as_multiplier():
    schema = build_schema("type Query { books(limit: Int = 8): String }")
    estimator = ArgumentsEstimator(multipliers=["limit"])

    assert get_complexity("query { books }", schema, estimator) == 8


@pytest.mark.spec("estimators: Capped argument")
def test_configured_multiplier_cap_limits_argument_cost():
    from graphql_complexity.config import Config

    estimator = ArgumentsEstimator(multipliers=["limit"])
    config = Config(max_multiplier=25)

    assert get_complexity("query { books(limit: 1000) }", build_schema(_schema), estimator, config) == 25


def test_configured_multiplier_cap_limits_list_fanout():
    from graphql_complexity import SimpleEstimator
    from graphql_complexity.config import Config

    schema = build_schema(
        "type Query { users(first: Int = 100): [User!]! }type User { posts(first: Int = 100): [Post!]! }type Post { id: ID }"
    )
    config = Config(max_multiplier=5)
    query = "query { users { posts { id } } }"

    assert get_complexity(query, schema, SimpleEstimator(), config) == 31


def test_nested_non_null_lists_multiply_descendant_costs():
    from graphql_complexity.config import Config

    schema = build_schema(
        "type Query { users(limit: Int): [User!]! }"
        "type User { posts(limit: Int): [Post!]! }"
        "type Post { comments(limit: Int): [String!]! }"
    )
    query = "query { users(limit: 2) { posts(limit: 3) { comments(limit: 4) } } }"
    config = Config(count_arg_name="limit")

    assert get_complexity(query, schema, ArgumentsEstimator(multipliers=["limit"]), config) == 32


@pytest.mark.spec("estimators: Negative argument")
def test_negative_numeric_multiplier_is_clamped_to_zero():
    estimator = ArgumentsEstimator(multipliers=["limit"])
    query = "query { books(limit: -5) }"

    assert get_complexity(query, build_schema(_schema), estimator) == 0


def test_negative_multiplier_cap_is_rejected():
    from graphql_complexity.config import Config

    with pytest.raises(ValueError, match="max_multiplier"):
        Config(max_multiplier=-1)


def test_get_field_complexity_without_variables_uses_literal_multiplier():
    from graphql import parse

    schema = build_schema(_schema)
    field = parse("query { books(limit: 4) }").definitions[0].selection_set.selections[0]

    class _Info:
        def get_field_def(self):
            return schema.query_type.fields["books"]

    assert ArgumentsEstimator(multipliers=["limit"]).get_field_complexity(field, _Info(), []) == 4


def test_get_argument_default_supports_graphql_core_2_and_3_shapes():
    from types import SimpleNamespace

    from graphql import Undefined, parse_value

    from graphql_complexity.evaluator.utils import get_argument_default

    # graphql-core 3.2: plain ``default_value``
    assert get_argument_default(SimpleNamespace(default_value=5)) == 5
    # graphql-core 3.3: ``default`` holding a python value
    undefined = SimpleNamespace(default_value=Undefined, default=SimpleNamespace(value=7, literal=None))
    assert get_argument_default(undefined) == 7
    # graphql-core 3.3: ``default`` holding an AST literal
    literal = SimpleNamespace(default_value=Undefined, default=SimpleNamespace(value=Undefined, literal=parse_value("[1, 2]")))
    assert get_argument_default(literal) == [1, 2]
    # no default at all
    assert get_argument_default(SimpleNamespace(default_value=Undefined, default=None)) is Undefined
    empty = SimpleNamespace(default_value=Undefined, default=SimpleNamespace(value=Undefined, literal=None))
    assert get_argument_default(empty) is Undefined


def test_missing_field_definition_falls_back_to_default_multiplier():
    from graphql import parse

    field = parse("query { unknown }").definitions[0].selection_set.selections[0]

    class _Info:
        def get_field_def(self):
            return None

    assert ArgumentsEstimator(multipliers=["limit"]).get_field_complexity(field, _Info(), []) == 1


def test_null_schema_default_falls_through_to_the_next_multiplier():
    schema = build_schema("type Query { books(ids: [ID!] = null, limit: Int = 20): String }")
    estimator = ArgumentsEstimator(multipliers=["ids", "limit"])

    assert get_complexity("{ books }", schema, estimator) == 20


@pytest.mark.spec("estimators: Size argument on a list field")
def test_size_argument_scales_both_the_list_field_and_its_children():
    schema = build_schema("type Item { id: ID } type Query { items(first: Int): [Item] }")

    assert get_complexity("{ items(first: 10) { id } }", schema, ArgumentsEstimator(multipliers=["first"])) == 20
