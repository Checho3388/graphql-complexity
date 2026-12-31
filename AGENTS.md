# Working on graphql-complexity

A Python library that calculates the cost of GraphQL queries and rejects expensive ones.

## Specs come first

`openspec/specs/` says what the library must do. The maintainer approves scenarios, not code, so behavior
changes go through [OpenSpec](https://github.com/Fission-AI/OpenSpec):

1. **Propose** (`openspec-propose`): write the requirements and scenarios. Stop and wait for approval.
2. **Apply** (`openspec-apply-change`): write a failing test per scenario, then the code.
3. **Archive** (`openspec-archive-change`): merge the change into `openspec/specs/`, in the same pull request.

Changes that don't affect behavior (docs, CI, refactors) don't need a proposal.

Link each scenario to a test that proves it:

```python
@pytest.mark.spec("cost-calculation: Skipped named fragment")
```

## Ask the maintainer first

- Changes to dependencies, `.github/`, or release configuration
- Changes to the public API
- Anything that changes the cost of existing queries
- Editing an approved scenario, or removing a `spec` marker

## Checks

```bash
poetry install --extras strawberry-graphql
poetry run pytest --ignore=tests/benchmarks/ --check-specs
poetry run ruff check src tests
poetry run ruff format --check src tests
npx @fission-ai/openspec@2.5.0 validate --all --strict   # needs Node 22.20+
```

Set `OPENSPEC_TELEMETRY=0` to turn off OpenSpec's usage data.

Pull request titles follow Conventional Commits and decide the release. See [CONTRIBUTING.md](CONTRIBUTING.md).
