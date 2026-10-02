---
name: test-planner
description: Write output/<project>/docs/TEST_PLAN.md from a confirmed PRD and confirmed TASKS.md, following templates/test-plan-template.md. Use after task-planner has produced a confirmed TASKS.md.
---

# Test Planner

Produces a per-feature testing checklist defining what "working" actually
means for this project.

## Precondition

Requires a **confirmed** `PRD.md` and a **confirmed** `TASKS.md` (see
`prd-writer` and `task-planner`). If either is missing, run that skill
first instead of proceeding.

## What to do

1. Delegate to the `qa-planner` subagent via the Task tool, passing:
   - the confirmed PRD (Core Features / MVP section)
   - the confirmed TASKS.md
   - the target path `output/<slug>/docs/TEST_PLAN.md`
   - `templates/test-plan-template.md` as the structure to follow exactly
2. The agent writes one section per feature actually covered by TASKS.md
   (not Out of Scope features), each with a one-line definition of done and
   a concrete checklist: happy path, at least one edge case, error
   handling, permissions (if applicable), and input validation (if
   applicable) — plus a Cross-Cutting Checks section for checks that apply
   broadly (responsive layout, keyboard navigation, error states matching
   DESIGN.md).
3. Show the user the resulting test plan and let them request changes
   before treating this stage as done.

## Notes

- This is the last doc-writing stage before the optional scaffolding
  question — once this is confirmed, `new-project` asks the user whether
  to generate the repo skeleton.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
