[![GraphQL Complexity Logo](https://github.com/Checho3388/graphql-complexity/raw/main/.github/logo.png)](https://github.com/Checho3388/graphql-complexity/raw/main/.github/logo.png)

# GraphQL Complexity

[![Build](https://github.com/Checho3388/graphql-complexity/actions/workflows/python-build.yml/badge.svg)](https://github.com/Checho3388/graphql-complexity/actions/workflows/python-build.yml)
[![PyPI](https://img.shields.io/pypi/v/graphql-complexity?label=pypi%20package)](https://pypi.org/project/graphql-complexity/)
[![codecov](https://codecov.io/gh/Checho3388/graphql-complexity/graph/badge.svg?token=4LH7AVN119)](https://codecov.io/gh/Checho3388/graphql-complexity)
[![Downloads](https://static.pepy.tech/badge/graphql-complexity)](https://pepy.tech/project/graphql-complexity)
[![Python Version](https://img.shields.io/pypi/pyversions/graphql-complexity)](https://pypi.org/project/graphql-complexity/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![CodSpeed](https://img.shields.io/endpoint?url=https://codspeed.io/badge.json)](https://app.codspeed.io/Checho3388/graphql-complexity?utm_source=badge)

Python library for **GraphQL query cost analysis and complexity limiting**. Protect your API from expensive queries, deeply nested requests and DoS attacks by calculating complexity before execution. Works with Strawberry, Ariadne, Graphene, FastAPI, Flask and any `graphql-core` server.

🎮 **Try it live:** [graphql-complexity playground](https://checho3388.github.io/graphql-complexity-playground/)
📖 **Full docs:** [graphql-complexity.readthedocs.io](https://graphql-complexity.readthedocs.io)  
✍️ **Read more:** [Protecting your GraphQL API: the complexity problem you didn't know you had](https://medium.com/@ezequiel.grondona/protecting-your-graphql-api-the-complexity-problem-you-didnt-know-you-had-b74425d4bd8b)

---

## Installation

```bash
pip install graphql-complexity

# With Strawberry GraphQL support
pip install graphql-complexity[strawberry-graphql]
```

## Quick Start

```python
from graphql_complexity import get_complexity, SimpleEstimator
from graphql import build_schema

schema = build_schema("""
    type User {
        id: ID!
        name: String!
    }
    type Query {
        user: User
    }
""")

complexity = get_complexity(
    query="query { user { id name } }",
    schema=schema,
    estimator=SimpleEstimator(complexity=1),
)

if complexity > 10:
    raise Exception(f"Query is too complex: {complexity}")
```

## Estimators

| Estimator | Description |
|---|---|
| `SimpleEstimator` | Assigns a constant cost to every field |
| `DirectivesEstimator` | Reads cost from `@complexity(value: N)` schema directives |
| `ArgumentsEstimator` | Multiplies cost by a numeric/list argument (e.g. `limit`, `ids`); supports variables, schema defaults and an optional `Config(max_multiplier=...)` cap |
| `PathEstimator` | Reads cost from an external `{"Type.field": N}` mapping, with `Type.*` / `*.field` wildcards |
| Custom | Subclass `ComplexityEstimator` and implement `get_field_complexity` |

```python
from graphql_complexity import PathEstimator

estimator = PathEstimator({"Query.users": 5, "User.posts": 10, "Post.*": 2, "*.id": 0})
```

Runtime variables are supported by passing `variables={...}` to `get_complexity`.

See the [estimators docs](https://graphql-complexity.readthedocs.io/en/latest/guides/estimators.html) for full reference and examples.

## Integrations

| Framework | How |
|---|---|
| Strawberry (incl. FastAPI) | `build_complexity_extension` |
| Ariadne | `build_complexity_rule` → `validation_rules=[...]` |
| Graphene / Graphene-Django | `build_complexity_rule` with `graphql.validate`, or middleware |
| Flask, any `graphql-core` server | `build_complexity_rule` or `get_complexity` |

Ariadne in 3 lines:

```python
from graphql_complexity import SimpleEstimator
from graphql_complexity.extensions.validation_rule import build_complexity_rule

rule = build_complexity_rule(SimpleEstimator(complexity=1), max_complexity=100)
app = GraphQL(schema, validation_rules=[rule])
```

See the [integrations docs](https://graphql-complexity.readthedocs.io/en/latest/guides/integrations.html) for full examples.

## Why graphql-complexity?

| | graphql-complexity | Depth-limit only | Hand-rolled checks |
|---|---|---|---|
| Per-field cost (not just depth) | ✅ | ❌ | ⚠️ |
| Argument multipliers (`limit`, `first`, `ids`) | ✅ | ❌ | ⚠️ |
| `@complexity` schema directives | ✅ | ❌ | ❌ |
| Custom estimators | ✅ | ❌ | ✅ |
| Explain which fields cost what | ✅ | ❌ | ❌ |
| Rejects before any resolver runs | ✅ | ✅ | ⚠️ |

## Stability and versioning

Follows [Semantic Versioning](https://semver.org). The public API is what is exported from
`graphql_complexity` and `graphql_complexity.extensions.*`. Breaking changes only happen in major
releases and are listed in the [changelog](CHANGELOG.md). Supported: Python 3.10–3.13, `graphql-core` 3.2+.

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md).


## Credits

Estimators idea was heavily inspired by [graphql-query-complexity](https://github.com/slicknode/graphql-query-complexity).

## License

[MIT](LICENSE)
