# cost-calculation Specification

## Purpose
Defines how the cost of a GraphQL document is calculated. Unless a scenario says otherwise, every field costs 1.

## Requirements

### Requirement: Costs add up
The cost of a document SHALL be the sum of the costs of the fields it selects.

#### Scenario: Several fields
- **WHEN** a query selects two fields at 1 each
- **THEN** the cost is 2

### Requirement: Skipped selections are free
A selection excluded by `@skip` or `@include` SHALL cost nothing, and SHALL NOT change the cost of anything else.

#### Scenario: Skipped field
- **WHEN** the query is `{ a { x @skip(if: true) y z } }`
- **THEN** the cost is 3

#### Scenario: Skipped named fragment
- **WHEN** the query is `{ a { ...F @skip(if: true) y z } }`
- **THEN** the cost is 3

#### Scenario: Skipped inline fragment
- **WHEN** the query is `{ a { ... on A @skip(if: true) { x } y z } }`
- **THEN** the cost is 3

#### Scenario: Skipped fragment at the top level
- **WHEN** the query is `{ ... @skip(if: true) { a { x } } a { y z } }`
- **THEN** the cost is 3

### Requirement: Lists multiply by the requested size
The cost of what a list field selects SHALL be multiplied by the size requested through the arguments named in `count_arg_name`, which is `first` by default.

#### Scenario: Default size argument
- **WHEN** a list is requested with `first: 10`, selecting one field
- **THEN** the selected field is counted 10 times

#### Scenario: Largest size wins
- **WHEN** `count_arg_name` is `["first", "last", "limit"]` and a list is requested with `first: 1, limit: 50`
- **THEN** the multiplier is 50

#### Scenario: Schema default counts
- **WHEN** the client omits a size argument that has a schema default of 20
- **THEN** the multiplier is 20

#### Scenario: Size from a variable
- **WHEN** the size is `$n` and the request supplies `n: 7`
- **THEN** the multiplier is 7

#### Scenario: Multiplier cap
- **WHEN** `max_multiplier` is 10 and a list is requested with a size of 500
- **THEN** the multiplier is 10

### Requirement: Connections are sized on request
With `connections=True`, the size requested on a field returning a connection SHALL multiply its `edges` and `nodes`, and nothing else. It SHALL be off by default.

#### Scenario: Edges are multiplied
- **WHEN** `connections` is on and the query is `{ users(first: 10) { edges { node { id name } } } }`
- **THEN** the cost is 32

#### Scenario: Other connection fields are not multiplied
- **WHEN** `connections` is on and the query is `{ users(first: 10) { pageInfo { hasNextPage } total nodes { id } } }`
- **THEN** the cost is 15

#### Scenario: Connections off by default
- **WHEN** `connections` is not set and the query is `{ users(first: 1000) { nodes { id } } }`
- **THEN** the cost is 3

#### Scenario: Connection list inside a fragment
- **WHEN** `connections` is on and `nodes` is selected through a named fragment under `users(first: 10)`
- **THEN** the cost is the same as without the fragment

### Requirement: Fragments cannot hide or explode cost
Every use of a fragment SHALL be counted, while each fragment is calculated once per requested size. A fragment cycle SHALL raise a `GraphQLError`.

#### Scenario: Fragment used twice
- **WHEN** a fragment costing 1 is spread twice
- **THEN** the cost is 2

#### Scenario: Fragments nested many times over
- **WHEN** 10 levels of fragments each spread the next one twice
- **THEN** the cost is 1024 and the innermost field is evaluated fewer than 10 times

#### Scenario: Fragment cycle
- **WHEN** a fragment spreads itself, directly or through another fragment
- **THEN** a `GraphQLError` is raised

### Requirement: Operations do not affect each other
The cost of a document SHALL be the sum of all its operations, each using its own variable defaults.

#### Scenario: Default used to skip in another operation
- **WHEN** operation A defaults `$s` to `true` and operation B defaults `$s` to `false` and skips an expensive field if `$s`
- **THEN** the expensive field of B is counted

#### Scenario: Size default in another operation
- **WHEN** operation A defaults `$n` to 1 and operation B defaults `$n` to 50
- **THEN** B is sized by 50

#### Scenario: Shared fragment
- **WHEN** operations with different size defaults use the same fragment
- **THEN** the fragment is sized separately for each operation
