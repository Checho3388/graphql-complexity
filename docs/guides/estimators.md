# Estimators

An **estimator** is the strategy that decides how much complexity to assign to each field in a
GraphQL query. `graphql-complexity` ships with four built-in estimators that cover the most
common use cases.

---

## SimpleEstimator

`SimpleEstimator` assigns a **constant complexity value** to every field. Nested fields are
multiplied together as the algorithm descends the query tree, so deeper queries naturally cost
more.

### Usage

```python
from graphql_complexity import SimpleEstimator

estimator = SimpleEstimator(complexity=1)
```

### Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `complexity` | `int` | `1` | Complexity score assigned to each field |

### Example

```python
from graphql_complexity import get_complexity, SimpleEstimator
from graphql import build_schema

schema = build_schema("""
    type Post {
        title: String
        body: String
    }
    type Query {
        post: Post
    }
""")

query = """{ post { title body } }"""

# Each field costs 1 point — post + title + body = 3
complexity = get_complexity(query=query, schema=schema, estimator=SimpleEstimator(complexity=1))
print(complexity)  # 3
```

---

## DirectivesEstimator

`DirectivesEstimator` lets you annotate individual fields in your **schema** with a
`@complexity` directive, giving you fine-grained control over which fields are expensive.

Fields without the directive receive a default cost of `1`.

### Schema Directive

You must include the directive definition in your schema:

```
directive @complexity(
  value: Int!
) on FIELD_DEFINITION
```

### Usage

```python
from graphql_complexity import DirectivesEstimator

schema = """
directive @complexity(
  value: Int!
) on FIELD_DEFINITION

type Query {
  cheapField: String @complexity(value: 1)
  expensiveField: String @complexity(value: 10)
  defaultField: String
}
"""

estimator = DirectivesEstimator(schema)
```

### Full Example

```python
from graphql_complexity import get_complexity, DirectivesEstimator
from graphql import build_schema

raw_schema = """
directive @complexity(value: Int!) on FIELD_DEFINITION

type User {
    id: ID!
    name: String!
    posts: [Post] @complexity(value: 5)
}

type Post {
    title: String
    body: String @complexity(value: 3)
}

type Query {
    user: User @complexity(value: 2)
}
"""

schema = build_schema(raw_schema)

query = """
    query {
        user {
            id
            name
            posts {
                title
                body
            }
        }
    }
"""

estimator = DirectivesEstimator(raw_schema)
complexity = get_complexity(query=query, schema=schema, estimator=estimator)
print(complexity)
```

---

## ArgumentsEstimator

`ArgumentsEstimator` scales the complexity of a field by the value of one of its **numeric
arguments** (e.g. `limit`, `first`) or by the **length of a list argument** (e.g. `ids`).
This makes queries that fetch more items cost proportionally more.

Fields with no matching argument fall back to `default_complexity`.

### Usage

```python
from graphql_complexity import ArgumentsEstimator

estimator = ArgumentsEstimator(
    multipliers=["limit", "first", "ids"],
    default_complexity=1,
)
```

### Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `multipliers` | `list[str]` | — | Argument names to inspect for a multiplier value |
| `default_complexity` | `int` | `1` | Base complexity score per field, multiplied by the argument value |

### How the multiplier is resolved

1. The estimator walks the field's arguments in **query order** and stops at the first name that
   appears in `multipliers`.
2. Literals and **variables** are resolved first. Pass runtime values with
   `get_complexity(..., variables={...})`; variable defaults declared in the operation
   (`query ($n: Int = 6)`) are used when no value is supplied. An explicit `null` is not
   replaced by the default.
3. If the value is an **integer**, it is used as the multiplier. Negative values count as `0`.
4. If the value is a **list**, its **length** is used.
5. If no matching argument is present, the **schema default** of the first matching argument
   (e.g. `limit: Int = 8`) is used.
6. Otherwise (e.g. a string value, or nothing found) the multiplier is `1` and the field costs
   `default_complexity`.

