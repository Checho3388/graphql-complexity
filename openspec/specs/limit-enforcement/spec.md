# limit-enforcement Specification

## Purpose
Defines how requests over the configured limit are rejected by the validation rule and the Strawberry extension.

Unless a scenario says otherwise, it uses `SimpleEstimator(complexity=1)`, so every field costs 1, and the default `Config`.

## Requirements

### Requirement: Requests over the limit are rejected
A request SHALL be rejected with a GraphQL error when its cost is greater than `max_complexity`, and accepted when it is equal or lower.

#### Scenario: Over the limit
- **GIVEN** the validation rule with a limit of 1
- **WHEN** the query is `{ a b }`
- **THEN** one error is reported, stating that the limit is 1 and the cost is 2: 1 for `a` and 1 for `b`

#### Scenario: At the limit
- **GIVEN** the validation rule with a limit of 2
- **WHEN** the query is `{ a b }`
- **THEN** no error is reported, because the cost is 2: 1 for `a` and 1 for `b`

#### Scenario: Over the limit in Strawberry
- **GIVEN** a Strawberry schema with a limit of 1
- **WHEN** the query is `{ a1ComplexityField alias: a1ComplexityField }`
- **THEN** the response has no data and the error "Query is too complex. Max complexity is 1, estimated complexity is 2"

### Requirement: Rejected requests do no work
A rejected request SHALL NOT run any resolver.

#### Scenario: Resolvers are not called
- **GIVEN** a Strawberry schema with `SimpleEstimator(complexity=10)` and a limit of 1
- **WHEN** the query is `{ resolverCallsCount }`
- **THEN** the resolver of `resolverCallsCount` is never called, because the cost is 10

### Requirement: Estimation time is bounded
A document whose operations use too many different variable defaults SHALL be rejected with a GraphQL error, instead of being calculated.

#### Scenario: Too many different defaults
- **WHEN** a document has 400 operations like `query Q0($n: Int = 0) { items(first: $n) { id } }`, each with a different default for `$n`
- **THEN** it is rejected with a GraphQL error containing "different variable defaults", whatever the limit is

#### Scenario: Many operations with the same defaults
- **WHEN** a document has 400 operations like `query Q0($n: Int = 1) { items(first: $n) { id } }`, all with the same default for `$n`
- **THEN** the cost is 800: 400 × 2, where each operation costs 1 for `items` plus 1 × 1 for `id`
