"""The spec check must fail whenever a scenario isn't proven by a passing test."""

import shutil
import subprocess
import sys
from pathlib import Path

import pytest

SPEC = """# cost Specification

## Purpose
Example.

## Requirements

### Requirement: Fields cost
The cost SHALL be summed.

#### Scenario: Two fields
- **WHEN** two fields are requested
- **THEN** the cost is 2
"""
LINKED = '@pytest.mark.spec("cost: Two fields")\n'


def _run(tmp_path, test_code, *args, spec=SPEC, change=None):
    (tmp_path / "openspec/specs/cost").mkdir(parents=True)
    (tmp_path / "openspec/specs/cost/spec.md").write_text(spec)
    if change:
        (tmp_path / "openspec/changes/add-x/specs/cost").mkdir(parents=True)
        (tmp_path / "openspec/changes/add-x/specs/cost/spec.md").write_text(change)
    (tmp_path / "pytest.ini").write_text("[pytest]\n")
    shutil.copy(Path(__file__).with_name("conftest.py"), tmp_path / "conftest.py")
    (tmp_path / "test_it.py").write_text("import pytest\n\n" + test_code)
    command = [sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider", *args]
    return subprocess.run(command, cwd=tmp_path, capture_output=True, text=True)


def test_scenario_with_a_passing_test_is_accepted(tmp_path):
    result = _run(tmp_path, LINKED + "def test_a(): pass\n", "--check-specs")

    assert result.returncode == 0, result.stdout
    assert "1 scenarios" in result.stdout


@pytest.mark.parametrize(
    "test_code",
    [
        "def test_a(): pass\n",
        LINKED + "@pytest.mark.skip\ndef test_a(): pass\n",
        LINKED + "def test_a(): pytest.skip()\n",
        LINKED + "@pytest.mark.xfail\ndef test_a(): assert False\n",
    ],
    ids=["no test", "skipped", "skipped while running", "expected failure"],
)
def test_unproven_scenario_is_rejected(tmp_path, test_code):
    result = _run(tmp_path, "def test_other(): pass\n" + test_code, "--check-specs")

    assert result.returncode == 1
    assert "no passing test: cost: Two fields" in result.stdout


def test_link_to_an_unknown_scenario_is_rejected(tmp_path):
    code = LINKED + "def test_a(): pass\n" + '@pytest.mark.spec("cost: Typo")\ndef test_b(): pass\n'

    result = _run(tmp_path, code, "--check-specs")

    assert result.returncode == 1
    assert "unknown scenario: cost: Typo" in result.stdout


def test_repeated_scenario_name_is_rejected(tmp_path):
    spec = SPEC + "\n#### Scenario: Two fields\n- **WHEN** x\n- **THEN** y\n"

    result = _run(tmp_path, LINKED + "def test_a(): pass\n", "--check-specs", spec=spec)

    assert result.returncode == 1
    assert "repeated scenario: cost: Two fields" in result.stdout


def test_change_in_progress_can_repeat_a_scenario_it_modifies(tmp_path):
    change = "## MODIFIED Requirements\n\n### Requirement: Fields cost\nIt SHALL.\n\n#### Scenario: Two fields\n- **THEN** x\n"

    result = _run(tmp_path, LINKED + "def test_a(): pass\n", "--check-specs", change=change)

    assert result.returncode == 0, result.stdout


def test_scenarios_of_a_change_in_progress_are_required(tmp_path):
    change = "## ADDED Requirements\n\n### Requirement: New\nIt SHALL.\n\n#### Scenario: Brand new\n- **THEN** x\n"

    result = _run(tmp_path, LINKED + "def test_a(): pass\n", "--check-specs", change=change)

    assert result.returncode == 1
    assert "no passing test: cost: Brand new" in result.stdout


def test_missing_specs_are_rejected(tmp_path):
    result = _run(tmp_path, "def test_a(): pass\n", "--check-specs", spec="# cost Specification\n")

    assert result.returncode == 1
    assert "no scenarios found" in result.stdout


def test_check_is_off_by_default_so_single_tests_can_run(tmp_path):
    assert _run(tmp_path, "def test_a(): pass\n").returncode == 0
