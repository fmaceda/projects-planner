---
name: prd-writer
description: Write output/<project>/docs/PRD.md — product description, problem, target users, goal, core features, MVP, out of scope, success criteria — from a confirmed discovery summary and confirmed tech stack, following templates/prd-template.md. Use after both discovery and stack-advisor have produced confirmed results — never before, since the PRD depends on both.
---

# PRD Writer

Produces the Product Requirements Document for the project.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Use the slug from the confirmed discovery summary to determine
   `output/<slug>/`. Don't derive a new one.
2. Delegate to the `technical-writer` subagent via the Task tool, passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the target path `output/<slug>/docs/PRD.md`
   - `templates/prd-template.md` as the structure to follow exactly
3. The agent writes the PRD — product description, problem statement,
   target users, goal, core features, MVP, out of scope, success criteria,
   user stories, assumptions, risks, open questions — marking any
   assumption inline with `> **Assumption:** ...` rather than presenting a
   guess as fact. MVP and Out of Scope come directly from discovery's
   confirmed answers; if the stated MVP is too large to be a true minimum,
   the agent pushes back explicitly in the doc rather than rubber-stamping
   it.
4. Show the user the resulting PRD (or a summary of it) and let them request
   changes before treating this stage as done.

## Notes

- This can run in parallel with `architecture-writer`, `design-writer`,
  `rules-writer`, `security-writer`, and `best-practices-writer` — all six only need the confirmed
  discovery summary + stack, not each other's output.
- `task-planner` depends on this document's Core Features / MVP section
  being confirmed — don't let it stay unconfirmed going into that stage.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
