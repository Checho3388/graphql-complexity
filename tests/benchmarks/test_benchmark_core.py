"""Benchmarks for the framework-agnostic API: ``get_complexity``,
``explain_complexity`` and the ``graphql-core`` validation rule.

These measure the library's own work (visiting the query and evaluating the
complexity tree), without query execution or resolver costs."""
import pytest
from graphql import build_schema, parse, validate

from graphql_complexity import (
    ArgumentsEstimator,
    DirectivesEstimator,
    SimpleEstimator,
    explain_complexity,
    get_complexity,
)
from graphql_complexity.extensions.validation_rule import build_complexity_rule

SCHEMA_SDL = """
    directive @complexity(value: Int!) on FIELD_DEFINITION

    type Tag {
        id: ID
        name: String
    }

    type Comment {
        id: ID
        body: String @complexity(value: 1)
        author: User
    }

    type Post {
        id: ID
        title: String
        body: String @complexity(value: 2)
        tags: [Tag] @complexity(value: 1)
        comments(first: Int): [Comment] @complexity(value: 3)
    }

    type User {
        id: ID
        name: String
        email: String @complexity(value: 1)
        posts(first: Int): [Post] @complexity(value: 5)
        friends(first: Int): [User] @complexity(value: 5)
    }

    type Query {
        user(id: ID): User @complexity(value: 1)
        users(limit: Int, ids: [ID]): [User] @complexity(value: 10)
        post(id: ID): Post @complexity(value: 1)
        posts(limit: Int): [Post] @complexity(value: 5)
    }
"""

SCHEMA = build_schema(SCHEMA_SDL)

SIMPLE_QUERY = """
    query {
        user {
            id
            name
        }
    }
"""

COMPLEX_QUERY = """
    query {
        user(id: "1") {
            id
            name
            email
            posts(first: 5) {
                id
                title
            }
        }
        post(id: "2") {
            id
            title
            body
            tags {
                id
                name
            }
            comments(first: 10) {
                id
                body
                author { id name }
            }
        }
        secondPost: post(id: "3") {
            id
            title
            body
        }
    }
"""

DEEP_QUERY = """
    fragment TagFields on Tag {
        id
        name
    }

    fragment CommentFields on Comment {
        id
        body
        author { id name email }
    }

    fragment PostFields on Post {
        id
        title
        body
        tags { ...TagFields }
        comments(first: 20) { ...CommentFields }
    }

    query DeepQuery($withEmail: Boolean = true) {
        user(id: "1") {
            id
            name
            email @include(if: $withEmail)
            posts(first: 10) { ...PostFields }
            friends(first: 10) {
                id
                name
                friends(first: 10) {
                    id
                    posts(first: 5) { ...PostFields }
                }
            }
        }
        users(limit: 5, ids: ["1", "2", "3"]) {
            id
            name
            posts(first: 3) { ...PostFields }
        }
        posts(limit: 10) { ...PostFields }
        singlePost: post(id: "1") { ...PostFields }
    }
"""


def _build_wide_query(aliases: int) -> str:
    """A large query made of many aliased root fields, the shape of a typical
    batching / denial-of-service attempt that complexity limits must reject."""
    selections = "\n".join(
        f"""
        u{i}: user(id: "{i}") {{
            id
            name
            posts(first: 10) {{
                id
                title
                comments(first: 10) {{ id body }}
            }}
        }}"""
        for i in range(aliases)
    )
    return f"query {{{selections}\n}}"


WIDE_QUERY = _build_wide_query(100)

QUERIES = {
    "simple": SIMPLE_QUERY,
    "complex": COMPLEX_QUERY,
    "deep": DEEP_QUERY,
    "wide": WIDE_QUERY,
}

ESTIMATORS = {
    "simple": SimpleEstimator(complexity=1),
    "directives": DirectivesEstimator(SCHEMA_SDL),
    "arguments": ArgumentsEstimator(multipliers=["limit", "first", "ids"]),
}


@pytest.mark.parametrize("query_name", QUERIES)
@pytest.mark.parametrize("estimator_name", ESTIMATORS)
def test_get_complexity(benchmark, estimator_name, query_name):
    query = QUERIES[query_name]
    estimator = ESTIMATORS[estimator_name]
    result = benchmark(get_complexity, query=query, schema=SCHEMA, estimator=estimator)
    assert result > 0


@pytest.mark.parametrize("query_name", QUERIES)
def test_get_complexity_parsed_document(benchmark, query_name):
    document = parse(QUERIES[query_name])
    result = benchmark(
        get_complexity, query=document, schema=SCHEMA, estimator=ESTIMATORS["simple"]
    )
    assert result > 0


@pytest.mark.parametrize("query_name", ["complex", "deep"])
def test_explain_complexity(benchmark, query_name):
    result = benchmark(
        explain_complexity,
        query=QUERIES[query_name],
        schema=SCHEMA,
        estimator=ESTIMATORS["simple"],
    )
    assert result.total_complexity > 0


@pytest.mark.parametrize("query_name", ["complex", "deep", "wide"])
def test_validation_rule(benchmark, query_name):
    document = parse(QUERIES[query_name])
    rule = build_complexity_rule(ESTIMATORS["simple"], max_complexity=1_000_000)
    errors = benchmark(validate, SCHEMA, document, [rule])
    assert errors == []
