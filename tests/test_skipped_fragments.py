import pytest
from graphql import build_schema, parse, validate

from graphql_complexity import SimpleEstimator, explain_complexity, get_complexity
from graphql_complexity.extensions.validation_rule import build_complexity_rule

SCHEMA = build_schema("type A { x: Int y: Int z: Int } type Query { a: A }")
F = " fragment F on A { x }"


@pytest.mark.parametrize("calculate", [get_complexity, explain_complexity])
@pytest.mark.parametrize(
    "query, expected",
    [
        pytest.param(
            "{ a { ...F @skip(if: true) y z } }" + F, 3, marks=pytest.mark.spec("cost-calculation: Skipped named fragment")
        ),
        ("{ a { ...F @include(if: false) y z } }" + F, 3),
        pytest.param(
            "{ a { ... on A @skip(if: true) { x } y z } }",
            3,
            marks=pytest.mark.spec("cost-calculation: Skipped inline fragment"),
        ),
        ("{ a { y z ... @include(if: false) { x } } }", 3),
        ("{ a { ... @skip(if: true) { x ... { y } } z } }", 2),
        # Skipped at the top level.
        pytest.param(
            "{ ... @skip(if: true) { a { x } } a { y z } }",
            3,
            marks=pytest.mark.spec("cost-calculation: Skipped fragment at the top level"),
        ),
        ("{ ...G @skip(if: true) a { y z } } fragment G on Query { a { x } }", 3),
        # Inside a fragment definition.
        ("{ ...G } fragment G on Query { a { ... @skip(if: true) { x } y } }", 2),
        # Not skipped.
        ("{ a { ...F @skip(if: false) y z } }" + F, 4),
        ("{ a { ... @include(if: true) { x } y z } }", 4),
        # Either directive is enough to skip.
        ("{ a { ... @include(if: true) @skip(if: true) { x } y } }", 2),
        # Fields keep working.
        pytest.param("{ a { x @skip(if: true) y z } }", 3, marks=pytest.mark.spec("cost-calculation: Skipped field")),
        ("{ a @skip(if: true) { x y z } }", 0),
        ("{ a { x @include(if: true) @skip(if: true) y } }", 2),
        ("{ a { x @skip(if: true) @include(if: false) y } }", 2),
    ],
)
def test_only_the_skipped_selection_is_free(calculate, query, expected):
    result = calculate(query, SCHEMA, SimpleEstimator(1))

    assert getattr(result, "total_complexity", result) == expected


@pytest.mark.parametrize("skip, expected", [(True, 3), (False, 4)])
def test_skipped_fragment_with_variable(skip, expected):
    query = "query($s: Boolean!) { a { ... @skip(if: $s) { x } y z } }"

    assert get_complexity(query, SCHEMA, SimpleEstimator(1), variables={"s": skip}) == expected


def test_skipped_fragment_does_not_bypass_the_limit():
    rule = build_complexity_rule(SimpleEstimator(1), max_complexity=2)

    errors = validate(SCHEMA, parse("{ a { ... @skip(if: true) { x } y z } }"), [rule])

    assert len(errors) == 1


@pytest.mark.spec("cost-calculation: Skip condition without a value")
def test_skip_condition_without_a_value_is_counted():
    query = "query($s: Boolean!) { a { x @skip(if: $s) y z } }"

    assert get_complexity(query, SCHEMA, SimpleEstimator(1)) == 4
