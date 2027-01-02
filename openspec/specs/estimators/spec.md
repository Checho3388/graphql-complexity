# estimators Specification

## Purpose
Defines the cost that each built-in estimator gives to a single field. Every estimator is then combined in the same way, defined in the `cost-calculation` spec:

- The cost of a field is its own cost, set by the estimator, plus the cost of what it selects.
- On a list, the cost of what it selects is multiplied by the requested size. Its own cost is not.

Each estimator is shown on the same four queries, from simple to complex, so they can be compared. Those scenarios use this schema. Every scenario uses the default `Config` unless it says otherwise.

```graphql
type Query {
  version: String
  user: User
  users(first: Int): [User]
  accounts(limit: Int): [User]
  tags(first: Int): [String]
}
type User { id: ID name: String posts(first: Int): [Post] }
type Post { title: String }
```

## Requirements

### Requirement: SimpleEstimator uses one cost for every field
`SimpleEstimator` SHALL give every field the cost set in `complexity`, and SHALL reject a negative one. It SHALL NOT depend on the field, its arguments or its depth.

#### Scenario: SimpleEstimator on one field
- **GIVEN** `SimpleEstimator(complexity=1)`
- **WHEN** the query is `{ version }`
- **THEN** the cost is 1 for `version`

#### Scenario: SimpleEstimator on nested fields
- **GIVEN** `SimpleEstimator(complexity=1)`
- **WHEN** the query is `{ user { id name } }`
- **THEN** the cost is 3: 1 for `user`, 1 for `id` and 1 for `name`

#### Scenario: SimpleEstimator on a list
- **GIVEN** `SimpleEstimator(complexity=1)`
- **WHEN** the query is `{ users(first: 10) { id name } }`
- **THEN** the cost is 21: 1 for `users`, plus 10 × 2 for `id` and `name`

#### Scenario: SimpleEstimator on nested lists
- **GIVEN** `SimpleEstimator(complexity=1)`
- **WHEN** the query is `{ users(first: 10) { name posts(first: 5) { title } } }`
- **THEN** the cost is 71: 1 for `users`, plus 10 × 7 for what each user selects, which is 1 for `name`, 1 for `posts` and 5 × 1 for `title`

#### Scenario: Constant cost
- **GIVEN** `SimpleEstimator(complexity=5)`
- **WHEN** the query is `{ version anotherVersion: version }`
- **THEN** the cost is 10: 5 for `version` and 5 for `anotherVersion`

#### Scenario: Negative constant cost
- **WHEN** `SimpleEstimator(-1)` is created
- **THEN** a `ValueError` is raised

### Requirement: DirectivesEstimator reads costs from the schema
`DirectivesEstimator` SHALL give a field the cost in its directive, `@complexity(value: ...)` by default. A field without one SHALL take the cost declared on an interface its type implements. An interface field without one SHALL take the highest cost among its implementations. Any other field SHALL cost `missing_complexity`, which is 1 by default. The field's arguments SHALL NOT change its own cost.

#### Scenario: DirectivesEstimator on one field
- **GIVEN** `@complexity(value: 3)` on `Query.users`, `@complexity(value: 2)` on `User.name` and `@complexity(value: 5)` on `User.posts`
- **WHEN** the query is `{ version }`
- **THEN** the cost is 1 for `version`, the default `missing_complexity`, because no cost is declared for it

#### Scenario: DirectivesEstimator on nested fields
- **GIVEN** `@complexity(value: 3)` on `Query.users`, `@complexity(value: 2)` on `User.name` and `@complexity(value: 5)` on `User.posts`
- **WHEN** the query is `{ user { id name } }`
- **THEN** the cost is 4: 1 for `user`, 1 for `id` and 2 for `name`

#### Scenario: DirectivesEstimator on a list
- **GIVEN** `@complexity(value: 3)` on `Query.users`, `@complexity(value: 2)` on `User.name` and `@complexity(value: 5)` on `User.posts`
- **WHEN** the query is `{ users(first: 10) { id name } }`
- **THEN** the cost is 33: 3 for `users`, plus 10 × 3 for `id` and `name`

#### Scenario: DirectivesEstimator on nested lists
- **GIVEN** `@complexity(value: 3)` on `Query.users`, `@complexity(value: 2)` on `User.name` and `@complexity(value: 5)` on `User.posts`
- **WHEN** the query is `{ users(first: 10) { name posts(first: 5) { title } } }`
- **THEN** the cost is 123: 3 for `users`, plus 10 × 12 for what each user selects, which is 2 for `name`, 5 for `posts` and 5 × 1 for `title`

