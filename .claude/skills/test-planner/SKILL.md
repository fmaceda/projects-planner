---
name: test-planner
description: Write output/<project>/docs/TEST_PLAN.md from the confirmed PRD, TASKS.md, DESIGN.md, and SECURITY.md, following templates/test-plan-template.md. Use after task-planner has produced a confirmed TASKS.md.
---

# Test Planner

Produces a per-feature testing checklist defining what "working" actually
means for this project.

## Precondition

Requires **confirmed** `PRD.md`, `TASKS.md`, `DESIGN.md`, and `SECURITY.md`. If
any is missing, run that skill first instead of proceeding.

## What to do

1. Delegate to the `qa-planner` subagent via the Task tool, passing:
   - the confirmed PRD (Core Features / MVP section)
   - the confirmed TASKS.md
   - the paths of the confirmed `DESIGN.md` and `SECURITY.md`, for the output
     states, limits, and checklist items they define
   - the target path `output/<slug>/docs/TEST_PLAN.md`
   - `templates/test-plan-template.md` as the structure to follow exactly
2. The agent writes one section per feature actually covered by TASKS.md
   (not Out of Scope features), each with a one-line definition of done and
   a concrete checklist: happy path, at least one edge case, error
   handling, permissions (if applicable), and input validation (if
   applicable) — plus a Cross-Cutting Checks section for checks that apply
   broadly (for a UI: responsive layout, keyboard navigation; for a CLI: exit
   codes, stdout vs stderr; in all cases, error states matching DESIGN.md).
3. Show the user the resulting test plan and let them request changes
   before treating this stage as done.

## Notes

- This is the last doc-writing stage. Once it's confirmed, `new-project` runs
  the final consistency check, then asks whether to generate the repo skeleton.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
