---
name: prd-writer
description: Write output/<project>/docs/PRD.md from a confirmed discovery summary and confirmed tech stack, following templates/prd-template.md. Use after both discovery and stack-advisor have produced confirmed results — never before, since the PRD depends on both.
---

# PRD Writer

Produces the Product Requirements Document for the project.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Slugify the project name (from the discovery pitch/name) to determine
   `output/<slug>/`.
2. Delegate to the `technical-writer` subagent via the Task tool, passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the target path `output/<slug>/docs/PRD.md`
   - `templates/prd-template.md` as the structure to follow exactly
3. The agent writes the PRD, marking any assumption inline with
   `> **Assumption:** ...` rather than presenting a guess as fact.
4. Show the user the resulting PRD (or a summary of it) and let them request
   changes before treating this stage as done.

## Notes

- This can run in parallel with `feature-planner` — both only need the
  confirmed discovery summary + stack, not each other's output.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