#### Scenario: Custom directive name
- **GIVEN** `directive_name="cost"`, and a schema with `oneField @cost(value: 3)`, `otherField @cost(value: 1)` and `withoutDirective`
- **WHEN** the query is `{ oneField otherField withoutDirective }`
- **THEN** the cost is 5: 3 for `oneField`, 1 for `otherField` and the default 1 for `withoutDirective`

#### Scenario: Field without a directive
- **GIVEN** `missing_complexity=10`, and a schema with `oneField @complexity(value: 3)`, `otherField @complexity(value: 1)` and `withoutDirective`
- **WHEN** the query is `{ oneField otherField withoutDirective }`
- **THEN** the cost is 14: 3 for `oneField`, 1 for `otherField` and 10 for `withoutDirective`

#### Scenario: Same field name on two types
- **GIVEN** `A.id` costs 50, `B.id` costs 3, and `Query.a` and `Query.b` cost 0
- **WHEN** the queries are `{ a { id } }` and `{ b { id } }`
- **THEN** the costs are 50 (0 for `a` and 50 for `A.id`) and 3 (0 for `b` and 3 for `B.id`)

#### Scenario: Cost inherited from an interface
- **GIVEN** `User` implements `Node`, only `Node.id` declares a cost, which is 7, and `Query.user` costs 0
- **WHEN** the query is `{ user { id } }`
- **THEN** the cost is 7: 0 for `user` and 7 for `id`, taken from `Node.id`

#### Scenario: Interface field without a cost
- **GIVEN** `User.id` costs 5, `Post.id` costs 9, both types implement `Node`, `Node.id` declares no cost, and `Query.node` costs 0
- **WHEN** the query is `{ node { id } }`
- **THEN** the cost is 9: 0 for `node` and 9 for `id`, the larger of `User.id` and `Post.id`

### Requirement: PathEstimator reads costs from a mapping
`PathEstimator` SHALL give a field the cost of its most specific matching path, in this order: `Type.field`, `Type.*`, `*.field`, `*.*`. Fields without a match SHALL cost `missing_complexity`, which is 1 by default. Invalid paths and costs SHALL be rejected. The field's arguments SHALL NOT change its own cost.

#### Scenario: PathEstimator on one field
- **GIVEN** the costs `{"Query.users": 3, "User.name": 2, "User.posts": 5}`
- **WHEN** the query is `{ version }`
- **THEN** the cost is 1 for `version`, the default `missing_complexity`, because no cost is declared for it

#### Scenario: PathEstimator on nested fields
- **GIVEN** the costs `{"Query.users": 3, "User.name": 2, "User.posts": 5}`
- **WHEN** the query is `{ user { id name } }`
- **THEN** the cost is 4: 1 for `user`, 1 for `id` and 2 for `name`

#### Scenario: PathEstimator on a list
- **GIVEN** the costs `{"Query.users": 3, "User.name": 2, "User.posts": 5}`
- **WHEN** the query is `{ users(first: 10) { id name } }`
- **THEN** the cost is 33: 3 for `users`, plus 10 × 3 for `id` and `name`

#### Scenario: PathEstimator on nested lists
- **GIVEN** the costs `{"Query.users": 3, "User.name": 2, "User.posts": 5}`
- **WHEN** the query is `{ users(first: 10) { name posts(first: 5) { title } } }`
- **THEN** the cost is 123: 3 for `users`, plus 10 × 12 for what each user selects, which is 2 for `name`, 5 for `posts` and 5 × 1 for `title`

#### Scenario: Most specific path wins
- **GIVEN** the costs `{"User.id": 9, "User.*": 5, "*.id": 3, "*.name": 4}`
- **WHEN** the query is `{ users { id name posts { id } } }`
- **THEN** the cost is 23: 1 for `users`, 9 for `User.id`, 5 for `User.name`, 5 for `User.posts` and 3 for `Post.id`

#### Scenario: Wildcard for any field
- **GIVEN** the costs `{"Query.users": 5, "*.*": 2}`
- **WHEN** the query is `{ users { name } version }`
- **THEN** the cost is 9: 5 for `users`, 2 for `name` and 2 for `version`

#### Scenario: Field without a path
- **GIVEN** no costs and `missing_complexity=4`
- **WHEN** the query is `{ version }`
- **THEN** the cost is 4 for `version`, the value of `missing_complexity`

