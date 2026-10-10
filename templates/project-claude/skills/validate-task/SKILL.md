---
name: validate-task
description: Validate the work done for a task — acceptance criteria, tests/lint, and code review against docs/BEST_PRACTICES.md
argument-hint: "[TASK-ID]  (default: Current Task in docs/MEMORY.md)"
disable-model-invocation: true
allowed-tools: Read, Grep, Glob, Edit, Task, Bash(git status:*), Bash(git diff:*), Bash(git log:*)
---

Validate the implementation of a task. Arguments: `$ARGUMENTS`

## Steps

1. **Identify the task.** Use the given `TASK-ID`, else the Current Task in
   `docs/MEMORY.md`. Read its entry in `docs/TASKS.md` (including any
   `Story` / `Acceptance criteria` block from `/next-tasks`). If there is
   none, derive criteria from `docs/PRD.md` and the matching
   `docs/TEST_PLAN.md` section, and say you did.
2. **Find what changed.** `git status` and `git diff` (plus `git log` for
   committed work on the branch). If the change set isn't obvious, or
   includes files unrelated to the task, ask the user which files belong to
   it. No git history → ask for the file list.
3. **Run the automated checks** listed under *Commands* in `CLAUDE.md`:
   test, lint, typecheck, build — whichever apply. Run them as written.
   Never run an install or any command that touches the network; if
   dependencies are missing, report that and stop that step.
   *(The `allowed-tools` header only pre-approves read-only git; the
   project's test/lint commands will prompt for permission as usual.)*
4. **Check the acceptance criteria** one by one against the code and test
   results: met / not met / can't verify, with evidence (`path:line` or test
   name). Also walk the task's checklist in `docs/TEST_PLAN.md`.
5. **Code review.** Delegate to the `code-reviewer` subagent with the task ID,
   changed files, and criteria. It reviews against
   `docs/BEST_PRACTICES.md` (citing BP-IDs), `docs/ARCHITECTURE.md` rules,
   `docs/RULES.md`, and `docs/SECURITY.md`.
6. **Scope check.** Flag changes beyond the task or beyond the PRD MVP.

## Report

Give a verdict — **PASS**, **PASS WITH NOTES**, or **FAIL** — followed by:

- Automated checks: each command, result.
- Acceptance criteria: table of criterion → status → evidence.
- Review findings, most severe first, each with severity, `path:line`, the
  rule cited, and the fix.
- Scope notes and any docs gaps (e.g. a missing best practice).

Verdict rules: any `blocker` finding, failing check, or unmet criterion →
FAIL. Only `minor`/`nit` findings → PASS WITH NOTES. Otherwise PASS.

## After the report

Updates are automatic — don't ask first.

- **FAIL:** change nothing. List the fixes needed and stop.
- **PASS / PASS WITH NOTES:**
  1. In `docs/TASKS.md`, tick the task's *Test*, *Review*, and *Complete*
     boxes (and *Implement* if it isn't already ticked). Touch nothing else.
  2. In `docs/MEMORY.md`, move the task from Current Task to Completed, pull
     the next unfinished task from TASKS.md into Current Task, update Next
     Step, and add any PASS WITH NOTES findings (and docs gaps) under Known
     Issues, one line each.
  3. Tell the user exactly what you changed.
