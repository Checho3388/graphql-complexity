# Security Policy

## Supported versions

Security fixes are released for the latest minor version of the current major release.

## Reporting a vulnerability

Please **do not** open a public issue. Use GitHub's
[private vulnerability reporting](https://github.com/Checho3388/graphql-complexity/security/advisories/new)
for this repository.

Include a description, reproduction steps (ideally a query and schema) and the affected version.
You can expect an acknowledgement within 5 business days and a fix or mitigation plan within 30 days.

## Scope

This library estimates query cost to help reject expensive operations. Typical in-scope reports:
queries that bypass or under-report complexity, or inputs that make the analysis itself slow or crash.
It is one layer of defence; combine it with timeouts, rate limiting and persisted queries.
