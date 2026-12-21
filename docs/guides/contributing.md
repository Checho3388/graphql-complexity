# Contributing

Contributions are welcome! Here's how to get started.

## Development Setup

1. Clone the repository:

```bash
git clone https://github.com/Checho3388/graphql-complexity.git
cd graphql-complexity
```

2. Install dependencies with Poetry:

```bash
poetry install --extras strawberry-graphql
```

3. Run the test suite:

```bash
poetry run pytest
```

## Code Style

- The project uses **ruff** for linting and formatting and **mypy** for type checking.
- Run linting with:

```bash
poetry run ruff check src tests
poetry run ruff format src tests
poetry run mypy src/
```

## Submitting Changes

1. Fork the repository and create a feature branch.
2. Write tests for your changes.
3. Ensure all tests and linters pass.
4. Open a pull request against the `main` branch with a
   [Conventional Commit](https://www.conventionalcommits.org/) title.

## Commit and PR Title Convention

Pull requests are **squash-merged**, so the PR title becomes the commit message on `main`
and determines the next release. Use `type(optional scope): description`:

| Type | Release | Use for |
| --- | --- | --- |
| `fix`, `perf` | patch | Bug fixes and performance improvements |
| `feat` | minor | New backwards-compatible functionality |
| `feat!`, `fix!`, ... or a `BREAKING CHANGE:` footer | major | Backwards-incompatible changes |
| `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore` | none | Changes that do not affect the published package |

Examples: `fix: handle fragments on interfaces`, `feat(estimators): add PathEstimator`,
`feat!: drop Python 3.10`.

:::{warning}
Changes that alter the complexity score of existing queries can break users' rate limits and
rejection thresholds. Mark them as breaking (`!` or a `BREAKING CHANGE:` footer), or at the
very least flag them in the title and description. The version bump is only as good as the title.
:::

## Releases

Releases are automated with
[python-semantic-release](https://python-semantic-release.readthedocs.io/). After a commit lands
on `main` and CI passes, the `Release` workflow bumps the version in `pyproject.toml`, updates
`CHANGELOG.md`, tags `vX.Y.Z`, creates the GitHub release and publishes to PyPI. Commits that
are not `fix`, `perf`, `feat` or breaking do not produce a release. Never bump the version or
edit the changelog by hand.

## Reporting Issues

Please use the [GitHub Issues](https://github.com/Checho3388/graphql-complexity/issues)
tracker for bug reports and feature requests.
