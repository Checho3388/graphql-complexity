# cost-calculation Specification

## Purpose
Defines how the costs of individual fields are combined into the cost of a GraphQL document. The cost of each field is set by an estimator, as defined in the `estimators` spec.

Unless a scenario says otherwise, it uses `SimpleEstimator(complexity=1)`, so every field costs 1, and the default `Config`. In the queries, `items`, `paged` and `friends` return lists, `users` returns a connection, and the other fields return a single value or object.

## Requirements

### Requirement: Costs add up
The cost of a document SHALL be the sum of the costs of the fields it selects.

#### Scenario: Several fields
- **WHEN** the query is `{ version alias: version }`
- **THEN** the cost is 2: 1 for `version` and 1 for `alias`

### Requirement: Skipped selections are free
A selection excluded by `@skip` or `@include` SHALL cost nothing, and SHALL NOT change the cost of anything else. A selection whose condition is a variable without a value SHALL be counted, so a client cannot hide its cost.

#### Scenario: Skipped field
- **WHEN** the query is `{ a { x @skip(if: true) y z } }`
- **THEN** the cost is 3: 1 for `a`, 1 for `y` and 1 for `z`. `x` is skipped, so it costs 0

#### Scenario: Skipped named fragment
- **WHEN** the query is `{ a { ...F @skip(if: true) y z } } fragment F on A { x }`
- **THEN** the cost is 3: 1 for `a`, 1 for `y` and 1 for `z`. `F` is skipped, so its `x` costs 0

#### Scenario: Skipped inline fragment
- **WHEN** the query is `{ a { ... on A @skip(if: true) { x } y z } }`
- **THEN** the cost is 3: 1 for `a`, 1 for `y` and 1 for `z`. The fragment is skipped, so its `x` costs 0

#### Scenario: Skipped fragment at the top level
- **WHEN** the query is `{ ... @skip(if: true) { a { x } } a { y z } }`
- **THEN** the cost is 3: 1 for the second `a`, 1 for `y` and 1 for `z`. The fragment is skipped, so its `a` and `x` cost 0

#### Scenario: Skip condition without a value
- **WHEN** the query is `query($s: Boolean!) { a { x @skip(if: $s) y z } }` and no variables are supplied
- **THEN** the cost is 4: 1 for `a`, 1 for `x`, 1 for `y` and 1 for `z`. `x` is counted because the value of `$s` is unknown

### Requirement: Lists multiply by the requested size
The cost of what a list field selects SHALL be multiplied by the size requested through the arguments named in `count_arg_name`, which is `first` by default. The cost of the list field itself SHALL NOT be multiplied.

#### Scenario: Default size argument
- **WHEN** the query is `{ droid { friends(first: 10) { name } } }`
- **THEN** the cost is 12: 1 for `droid`, 1 for `friends` and 10 × 1 for `name`

#### Scenario: Largest size wins
- **GIVEN** `count_arg_name` is `["first", "last", "limit"]`
- **WHEN** the query is `{ items(first: 1, limit: 50) { id } }`
- **THEN** the cost is 51: 1 for `items`, plus 50 × 1 for `id`. The size is 50, the larger of 1 and 50

#### Scenario: Schema default counts
- **GIVEN** `count_arg_name` is `["first", "last", "limit"]` and the schema has `paged(first: Int, limit: Int = 20)`
- **WHEN** the query is `{ paged { id } }`
- **THEN** the cost is 21: 1 for `paged`, plus 20 × 1 for `id`. The size is 20, the default of `limit`

#### Scenario: Size from a variable
- **GIVEN** `count_arg_name` is `["first", "last", "limit"]`
- **WHEN** the query is `query($n: Int) { items(limit: $n) { id } }` and the request supplies `n: 7`
- **THEN** the cost is 8: 1 for `items`, plus 7 × 1 for `id`

