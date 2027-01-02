"""Links tests to OpenSpec scenarios.

Mark a test with ``@pytest.mark.spec("<spec>: <scenario>")``. With ``--check-specs``
(used in CI), the run fails unless every scenario has a unique name and a linked test that passed.
"""

import re

import pytest

SCENARIO = re.compile(r"^#### Scenario: (.+?)\s*$", re.MULTILINE)


def pytest_addoption(parser):
    parser.addoption("--check-specs", action="store_true", help="fail if a spec scenario has no passing test")


def pytest_configure(config):
    config.addinivalue_line("markers", "spec(scenario): links the test to '<spec>: <scenario>' in openspec/")
    if config.getoption("--check-specs"):
        config.pluginmanager.register(SpecCheck(config.rootpath / "openspec"))


class SpecCheck:
    def __init__(self, root):
        # Specs in force, plus those of changes in progress (not archived ones).
        files = [*root.glob("specs/**/spec.md"), *root.glob("changes/*/specs/**/spec.md")]
        self.scenarios = set()
        self.repeated = set()
        for path in files:
            if "archive" in path.relative_to(root).parts[:2]:
                continue
            names = [f"{path.parent.name}: {name}" for name in SCENARIO.findall(path.read_text(encoding="utf-8"))]
            # Only within a file: a change in progress repeats the scenarios it modifies.
            self.repeated |= {name for name in names if names.count(name) > 1}
            self.scenarios |= set(names)
        self.linked = set()
        self.proven = set()

    @pytest.hookimpl(wrapper=True)
    def pytest_runtest_makereport(self, item, call):
        report = yield
        names = {name for marker in item.iter_markers("spec") for name in marker.args}
        self.linked |= names
        if report.when == "call" and report.outcome == "passed" and not hasattr(report, "wasxfail"):
            self.proven |= names
        return report

    def problems(self):
        if not self.scenarios:
            return ["no scenarios found"]
        return [
            *(f"no passing test: {name}" for name in sorted(self.scenarios - self.proven)),
            *(f"unknown scenario: {name}" for name in sorted(self.linked - self.scenarios)),
            *(f"repeated scenario: {name}" for name in sorted(self.repeated)),
        ]

    def pytest_sessionfinish(self, session, exitstatus):
        if exitstatus == pytest.ExitCode.OK and self.problems():
            session.exitstatus = pytest.ExitCode.TESTS_FAILED

    def pytest_terminal_summary(self, terminalreporter):
        problems = self.problems()
        terminalreporter.section("spec check")
        for problem in problems:
            terminalreporter.write_line(problem, red=True)
        terminalreporter.write_line(f"{len(self.scenarios)} scenarios, {len(problems)} problems")
