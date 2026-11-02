<!--
  Memory template for Project Genesis. A living status file meant to be
  updated THROUGHOUT the build (not just at generation time) so anyone —
  including a future Claude Code session — can pick the project back up
  without re-reading every doc. Project Genesis seeds this file; the user
  (or their coding assistant) keeps it current as work happens.
-->

# Memory — {{Project Name}}

## How to use this file

Update this file whenever a task's status changes or a new issue surfaces
— not just at milestones. Keep entries short; this is a status snapshot,
not a changelog (git history is the changelog). When a task in TASKS.md
moves to Complete, move it from "Current Task" to "Completed" here and
pull the next task into "Current Task."

## Current Status

<!-- One line: planning-complete / in-progress / blocked / shipped. -->

Planning complete — no code written yet.

## Completed

<!-- Tasks fully through Implement -> Test -> Review -> Complete. -->

- (none yet)

## Current Task

<!-- The single task in progress right now, referencing its TASKS.md ID. -->

TASK-001 — {{title, from TASKS.md}}

## Known Issues

<!-- Anything broken, deferred, or worked around, with enough detail to
     resume fixing it later. One line each, starting with a severity and
     naming the task if there is one, e.g.
     "[blocker] TASK-007: unknown ID exits 0, should exit 1 (internal/cli/delete.go)".
     Severities: [blocker], [major], [minor], [nit]. Open questions: [question]. -->

- (none yet)

## Next Step

<!-- The concrete next action — should always be unambiguous enough that
     picking this file up cold tells you what to do next. -->

Begin TASK-001.
