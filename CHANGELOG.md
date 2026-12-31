# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Releases after 1.3.0 are generated automatically by
[python-semantic-release](https://python-semantic-release.readthedocs.io/) from
[Conventional Commits](https://www.conventionalcommits.org/); see `CONTRIBUTING.md`.
Do not edit the entries below the marker by hand.

<!-- version list -->

## v1.5.0 (2026-12-31)

### Features

- Size Relay-style connections ([#64](https://github.com/Checho3388/graphql-complexity/pull/64),
  [`7e7f251`](https://github.com/Checho3388/graphql-complexity/commit/7e7f25170806a47f1199fe7c69af2501e0e0c041))


## v1.4.0 (2026-12-31)

### Features

- Size lists from several argument names
  ([#61](https://github.com/Checho3388/graphql-complexity/pull/61),
  [`0ea2a89`](https://github.com/Checho3388/graphql-complexity/commit/0ea2a89cc9fa3d8c4beed55e8aa19aac8f627484))


## v1.3.6 (2026-12-31)

### Bug Fixes

- Apply variable defaults per operation
  ([#63](https://github.com/Checho3388/graphql-complexity/pull/63),
  [`6b97aaa`](https://github.com/Checho3388/graphql-complexity/commit/6b97aaa9066291e344ebab9be5aba827bc0c8e3d))


## v1.3.5 (2026-12-31)

### Bug Fixes

- Count parent fields of skipped fragments
  ([#62](https://github.com/Checho3388/graphql-complexity/pull/62),
  [`b9d72bd`](https://github.com/Checho3388/graphql-complexity/commit/b9d72bde7e460890832598d600c742ff5c3c736b))


## v1.3.4 (2026-12-31)

### Bug Fixes

- Key directive costs by type and handle fragment cycles and reuse
  ([#60](https://github.com/Checho3388/graphql-complexity/pull/60),
  [`c886781`](https://github.com/Checho3388/graphql-complexity/commit/c886781473d8eb76a2585a9e3d44905b9453a30c))


## v1.3.3 (2026-12-31)

### Bug Fixes

- Make strawberry-graphql an optional dependency
  ([#58](https://github.com/Checho3388/graphql-complexity/pull/58),
  [`eea2962`](https://github.com/Checho3388/graphql-complexity/commit/eea29625e2ee874257312fd43e7cb5c63b9d6062))


## v1.3.2 (2026-12-29)

### Bug Fixes

- Update PR title action trigger ([#57](https://github.com/Checho3388/graphql-complexity/pull/57),
  [`a8ca9cf`](https://github.com/Checho3388/graphql-complexity/commit/a8ca9cfe0ce0bec9107bba36a15e47f69d1e3c52))

### Documentation

- Align guides with current code ([#56](https://github.com/Checho3388/graphql-complexity/pull/56),
  [`a0cd5d9`](https://github.com/Checho3388/graphql-complexity/commit/a0cd5d9798492427bcd318ef8e8ade097893d6d5))


## v1.3.1 (2026-12-29)

### Bug Fixes

- Use query variables when estimating complexity in extensions
  ([#55](https://github.com/Checho3388/graphql-complexity/pull/55),
  [`bb5900d`](https://github.com/Checho3388/graphql-complexity/commit/bb5900d47a81a60c302ca8a1b79c22c69b20e581))

### Continuous Integration

- Automate releases with python-semantic-release
  ([#54](https://github.com/Checho3388/graphql-complexity/pull/54),
  [`c2f62e8`](https://github.com/Checho3388/graphql-complexity/commit/c2f62e8e0114caf294cbd447cdaba72ded1d188a))


## [1.3.0] - 2026-12-21

### Added

- `PathEstimator`: reads field costs from an external `{"Type.field": cost}` mapping, with `Type.*`, `*.field` and `*.*` wildcards. No schema annotations required.
- `get_complexity` and `build_complexity_tree` accept a `variables` argument with the operation's runtime variables.
- `Config.max_multiplier`: optional cap on each argument-based multiplier and on list fan-out. Defaults to `None` (no cap).
- `ComplexityEstimator.get_field_complexity_with_variables` hook for estimators that need variables. The default implementation calls `get_field_complexity`, so existing custom estimators keep working.
- Python 3.14 is now tested in CI.

### Changed

- **Complexity scores can change for the same query; re-check any tuned thresholds.**
  - Lists declared as `NonNull` (e.g. `[User!]!`) are now recognized, so descendant costs multiply by their count.
  - `ArgumentsEstimator` and list counts resolve variables (including operation variable defaults) and fall back to schema argument defaults when the argument is omitted. An explicit `null` is no longer replaced by a variable default.
  - List-valued variables count by length, and negative numeric multipliers count as `0`.
- **Dropped support for Python 3.10** (end of life). The minimum supported version is now Python 3.11.
- Linting and formatting now use `ruff` (replacing `flake8` and `black`).

## [1.2.1] - 2026-12-17

### Fixed

- `get_complexity` no longer crashes with `AttributeError` on operations that declare a variable without a default value (e.g. `query ($n: Int) { ... }`).
- `@include(if: $var)` / `@skip(if: $var)` with a variable whose value is unknown at analysis time now counts the field instead of silently excluding it.

## [1.2.0] - 2026-12-15

### Added

- `build_complexity_rule` (`graphql_complexity.extensions.validation_rule`): a framework-agnostic `graphql-core` validation rule, usable with Ariadne (`validation_rules=[...]`), Graphene and any `graphql-core` server.
- Documentation for Ariadne and Graphene integrations, `SECURITY.md`, issue templates.

## [1.0.0] - 2026-02-19

This release introduces argument-aware complexity estimation and improved developer tooling.

### Added

- **`ArgumentsEstimator`**: a new built-in estimator that multiplies field complexity by a numeric argument value (e.g. `limit: 10`) or by the length of a list argument (e.g. `ids: ["a", "b", "c"]`). Particularly useful for APIs with pagination or batch-style arguments where the cost of a field scales with its inputs.

- **`explain` command**: a new utility that prints a detailed breakdown of the complexity calculation, making it easier to understand how the final score is computed and to debug estimator behavior.

- **Benchmark tests**: a benchmarking suite to track performance across releases and catch regressions early. This ensures the library stays fast as new features are added.

- **Playground link in README**: added a link to an interactive playground so new users can explore the library without any local setup.

### Breaking Changes

None.

## [0.4.2] - 2026-02-10

This release focuses on broadening environment support, improving project documentation, and strengthening our testing suite.

### 🌟 Highlights
* **Python 3.13 Support:** We've officially added support for the latest Python release. Stay on the cutting edge without breaking your complexity logic.

### 📝 Documentation & DX
* **New Guidelines:** Added `CHANGELOG.md` and `CONTRIBUTING.md` to make it easier for the community to get involved.
* **Better Examples:** Expanded the `README.md` with more detailed use cases to help you implement complex cost analysis faster.

### 🛠️ Internal Improvements
* **Unit Testing:** Significant improvements to the test suite to ensure better stability and reliability by @Checho3388 in #11

## [0.3.2] - 2024-03-14

### Added
- DirectivesEstimator for schema-based complexity calculation
- SimpleEstimator for basic complexity calculation
- Support for Strawberry GraphQL integration
- Comprehensive test coverage
- CI/CD with GitHub Actions

### Fixed
- Various bug fixes and stability improvements

## [0.3.1] - 2024-02

### Added
- Core complexity calculation functionality
- Custom estimator support

### Fixed
- Bug fixes from initial release

## [0.3.0] - 2024-01

Initial public release.

### Added
- Basic GraphQL query complexity analysis
- Visit-based complexity calculation algorithm
- Extensible estimator interface
- PyPI package publication
- MIT license

[0.3.2]: https://github.com/Checho3388/graphql-complexity/releases/tag/v0.3.2
[0.3.1]: https://github.com/Checho3388/graphql-complexity/releases/tag/v0.3.1
[0.3.0]: https://github.com/Checho3388/graphql-complexity/releases/tag/v0.3.0