If `Config.max_multiplier` is set, every multiplier is capped at that value (see
[Capping multipliers](#capping-multipliers)).

### Example

```python
from graphql_complexity import get_complexity, ArgumentsEstimator
from graphql import build_schema

schema = build_schema("""
    type Query {
        books(limit: Int, ids: [String]): String
        version: String
    }
""")

estimator = ArgumentsEstimator(multipliers=["limit", "ids"], default_complexity=1)

# limit: 10  →  1 * 10 = 10
complexity = get_complexity(
    query="{ books(limit: 10) }",
    schema=schema,
    estimator=estimator,
)
print(complexity)  # 10

# ids: ["a", "b", "c"]  →  1 * 3 = 3
complexity = get_complexity(
    query='{ books(ids: ["a", "b", "c"]) }',
    schema=schema,
    estimator=estimator,
)
print(complexity)  # 3

# No matching argument  →  default_complexity = 1
complexity = get_complexity(
    query="{ version }",
    schema=schema,
    estimator=estimator,
)
print(complexity)  # 1
```

### Variables

```python
estimator = ArgumentsEstimator(multipliers=["limit"])

get_complexity(
    "query ($n: Int) { books(limit: $n) }",
    schema,
    estimator,
    variables={"n": 7},
)  # 7
```

### Capping multipliers

Set `max_multiplier` on `Config` to stop clients from requesting unrealistic sizes. The cap applies
to argument-based multipliers and to list fan-out. The default, `None`, means no cap.

```python
from graphql_complexity.config import Config

get_complexity(
    "{ books(limit: 1000) }",
    schema,
    ArgumentsEstimator(multipliers=["limit"]),
    Config(max_multiplier=25),
)  # 25
```

### List size arguments

A list field's children are multiplied by the size the client asks for. By default only `first` is
read. Set `count_arg_name` to other names if your schema uses them. When a field has several, the
largest size wins (including schema defaults), so a small value can't hide a big one.

```python
config = Config(count_arg_name=["first", "last", "limit"])

get_complexity(query, schema, estimator, config)

# The framework integrations accept the same config.
build_complexity_rule(estimator, max_complexity=100, config=config)
build_complexity_extension(estimator, max_complexity=100, config=config)
```

This applies to fields that return a list.

### Relay-style connections

In a connection, the size argument is on one field and the list is under it, in `edges` or `nodes`.
Set `connections=True` to carry the size down:

```python
config = Config(connections=True)

get_complexity(
    "{ users(first: 10) { edges { node { id name } } } }",
    schema,
    SimpleEstimator(1),
    config,
)  # 32, instead of 5
```

Only `edges` and `nodes` are multiplied; `pageInfo` and other fields are not. It is off by default
because it raises costs, so check your limit before turning it on.

---

## PathEstimator

`PathEstimator` reads field costs from an **external mapping** instead of the schema, so you can
define (and change) costs without annotating or modifying the GraphQL schema, for example from a
configuration file.

### Usage

```python
from graphql_complexity import PathEstimator, get_complexity

estimator = PathEstimator(
    costs={
        "Query.users": 5,
        "User.posts": 10,
        "Post.expensiveReport": 100,
        "Post.*": 2,  # every other field of Post
        "*.id": 0,  # `id` on any type
    },
    missing_complexity=1,
)

get_complexity("{ users { posts { id title } } }", schema, estimator)
```

### Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `costs` | `Mapping[str, int]` | — | Cost per `"Type.field"` path. Costs must be non-negative integers |
| `missing_complexity` | `int` | `1` | Cost of fields that match no entry |

### Matching rules

Paths use the **declared parent type** of the field (for a field selected on an interface, that
is the interface name). When several entries match, the most specific wins:

1. `Type.field`: exact match
2. `Type.*`: every field of a type
3. `*.field`: a field name on any type
4. `*.*`: any field
5. `missing_complexity`

Invalid paths (anything other than `Type.field`) and invalid costs raise `ValueError` when the
estimator is created.
