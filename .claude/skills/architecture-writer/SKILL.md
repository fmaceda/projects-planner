---
name: architecture-writer
description: Write output/<project>/docs/ARCHITECTURE.md from a confirmed discovery summary and confirmed tech stack, following templates/architecture-template.md. Use after stack-advisor has produced a confirmed result, alongside prd-writer, design-writer, rules-writer, security-writer, and best-practices-writer.
---

# Architecture Writer

Produces the architecture document: how the application actually works.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Delegate to the `technical-writer` subagent via the Task tool (same
   agent as `prd-writer` — this is the same "turn confirmed inputs into a
   structured document" reasoning, just a different template), passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the target path `output/<slug>/docs/ARCHITECTURE.md`
   - `templates/architecture-template.md` as the structure to follow
     exactly
2. The agent restates the confirmed stack per layer (frontend, styling,
   backend, database, authentication, deployment), describes how the
   components communicate, lays out the real folder structure this project
   will use (not a generic layout), includes a short worked example of
   adding a new feature, and states hard architectural rules (e.g. "UI
   components must not contain database logic").
3. Show the user the resulting document and let them request changes
   before treating this stage as done.

## Notes

- This can run in parallel with `prd-writer`, `design-writer`,
  `rules-writer`, `security-writer`, and `best-practices-writer` — all six
  only need the confirmed
  discovery summary + stack, not each other's output.
- `task-planner` and `repo-scaffolder` both depend on this document being
  confirmed (task phases follow its layers; the scaffold's folder layout
  must match its Folder Structure section) — don't let it stay unconfirmed
  going into those stages.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
