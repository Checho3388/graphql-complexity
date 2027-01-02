# estimators Specification

## Purpose
Defines the cost that each built-in estimator gives to a single field. How those costs are combined is defined in the `cost-calculation` spec. Scenarios use the default `Config` unless they say otherwise.

## Requirements

### Requirement: SimpleEstimator uses one cost for every field
`SimpleEstimator` SHALL give every field the cost set in `complexity`, and SHALL reject a negative one.

#### Scenario: Constant cost
- **GIVEN** `SimpleEstimator(complexity=5)`
- **WHEN** the query is `{ version anotherVersion: version }`
- **THEN** the cost is 10

#### Scenario: Negative constant cost
- **WHEN** `SimpleEstimator(-1)` is created
- **THEN** a `ValueError` is raised

### Requirement: DirectivesEstimator reads costs from the schema
`DirectivesEstimator` SHALL give a field the cost in its directive, `@complexity(value: ...)` by default. A field without one SHALL take the cost declared on an interface its type implements. An interface field without one SHALL take the highest cost among its implementations. Any other field SHALL cost `missing_complexity`, which is 1 by default.

#### Scenario: Custom directive name
- **GIVEN** `directive_name="cost"`, and a schema with `oneField @cost(value: 3)`, `otherField @cost(value: 1)` and `withoutDirective`
- **WHEN** the query is `{ oneField otherField withoutDirective }`
- **THEN** the cost is 5

#### Scenario: Field without a directive
- **GIVEN** `missing_complexity=10`, and a schema with `oneField @complexity(value: 3)`, `otherField @complexity(value: 1)` and `withoutDirective`
- **WHEN** the query is `{ oneField otherField withoutDirective }`
- **THEN** the cost is 14

#### Scenario: Same field name on two types
- **GIVEN** `A.id` costs 50, `B.id` costs 3, and `Query.a` and `Query.b` cost 0
- **WHEN** the queries are `{ a { id } }` and `{ b { id } }`
- **THEN** the costs are 50 and 3

#### Scenario: Cost inherited from an interface
- **GIVEN** `User` implements `Node`, only `Node.id` declares a cost, which is 7, and `Query.user` costs 0
- **WHEN** the query is `{ user { id } }`
- **THEN** the cost is 7

#### Scenario: Interface field without a cost
- **GIVEN** `User.id` costs 5, `Post.id` costs 9, both types implement `Node`, `Node.id` declares no cost, and `Query.node` costs 0
- **WHEN** the query is `{ node { id } }`
- **THEN** the cost is 9

### Requirement: PathEstimator reads costs from a mapping
`PathEstimator` SHALL give a field the cost of its most specific matching path, in this order: `Type.field`, `Type.*`, `*.field`, `*.*`. Fields without a match SHALL cost `missing_complexity`, which is 1 by default. Invalid paths and costs SHALL be rejected.

#### Scenario: Most specific path wins
- **GIVEN** the costs `{"User.id": 9, "User.*": 5, "*.id": 3, "*.name": 4}`
- **WHEN** the query is `{ users { id name posts { id } } }`
- **THEN** the cost is 23: 1 for `users`, 9 for `User.id`, 5 for `User.name`, 5 for `User.posts` and 3 for `Post.id`

#### Scenario: Wildcard for any field
- **GIVEN** the costs `{"Query.users": 5, "*.*": 2}`
- **WHEN** the query is `{ users { name } version }`
- **THEN** the cost is 9

#### Scenario: Field without a path
- **GIVEN** no costs and `missing_complexity=4`
- **WHEN** the query is `{ version }`
- **THEN** the cost is 4

#### Scenario: Invalid path
- **WHEN** a `PathEstimator` is created with the path `users`, which has no type
- **THEN** a `ValueError` is raised

#### Scenario: Invalid path cost
- **WHEN** a `PathEstimator` is created with the cost `-1`
- **THEN** a `ValueError` is raised

### Requirement: ArgumentsEstimator scales the cost of the field
`ArgumentsEstimator` SHALL give a field the cost `default_complexity` times the value of an argument named in `multipliers`, or times its length when it is a list. A schema default SHALL be used when the client omits the argument. Without a matching argument, the field SHALL cost `default_complexity`.

This is separate from the list multiplier in `cost-calculation`, which applies to what a list field selects. Both apply when they read the same argument.

#### Scenario: Number argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"], default_complexity=3)`
- **WHEN** the query is `{ books(limit: 5) }`
- **THEN** the cost is 15

#### Scenario: List argument
- **GIVEN** `ArgumentsEstimator(multipliers=["ids"])`
- **WHEN** the query is `{ books(ids: ["a", "b", "c"]) }`
- **THEN** the cost is 3

#### Scenario: No matching argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])`
- **WHEN** the query is `{ books(name: "foo") }`
- **THEN** the cost is 1

#### Scenario: Argument with a schema default
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])` and a schema with `books(limit: Int = 8)`
- **WHEN** the query is `{ books }`
- **THEN** the cost is 8

#### Scenario: Capped argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])` and `max_multiplier` is 25
- **WHEN** the query is `{ books(limit: 1000) }`
- **THEN** the cost is 25

#### Scenario: Negative argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])`
- **WHEN** the query is `{ books(limit: -5) }`
- **THEN** the cost is 0, not a negative number that would offset other fields

#### Scenario: Size argument on a list field
- **GIVEN** `ArgumentsEstimator(multipliers=["first"])` and a schema where `items` returns a list
- **WHEN** the query is `{ items(first: 10) { id } }`
- **THEN** the cost is 20: 10 for `items` and 10 times 1 for `id`
