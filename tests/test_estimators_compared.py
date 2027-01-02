"""Every built-in estimator on the same queries, from simple to complex."""

import pytest
from graphql import build_schema

from graphql_complexity import (
    ArgumentsEstimator,
    DirectivesEstimator,
    PathEstimator,
    SimpleEstimator,
    explain_complexity,
    get_complexity,
)
from graphql_complexity.config import Config

SDL = """
directive @complexity(value: Int!) on FIELD_DEFINITION

type Query {
  version: String
  user: User
  users(first: Int): [User] @complexity(value: 3)
  accounts(limit: Int): [User]
  tags(first: Int): [String]
}
type User {
  id: ID
  name: String @complexity(value: 2)
  posts(first: Int): [Post] @complexity(value: 5)
}
type Post { title: String }
"""
SCHEMA = build_schema(SDL)
QUERIES = {
    "one field": "{ version }",
    "nested fields": "{ user { id name } }",
    "a list": "{ users(first: 10) { id name } }",
    "nested lists": "{ users(first: 10) { name posts(first: 5) { title } } }",
}
# The costs are in the same order as the queries.
ESTIMATORS = [
    (SimpleEstimator(complexity=1), [1, 1 + 2, 1 + 10 * 2, 1 + 10 * (1 + 1 + 5 * 1)]),
    (DirectivesEstimator(SDL), [1, 1 + 1 + 2, 3 + 10 * (1 + 2), 3 + 10 * (2 + 5 + 5 * 1)]),
    (
        PathEstimator({"Query.users": 3, "User.name": 2, "User.posts": 5}),
        [1, 1 + 1 + 2, 3 + 10 * (1 + 2), 3 + 10 * (2 + 5 + 5 * 1)],
    ),
    (ArgumentsEstimator(multipliers=["first"]), [1, 1 + 2, 10 + 10 * 2, 10 + 10 * (1 + 5 + 5 * 1)]),
]


@pytest.mark.parametrize(
    "estimator, query, expected",
    [
        pytest.param(
            estimator,
            query,
            cost,
            id=f"{type(estimator).__name__} on {name}",
            marks=pytest.mark.spec(f"estimators: {type(estimator).__name__} on {name}"),
        )
        for estimator, costs in ESTIMATORS
        for (name, query), cost in zip(QUERIES.items(), costs, strict=True)
    ],
)
def test_same_queries_on_every_estimator(estimator, query, expected):
    assert get_complexity(query, SCHEMA, estimator) == expected
    assert explain_complexity(query, SCHEMA, estimator).total_complexity == expected


@pytest.mark.spec("estimators: ArgumentsEstimator on a list without subfields")
def test_arguments_estimator_counts_a_list_of_plain_values():
    assert get_complexity("{ tags(first: 1000) }", SCHEMA, ArgumentsEstimator(multipliers=["first"])) == 1000


@pytest.mark.parametrize(
    "config, expected",
    [
        pytest.param(
            Config(),
            10 + 1 * 2,
            marks=pytest.mark.spec("estimators: ArgumentsEstimator with a size the Config does not read"),
        ),
        pytest.param(
            Config(count_arg_name="limit"),
            10 + 10 * 2,
            marks=pytest.mark.spec("estimators: ArgumentsEstimator with the same size in the Config"),
        ),
    ],
)
def test_arguments_estimator_and_config_read_sizes_separately(config, expected):
    query = "{ accounts(limit: 10) { id name } }"

    assert get_complexity(query, SCHEMA, ArgumentsEstimator(multipliers=["limit"]), config) == expected
