---
name: task-planner
description: Write output/<project>/docs/TASKS.md and seed output/<project>/docs/MEMORY.md from a confirmed PRD and confirmed Architecture, following templates/tasks-template.md and templates/memory-template.md. Use after prd-writer and architecture-writer have both produced confirmed results.
---

# Task Planner

Breaks the confirmed scope into phased, ordered tasks and seeds the
project's living status file.

## Precondition

Requires a **confirmed** `PRD.md` and a **confirmed** `ARCHITECTURE.md`
(see `prd-writer` and `architecture-writer`). `design-writer`,
`rules-writer`, and `security-writer` do not need to be confirmed first —
they run in parallel with this stage's inputs but aren't inputs to it.

## What to do

1. Delegate to the `task-planner` subagent via the Task tool, passing:
   - the confirmed PRD (specifically its Core Features / MVP section)
   - the confirmed Architecture (specifically its layers/folder structure)
   - the target paths `output/<slug>/docs/TASKS.md` and
     `output/<slug>/docs/MEMORY.md`
   - `templates/tasks-template.md` and `templates/memory-template.md` as
     the structures to follow exactly
2. The agent names phases after this project's actual build order (not a
   generic template phase list), and breaks MVP scope into sequential
   tasks (`TASK-001`, `TASK-002`, ...), each with a four-stage checklist:
   Implement, Test, Review, Complete. Only MVP-scoped work gets tasks —
   Out of Scope items don't.
3. The agent seeds `MEMORY.md` as a fresh start (Current Status: "Planning
   complete — no code written yet," Current Task: `TASK-001`, Next Step:
   "Begin TASK-001") — not as if work has already begun.
4. Show the user the phase/task breakdown and let them request changes
   before treating this stage as done.

## Notes

- `test-planner` depends on this document being confirmed — don't move on
  until the user has signed off on the task breakdown.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
