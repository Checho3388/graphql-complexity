# Contributing to graphql-complexity

Thank you for your interest in contributing! 🎉

## How to Contribute

### Reporting Bugs

Found a bug? Please [open an issue](https://github.com/Checho3388/graphql-complexity/issues/new) with:

- Description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Python version and environment details

### Suggesting Features

Have an idea? [Open an issue](https://github.com/Checho3388/graphql-complexity/issues/new) describing:

- The problem you’re trying to solve
- Your proposed solution
- Any alternatives you’ve considered

### Specs

What the library must do is written in `openspec/specs/`. If your change affects behavior, start with a
proposal that describes it as requirements and scenarios, and link each scenario to a test with
`@pytest.mark.spec("<spec>: <scenario>")`. CI fails if a scenario has no passing test. See
[AGENTS.md](AGENTS.md) for the workflow.

### Pull Requests

1. Fork the repository
1. Create a branch: `git checkout -b feat/your-feature`
1. Make your changes
1. Run tests: `pytest tests/ -v`
1. Push: `git push origin feat/your-feature`
1. Open a Pull Request whose **title follows [Conventional Commits](#commit-and-pr-title-convention)**

Pull requests are **squash-merged**: the PR title becomes the commit message on `main`, so
the title (not the individual commits on your branch) decides the release. A CI check
rejects titles that are not Conventional Commits.

### Commit and PR title convention

Format: `type(optional scope): short description`

| Type | Release | Use for |
| --- | --- | --- |
| `fix` | patch | Bug fixes |
| `perf` | patch | Performance improvements |
| `feat` | minor | New backwards-compatible functionality |
| `feat!`, `fix!`, ... or a `BREAKING CHANGE:` footer | major | Backwards-incompatible changes |
| `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore` | none | Everything that does not change the published behavior |

Examples: `fix: handle fragments on interfaces`, `feat(estimators): add PathEstimator`,
`feat!: drop Python 3.10`.

**Breaking changes.** Mark the title with `!` (or add a `BREAKING CHANGE: <what and how to migrate>`
footer to the PR description, which becomes the squash commit body). Besides API removals,
treat any change that **alters computed complexity scores** for existing queries as breaking
or at least call it out in the title and description: users set rate limits and rejection
thresholds against those numbers. The version bump is only as good as the title, so
reviewers should check it before merging.

### Releases

Releases are fully automated with
[python-semantic-release](https://python-semantic-release.readthedocs.io/). When a commit lands
on `main` and CI passes, the `Release` workflow reads the Conventional Commits since the last
tag and, if any of them warrants a release, bumps the version in `pyproject.toml`, updates
`CHANGELOG.md`, tags `vX.Y.Z`, creates the GitHub release and publishes to PyPI. Do not bump
the version or edit `CHANGELOG.md` by hand.

### Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/graphql-complexity.git
cd graphql-complexity

# Install dependencies
poetry install

# Run tests
pytest tests/ -v

# Run linting and formatting
ruff check src tests
ruff format src tests
mypy src/
```

### Code Style

- Code is linted and formatted with ruff (`ruff check`, `ruff format`)
- Add type hints
- Write tests for new features
- Update documentation

### Testing

All code must include tests:

```bash
pytest tests/ -v --cov=src/graphql_complexity
```

### Benchmarks

Benchmarks live in `tests/benchmarks/` and use the `pytest-benchmark` API. They run
with [CodSpeed](https://codspeed.io) on every pull request, which reports any
performance change. To run them locally:

```bash
poetry run pytest tests/benchmarks/ --codspeed
```

### Questions?

Feel free to open an issue or start a discussion!

## Code of Conduct

Be respectful and constructive. We’re all here to build great software together.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.