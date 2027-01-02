import pytest
import strawberry
from graphql import build_schema, parse, validate

from graphql_complexity import SimpleEstimator, get_complexity
from graphql_complexity.config import Config
from graphql_complexity.extensions.strawberry_graphql import build_complexity_extension
from graphql_complexity.extensions.validation_rule import build_complexity_rule

SCHEMA = build_schema(
    """
    type Item { id: ID }
    type Query {
      items(first: Int, last: Int, limit: Int): [Item]
      paged(first: Int, limit: Int = 20): [Item]
    }
    """
)
NAMES = Config(count_arg_name=["first", "last", "limit"])


@pytest.mark.parametrize(
    "query, expected",
    [
        ("{ items(first: 5) { id } }", 6),
        ("{ items(last: 5) { id } }", 6),
        ("{ items(limit: 5) { id } }", 6),
        # The largest size wins, so a small one can't hide a big one.
        pytest.param(
            "{ items(first: 1, limit: 50) { id } }", 51, marks=pytest.mark.spec("cost-calculation: Largest size wins")
        ),
        pytest.param("{ paged { id } }", 21, marks=pytest.mark.spec("cost-calculation: Schema default counts")),
        ("{ paged(first: 3) { id } }", 21),
        ("{ paged(limit: 3) { id } }", 4),
        # No size given: falls back to count_missing_arg_value.
        ("{ items { id } }", 2),
        ("{ items(limit: null) { id } }", 2),
    ],
)
def test_several_size_argument_names(query, expected):
    assert get_complexity(query, SCHEMA, SimpleEstimator(1), NAMES) == expected


@pytest.mark.spec("cost-calculation: Size from a variable")
def test_size_from_variable():
    query = "query($n: Int) { items(limit: $n) { id } }"

    assert get_complexity(query, SCHEMA, SimpleEstimator(1), NAMES, variables={"n": 7}) == 8


@pytest.mark.spec("cost-calculation: Multiplier cap")
def test_max_multiplier_caps_every_name():
    config = Config(count_arg_name=["limit"], max_multiplier=10)

    assert get_complexity("{ items(limit: 500) { id } }", SCHEMA, SimpleEstimator(1), config) == 11


def test_default_still_reads_only_first():
    assert get_complexity("{ items(limit: 50) { id } }", SCHEMA, SimpleEstimator(1)) == 2


def test_validation_rule_accepts_config():
    rule = build_complexity_rule(SimpleEstimator(1), max_complexity=10, config=NAMES)

    errors = validate(SCHEMA, parse("{ items(limit: 50) { id } }"), [rule])

    assert "estimated complexity is 51" in errors[0].message


def test_strawberry_extension_accepts_config():
    @strawberry.type
    class Item:
        id: str

    @strawberry.type
    class Query:
        @strawberry.field
        def items(self, limit: int) -> list[Item]:
            return []

    extension = build_complexity_extension(SimpleEstimator(1), 100, config=Config(count_arg_name="limit"))
    schema = strawberry.Schema(query=Query, extensions=[extension])

    result = schema.execute_sync("{ items(limit: 30) { id } }")

    assert result.extensions["complexity"] == {"value": 31}
