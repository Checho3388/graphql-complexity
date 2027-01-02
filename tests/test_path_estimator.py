import pytest
from graphql import build_schema

from graphql_complexity import PathEstimator, get_complexity

SCHEMA = build_schema(
    """
    interface Node { id: ID }
    type Query { users: [User!]! version: String }
    type User implements Node { id: ID posts: [Post!]! name: String }
    type Post { id: ID title: String }
    """
)


def _complexity(query, costs, **kwargs):
    return get_complexity(query, SCHEMA, PathEstimator(costs, **kwargs))


def test_exact_paths_are_summed():
    costs = {"Query.users": 5, "User.posts": 10, "Post.title": 3}
    assert _complexity("query { users { posts { title } } }", costs) == 18


@pytest.mark.spec("estimators: Field without a path")
def test_missing_fields_use_missing_complexity():
    assert _complexity("query { version }", {}) == 1
    assert _complexity("query { version }", {}, missing_complexity=4) == 4


def test_same_field_name_on_different_types_is_distinguished():
    costs = {"User.id": 7, "Post.id": 2}
    assert _complexity("query { users { id posts { id } } }", costs) == 1 + 7 + 1 + 2


def test_type_wildcard():
    costs = {"Post.*": 2}
    # users(1) + posts(1) + id(2) + title(2) ... list multipliers are 1 by default
    assert _complexity("query { users { posts { id title } } }", costs) == 1 + 1 + 2 + 2


def test_field_wildcard():
    costs = {"*.id": 0}
    assert _complexity("query { users { id posts { id } } }", costs) == 1 + 1


@pytest.mark.spec("estimators: Most specific path wins")
def test_exact_beats_type_wildcard_beats_field_wildcard():
    costs = {"User.id": 9, "User.*": 5, "*.id": 3, "*.name": 4}
    assert _complexity("query { users { id name posts { id } } }", costs) == 1 + 9 + 5 + 5 + 3


@pytest.mark.spec("estimators: Wildcard for any field")
def test_global_wildcard_is_lowest_priority_fallback():
    costs = {"Query.users": 5, "*.*": 2}
    assert _complexity("query { users { name } version }", costs) == 5 + 2 + 2


def test_works_with_fragments_and_aliases():
    q = "query { a: users { ...F } } fragment F on User { name }"
    assert _complexity(q, {"Query.users": 3, "User.name": 4}) == 7


def test_interface_parent_type_is_used():
    schema = build_schema("interface Node { id: ID } type Query { node: Node }")
    est = PathEstimator({"Node.id": 6, "Query.node": 1})
    assert get_complexity("query { node { id } }", schema, est) == 7


def test_meta_fields_are_free():
    assert _complexity("query { __typename }", {}) == 0


@pytest.mark.parametrize("path", ["users", "Query.", ".users", "Query.users.id", ""])
@pytest.mark.spec("estimators: Invalid path")
def test_invalid_paths_are_rejected(path):
    with pytest.raises(ValueError, match="Invalid path"):
        PathEstimator({path: 1})


@pytest.mark.parametrize("cost", [-1, 1.5, "2", True, None])
@pytest.mark.spec("estimators: Invalid path cost")
def test_invalid_costs_are_rejected(cost):
    with pytest.raises(ValueError, match="non-negative integer"):
        PathEstimator({"Query.users": cost})


def test_invalid_missing_complexity_is_rejected():
    with pytest.raises(ValueError):
        PathEstimator({}, missing_complexity=-1)