#### Scenario: Invalid path
- **WHEN** a `PathEstimator` is created with the path `users`, which has no type
- **THEN** a `ValueError` is raised

#### Scenario: Invalid path cost
- **WHEN** a `PathEstimator` is created with the cost `-1`
- **THEN** a `ValueError` is raised

### Requirement: ArgumentsEstimator scales the cost of the field
`ArgumentsEstimator` SHALL give a field the cost `default_complexity` times the value of an argument named in `multipliers`, or times its length when it is a list. A schema default SHALL be used when the client omits the argument. Without a matching argument, the field SHALL cost `default_complexity`.

#### Scenario: ArgumentsEstimator on one field
- **GIVEN** `ArgumentsEstimator(multipliers=["first"])`
- **WHEN** the query is `{ version }`
- **THEN** the cost is 1 for `version`, because it has no `first` argument

#### Scenario: ArgumentsEstimator on nested fields
- **GIVEN** `ArgumentsEstimator(multipliers=["first"])`
- **WHEN** the query is `{ user { id name } }`
- **THEN** the cost is 3: 1 for `user`, 1 for `id` and 1 for `name`

#### Scenario: Number argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"], default_complexity=3)`
- **WHEN** the query is `{ books(limit: 5) }`
- **THEN** the cost is 15: 3 × 5 for `books`

#### Scenario: List argument
- **GIVEN** `ArgumentsEstimator(multipliers=["ids"])`
- **WHEN** the query is `{ books(ids: ["a", "b", "c"]) }`
- **THEN** the cost is 3: 1 × 3 for `books`, because `ids` has 3 values

#### Scenario: No matching argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])`
- **WHEN** the query is `{ books(name: "foo") }`
- **THEN** the cost is 1 for `books`, because `name` is not in `multipliers`

#### Scenario: Argument with a schema default
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])` and a schema with `books(limit: Int = 8)`
- **WHEN** the query is `{ books }`
- **THEN** the cost is 8: 1 × 8 for `books`, the default of `limit`

#### Scenario: Capped argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])` and `max_multiplier` is 25
- **WHEN** the query is `{ books(limit: 1000) }`
- **THEN** the cost is 25: 1 × 25 for `books`, capped at 25 instead of 1000

#### Scenario: Negative argument
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])`
- **WHEN** the query is `{ books(limit: -5) }`
- **THEN** the cost is 0: 1 × 0 for `books`, because a negative size counts as 0 and cannot offset other fields

### Requirement: ArgumentsEstimator charges for the items of a list
On a list, `ArgumentsEstimator` SHALL charge for the items returned, in addition to the list multiplier, which charges for the fields selected on each item. They are configured separately: `multipliers` sets the first and `count_arg_name` in `Config` sets the second.

#### Scenario: ArgumentsEstimator on a list
- **GIVEN** `ArgumentsEstimator(multipliers=["first"])`
- **WHEN** the query is `{ users(first: 10) { id name } }`
- **THEN** the cost is 30: 10 for `users`, plus 10 × 2 for `id` and `name`

#### Scenario: ArgumentsEstimator on nested lists
- **GIVEN** `ArgumentsEstimator(multipliers=["first"])`
- **WHEN** the query is `{ users(first: 10) { name posts(first: 5) { title } } }`
- **THEN** the cost is 120: 10 for `users`, plus 10 × 11 for what each user selects, which is 1 for `name`, 5 for `posts` and 5 × 1 for `title`

#### Scenario: ArgumentsEstimator on a list without subfields
- **GIVEN** `ArgumentsEstimator(multipliers=["first"])`
- **WHEN** the query is `{ tags(first: 1000) }`
- **THEN** the cost is 1000: 1 × 1000 for `tags`, so a large list of plain values is not cheap

#### Scenario: ArgumentsEstimator with a size the Config does not read
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])` and the default `Config`, which reads sizes from `first`
- **WHEN** the query is `{ accounts(limit: 10) { id name } }`
- **THEN** the cost is 12: 10 for `accounts`, plus 1 × 2 for `id` and `name`

#### Scenario: ArgumentsEstimator with the same size in the Config
- **GIVEN** `ArgumentsEstimator(multipliers=["limit"])` and `count_arg_name` is `"limit"`
- **WHEN** the query is `{ accounts(limit: 10) { id name } }`
- **THEN** the cost is 30: 10 for `accounts`, plus 10 × 2 for `id` and `name`
