import pytest
from graphql import build_schema

from graphql_complexity import SimpleEstimator, explain_complexity, get_complexity
from graphql_complexity.config import Config

SCHEMA = build_schema(
    """
    type User { id: ID name: String friends(first: Int): UserConnection }
    type Edge { node: User cursor: String }
    type PageInfo { hasNextPage: Boolean }
    type UserConnection { edges: [Edge] nodes: [User] pageInfo: PageInfo total: Int }
    type Query {
      users(first: Int): UserConnection
      capped(first: Int = 20): UserConnection
      everyone: UserConnection
      plain(first: Int): [User]
    }
    """
)
ON = Config(connections=True)


def cost(query, config=ON, **kwargs):
    return get_complexity(query, SCHEMA, SimpleEstimator(1), config, **kwargs)


@pytest.mark.parametrize(
    "query, expected",
    [
        pytest.param(
            "{ users(first: 10) { edges { node { id name } } } }",
            32,
            marks=pytest.mark.spec("cost-calculation: Edges are multiplied"),
        ),
        ("{ users(first: 10) { nodes { id } } }", 12),
        # Only the list is multiplied.
        pytest.param(
            "{ users(first: 10) { pageInfo { hasNextPage } total nodes { id } } }",
            15,
            marks=pytest.mark.spec("cost-calculation: Other connection fields are not multiplied"),
        ),
        ("{ capped { nodes { id } } }", 22),
        # No size given, or none accepted: count_missing_arg_value.
        ("{ users { nodes { id } } }", 3),
        ("{ everyone { nodes { id } } }", 3),
        # Sizes multiply when connections are nested.
        ("{ users(first: 10) { nodes { friends(first: 5) { nodes { id } } } } }", 72),
        ("{ plain(first: 10) { id } }", 11),
        ("{ users(first: 10) { nodes @skip(if: true) { id } } }", 1),
    ],
)
def test_connection_size_applies_to_edges_and_nodes(query, expected):
    assert cost(query) == expected


def test_size_from_variable():
    assert cost("query($n: Int) { users(first: $n) { nodes { id } } }", variables={"n": 7}) == 9


@pytest.mark.spec("cost-calculation: Connections off by default")
def test_connections_are_off_by_default():
    assert cost("{ users(first: 1000) { nodes { id } } }", Config()) == 3


def test_max_multiplier_applies():
    assert cost("{ users(first: 1000) { nodes { id } } }", Config(connections=True, max_multiplier=5)) == 7


@pytest.mark.parametrize(
    "selection",
    ["... on UserConnection { nodes { id } }", "...F"],
)
@pytest.mark.spec("cost-calculation: Connection list inside a fragment")
def test_size_reaches_fragments(selection):
    query = f"{{ users(first: 10) {{ {selection} }} }}"
    if "...F" == selection:
        query += " fragment F on UserConnection { nodes { id } }"

    assert cost(query) == 12


def test_same_fragment_at_different_sizes():
    query = "{ a: users(first: 2) { ...F } b: users(first: 50) { ...F } } fragment F on UserConnection { nodes { id } }"

    assert cost(query) == (1 + 1 + 2) + (1 + 1 + 50)


def test_explain_matches_cost():
    query = "{ users(first: 10) { edges { node { id } } } }"

    result = explain_complexity(query, SCHEMA, SimpleEstimator(1), ON)

    assert result.total_complexity == 22
    by_path = {field.field_path: field for field in result.field_breakdown}
    assert by_path["users"].total_complexity == 22
    assert by_path["users.edges"].multiplier == 10
    assert by_path["users.edges"].total_complexity == 21
    assert "edges (ConnectionList) = 21" in result.tree_representation


@pytest.mark.parametrize(
    "query, expected",
    [
        ("{ users(first: 50) { ... @skip(if: true) { total } nodes { id } } }", 52),
        ("{ users(first: 50) { ...F @skip(if: true) nodes { id } } } fragment F on UserConnection { total }", 52),
        # A shared fragment is sized by each operation's own default.
        (
            "query A($n: Int = 1) { users(first: $n) { ...F } } query B($n: Int = 50) { users(first: $n) { ...F } } "
            "fragment F on UserConnection { nodes { id } }",
            3 + 52,
        ),
        # A's default must not skip B's nodes.
        (
            "query A($s: Boolean = true) { everyone @skip(if: $s) { total } } "
            "query B($s: Boolean = false) { users(first: 50) { nodes @skip(if: $s) { id } } }",
            52,
        ),
        (
            "query A($s: Boolean = true) { everyone @skip(if: $s) { total } } "
            "query B($s: Boolean = false) { users { nodes @skip(if: $s) { id } } }",
            3,
        ),
    ],
)
def test_size_with_skipped_fragments_and_several_operations(query, expected):
    assert cost(query) == expected
    assert explain_complexity(query, SCHEMA, SimpleEstimator(1), ON).total_complexity == expected


def test_disabling_size_arguments_also_disables_connection_sizing():
    config = Config(connections=True, count_arg_name=None)

    assert cost("{ users(first: 50) { nodes { id } } }", config) == 3


def test_connections_use_every_configured_size_argument():
    schema = build_schema(
        """
        type User { id: ID }
        type UserConnection { nodes: [User] }
        type Query { users(first: Int, last: Int): UserConnection }
        """
    )
    config = Config(connections=True, count_arg_name=["first", "last"])

    assert get_complexity("{ users(last: 50) { nodes { id } } }", schema, SimpleEstimator(1), config) == 52
    assert get_complexity("{ users(first: 1, last: 50) { nodes { id } } }", schema, SimpleEstimator(1), config) == 52