#### Scenario: Multiplier cap
- **GIVEN** `count_arg_name` is `["limit"]` and `max_multiplier` is 10
- **WHEN** the query is `{ items(limit: 500) { id } }`
- **THEN** the cost is 11: 1 for `items`, plus 10 × 1 for `id`. The size is capped at 10 instead of 500

### Requirement: Connections are sized on request
With `connections=True`, the size requested on a field returning a connection SHALL multiply what its `edges` and `nodes` select, and nothing else. It SHALL be off by default.

#### Scenario: Edges are multiplied
- **GIVEN** `connections` is on
- **WHEN** the query is `{ users(first: 10) { edges { node { id name } } } }`
- **THEN** the cost is 32: 1 for `users`, 1 for `edges` and 10 × 3 for `node`, `id` and `name`

#### Scenario: Other connection fields are not multiplied
- **GIVEN** `connections` is on
- **WHEN** the query is `{ users(first: 10) { pageInfo { hasNextPage } total nodes { id } } }`
- **THEN** the cost is 15: 1 for `users`, 1 for `pageInfo`, 1 for `hasNextPage`, 1 for `total`, 1 for `nodes` and 10 × 1 for `id`

#### Scenario: Connections off by default
- **WHEN** the query is `{ users(first: 1000) { nodes { id } } }`
- **THEN** the cost is 3: 1 for `users`, 1 for `nodes` and 1 for `id`. The size on `users` is ignored

#### Scenario: Connection list inside a fragment
- **GIVEN** `connections` is on
- **WHEN** the query is `{ users(first: 10) { ...F } } fragment F on UserConnection { nodes { id } }`
- **THEN** the cost is 12, the same as without the fragment: 1 for `users`, 1 for `nodes` and 10 × 1 for `id`

### Requirement: Fragments cannot hide or explode cost
Every use of a fragment SHALL be counted, while each fragment is calculated once per requested size. A fragment cycle SHALL raise a `GraphQLError`.

#### Scenario: Fragment used twice
- **WHEN** the query is `{ ...F ...F } fragment F on Query { a }`
- **THEN** the cost is 2: 1 for `a` each time `F` is used

#### Scenario: Fragments nested many times over
- **WHEN** the query is `{ ...F0 }`, each fragment from `F0` to `F9` spreads the next one twice, and `F10` selects `a`
- **THEN** the cost is 1024, because `a` is reached 2 × 2 × … × 2 (10 times) = 1024 times at 1 each, and `a` is evaluated fewer than 10 times

#### Scenario: Fragment cycle
- **WHEN** the query is `{ ...F } fragment F on Query { a ...F }`, or `F` spreads itself through another fragment
- **THEN** a `GraphQLError` containing "Fragment cycle" is raised

### Requirement: Operations do not affect each other
The cost of a document SHALL be the sum of all its operations, each using its own variable defaults.

#### Scenario: Default used to skip in another operation
- **WHEN** the document is `query A($s: Boolean = true) { a @skip(if: $s) } query B($s: Boolean = false) { items(first: 50) @skip(if: $s) { id } }`
- **THEN** the cost is 51: 0 for `A`, whose only field is skipped, and 51 for `B`, which is 1 for `items` plus 50 × 1 for `id`

#### Scenario: Size default in another operation
- **WHEN** the document is `query A($n: Int = 1) { items(first: $n) { id } } query B($n: Int = 50) { items(first: $n) { id } }`
- **THEN** the cost is 53: 2 for `A`, which is 1 for `items` plus 1 × 1 for `id`, and 51 for `B`, which is 1 for `items` plus 50 × 1 for `id`

#### Scenario: Shared fragment
- **WHEN** the document is `query A($n: Int = 1) { ...F } query B($n: Int = 50) { ...F } fragment F on Query { items(first: $n) { id } }`
- **THEN** the cost is 53: 2 for `A`, which is 1 for `items` plus 1 × 1 for `id`, and 51 for `B`, which is 1 for `items` plus 50 × 1 for `id`
