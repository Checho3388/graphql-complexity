import pytest
from graphql import GraphQLError, build_schema, parse, validate

from graphql_complexity import SimpleEstimator, explain_complexity, get_complexity
from graphql_complexity.extensions.validation_rule import build_complexity_rule

SCHEMA = build_schema("type Item { id: ID } type Query { a: Int items(first: Int): [Item] }")
SKIP_A = "query A($s: Boolean = true) { a @skip(if: $s) } "
SKIP_B = "query B($s: Boolean = false) { items(first: 50) @skip(if: $s) { id } } "
SIZE_A = "query A($n: Int = 1) { items(first: $n) { id } } "
SIZE_B = "query B($n: Int = 50) { items(first: $n) { id } } "
FRAGMENT = "fragment F on Query { items(first: $n) { id } } "


@pytest.mark.parametrize("calculate", [get_complexity, explain_complexity])
@pytest.mark.parametrize(
    "query, expected",
    [
        pytest.param(
            SKIP_A + SKIP_B, 0 + 51, marks=pytest.mark.spec("cost-calculation: Default used to skip in another operation")
        ),
        (SKIP_B + SKIP_A, 0 + 51),
        pytest.param(SIZE_A + SIZE_B, 2 + 51, marks=pytest.mark.spec("cost-calculation: Size default in another operation")),
        (SIZE_A + SIZE_A.replace("A(", "C("), 2 + 2),
        # B declares no default, so its size is unknown rather than A's.
        (SIZE_B + "query C($n: Int) { items(first: $n) { id } }", 51 + 2),
        # A shared fragment is sized by each operation that uses it.
        pytest.param(
            "query A($n: Int = 1) { ...F } query B($n: Int = 50) { ...F } " + FRAGMENT,
            2 + 51,
            marks=pytest.mark.spec("cost-calculation: Shared fragment"),
        ),
        # The default also applies when the fragment comes first.
        (FRAGMENT + "query B($n: Int = 50) { ...F }", 51),
    ],
)
def test_variable_defaults_belong_to_their_operation(calculate, query, expected):
    result = calculate(query, SCHEMA, SimpleEstimator(1))

    assert getattr(result, "total_complexity", result) == expected


def test_supplied_variables_override_every_default():
    assert get_complexity(SIZE_A + SIZE_B, SCHEMA, SimpleEstimator(1), variables={"n": 3}) == 4 + 4


def test_other_operation_does_not_bypass_the_limit():
    rule = build_complexity_rule(SimpleEstimator(1), max_complexity=10)

    assert len(validate(SCHEMA, parse(SKIP_A + SKIP_B), [rule])) == 1


def _operations_with_different_defaults(count):
    return " ".join(f"query Q{n}($n: Int = {n}) {{ items(first: $n) {{ id }} }}" for n in range(count))


def test_many_different_defaults_are_counted():
    query = _operations_with_different_defaults(50)

    assert get_complexity(query, SCHEMA, SimpleEstimator(1)) == sum(1 + n for n in range(50))


@pytest.mark.spec("limit-enforcement: Too many different defaults")
def test_excessive_different_defaults_are_rejected():
    rule = build_complexity_rule(SimpleEstimator(1), max_complexity=10**9)
    query = _operations_with_different_defaults(400)

    with pytest.raises(GraphQLError, match="different variable defaults"):
        get_complexity(query, SCHEMA, SimpleEstimator(1))
    assert "different variable defaults" in validate(SCHEMA, parse(query), [rule])[0].message


@pytest.mark.spec("limit-enforcement: Many operations with the same defaults")
def test_many_operations_sharing_defaults_are_not_rejected():
    query = " ".join(f"query Q{n}($n: Int = 1) {{ items(first: $n) {{ id }} }}" for n in range(400))

    assert get_complexity(query, SCHEMA, SimpleEstimator(1)) == 400 * 2
