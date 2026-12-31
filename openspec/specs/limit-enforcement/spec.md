# limit-enforcement Specification

## Purpose
Defines how requests over the configured limit are rejected by the validation rule and the Strawberry extension.

## Requirements

### Requirement: Requests over the limit are rejected
A request SHALL be rejected with a GraphQL error when its cost is greater than `max_complexity`, and accepted when it is equal or lower.

#### Scenario: Over the limit
- **WHEN** the limit is 1 and the cost is 2
- **THEN** the validation rule reports one error stating the limit and the cost

#### Scenario: At the limit
- **WHEN** the limit is 2 and the cost is 2
- **THEN** no error is reported

#### Scenario: Over the limit in Strawberry
- **WHEN** a request to a Strawberry schema costs more than the limit
- **THEN** the response has an error and no data

### Requirement: Rejected requests do no work
A rejected request SHALL NOT run any resolver.

#### Scenario: Resolvers are not called
- **WHEN** a request over the limit is sent to a Strawberry schema
- **THEN** its resolvers are never called

### Requirement: Estimation time is bounded
A document whose operations use too many different variable defaults SHALL be rejected with a GraphQL error, instead of being calculated.

#### Scenario: Too many different defaults
- **WHEN** a document has 400 operations, each with a different default
- **THEN** it is rejected with a GraphQL error

#### Scenario: Many operations with the same defaults
- **WHEN** a document has 400 operations with the same default
- **THEN** its cost is calculated
