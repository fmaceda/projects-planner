---
name: feature-planner
description: Write output/<project>/docs/FEATURES.md from a confirmed discovery summary and confirmed tech stack, splitting features into MVP/Core vs Future/Nice-to-have with a rationale per feature, following templates/features-template.md. Use after both discovery and stack-advisor have produced confirmed results.
---

# Feature Planner

Produces the MVP/future feature split for the project.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Delegate to the `technical-writer` subagent via the Task tool (the same
   agent used by `prd-writer` — the reasoning here isn't different enough
   from PRD-writing to warrant a separate persona; both are "turn confirmed
   inputs into a structured document following a template," and splitting
   them would just duplicate the writer's voice and assumption-flagging
   discipline across two agents). Pass:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the target path `output/<slug>/docs/FEATURES.md`
   - `templates/features-template.md` as the structure to follow exactly
2. The agent produces two sections:
   - **MVP / Core** — the minimum for an end-to-end usable, testable
     product. If the user's stated idea of "MVP" is actually too large, the
     agent must push back explicitly (in the doc and to the user) rather
     than rubber-stamp a bloated MVP.
   - **Future / Nice-to-have** — grouped by theme, not a flat list.
   Every feature gets a one-line rationale for its bucket.
3. Show the user the resulting feature list and let them request changes
   before treating this stage as done.

## Notes

- This can run in parallel with `prd-writer` — both only need the confirmed
  discovery summary + stack.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
