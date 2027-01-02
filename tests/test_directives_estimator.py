import pytest
from graphql import build_schema

from graphql_complexity import DirectivesEstimator, get_complexity


def _evaluate_complexity_with_directives_estimator(
    query: str,
    schema: str,
    **kwargs,
):
    estimator = DirectivesEstimator(schema, **kwargs)

    return get_complexity(query, build_schema(schema), estimator)


def test_simple_query_with_directive_estimator():
    schema = """directive @complexity(
      # The complexity value for the field
      value: Int!

      # Optional multipliers
      multipliers: [String!]
    ) on FIELD_DEFINITION

    type Query {
      # Fixed complexity of 5
      someField: String @complexity(value: 5)
    }
    """

    query = """
        query Something {
            someField
        }
    """

    complexity = _evaluate_complexity_with_directives_estimator(query, schema)

    assert complexity == 5


@pytest.mark.spec("estimators: Custom directive name")
def test_directive_estimator_accepts_to_set_directive_name():
    schema = """directive @cost(
      value: Int!
    ) on FIELD_DEFINITION

    type Query {
      oneField: String @cost(value: 3)
      otherField: String @cost(value: 1)
      withoutDirective: String
    }
    """

    query = """
        query Something {
            oneField
            otherField
            withoutDirective
        }
    """

    complexity = _evaluate_complexity_with_directives_estimator(query, schema, directive_name="cost")

    assert complexity == 5


def test_():
    schema = """directive @complexity(
      # The complexity value for the field
      value: Int!

      # Optional multipliers
      multipliers: [String!]
    ) on FIELD_DEFINITION

    type Query {
      someField (limit: Int): String @complexity(value: 5, multipliers: ["limit"])
    }
    """

    query = """
        query Something {
            someField (limit: 10)
        }
    """

    complexity = _evaluate_complexity_with_directives_estimator(query, schema)

    assert complexity == 5


# Add more unit tests regarding the directive estimator
@pytest.mark.spec("estimators: Field without a directive")
def test_directive_estimator_accepts_to_set_missing_complexity():
    schema = """directive @complexity(
      # The complexity value for the field
      value: Int!
    ) on FIELD_DEFINITION

    type Query {
      oneField: String @complexity(value: 3)
      otherField: String @complexity(value: 1)
      withoutDirective: String
    }
    """

    query = """
        query Something {
            oneField
            otherField
            withoutDirective
        }
    """

    complexity = _evaluate_complexity_with_directives_estimator(query, schema, missing_complexity=10)

    assert complexity == 14


def test_directive_estimator_should_accept_field_with_directive_is_part_of_an_object_with_directive():
    schema = """directive @complexity(
      # The complexity value for the field
      value: Int!
    ) on FIELD_DEFINITION

    type Query {
      oneField: Obj @complexity(value: 3)
    }

    type Obj {
      otherField: String @complexity(value: 120)
    }
    """

    query = """
        query Something {
            oneField {
                otherField
            }
        }
    """

    complexity = _evaluate_complexity_with_directives_estimator(query, schema)

    assert complexity == 123


@pytest.mark.spec("estimators: Same field name on two types")
def test_same_field_name_on_different_types_keeps_each_cost():
    schema = """directive @complexity(value: Int!) on FIELD_DEFINITION

    type Query {
      a: A @complexity(value: 0)
      b: B @complexity(value: 0)
    }

    type A {
      id: ID @complexity(value: 50)
    }

    type B {
      id: ID @complexity(value: 3)
    }
    """

    assert _evaluate_complexity_with_directives_estimator("{ a { id } }", schema) == 50
    assert _evaluate_complexity_with_directives_estimator("{ b { id } }", schema) == 3


def test_directives_on_interfaces_and_type_extensions_are_read():
    schema = """directive @complexity(value: Int!) on FIELD_DEFINITION

    interface Node {
      id: ID @complexity(value: 7)
    }

    type Query {
      node: Node @complexity(value: 0)
    }

    extend type Query {
      extra: String @complexity(value: 4)
    }
    """

    assert _evaluate_complexity_with_directives_estimator("{ node { id } extra }", schema) == 11


@pytest.mark.spec("estimators: Cost inherited from an interface")
def test_interface_cost_applies_to_implementations_without_their_own():
    schema = """directive @complexity(value: Int!) on FIELD_DEFINITION

    interface Node {
      id: ID @complexity(value: 7)
    }

    type User implements Node {
      id: ID
    }

    type Query {
      user: User @complexity(value: 0)
    }
    """

    assert _evaluate_complexity_with_directives_estimator("{ user { id } }", schema) == 7


@pytest.mark.spec("estimators: Interface field without a cost")
def test_unannotated_interface_field_uses_most_expensive_implementation():
    schema = """directive @complexity(value: Int!) on FIELD_DEFINITION

    interface Node {
      id: ID
    }

    type User implements Node {
      id: ID @complexity(value: 5)
    }

    type Post implements Node {
      id: ID @complexity(value: 9)
    }

    type Query {
      node: Node @complexity(value: 0)
    }
    """

    assert _evaluate_complexity_with_directives_estimator("{ node { id } }", schema) == 9


def test_cost_is_read_when_the_field_has_other_directives():
    schema = """directive @complexity(value: Int!) on FIELD_DEFINITION

    type Query {
      old: String @deprecated(reason: "Use new") @complexity(value: 8)
    }
    """

    assert _evaluate_complexity_with_directives_estimator("{ old }", schema) == 8
