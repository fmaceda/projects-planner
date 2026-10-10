---
name: rules-writer
description: Write output/<project>/docs/RULES.md from a confirmed discovery summary and confirmed tech stack, following templates/rules-template.md. Use after stack-advisor has produced a confirmed result, alongside prd-writer, architecture-writer, design-writer, security-writer, and best-practices-writer.
---

# Rules Writer

Produces the project's rule book: General, Before Coding, UI, Security
(dev-practice level), Testing, and Git.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Delegate to the `standards-keeper` subagent via the Task tool in its
   **Rules** mode, passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the target path `output/<slug>/docs/RULES.md`
   - `templates/rules-template.md` as the structure to follow exactly
2. The agent writes short, enforceable rules tied to this project's actual
   stack and team size — not a generic policy dump. The Security section
   here is dev-practice level (secrets hygiene, dependency patching, never
   disabling auth/validation for convenience) and should reference
   `SECURITY.md` rather than duplicate it; same for the Testing section
   referencing `TEST_PLAN.md`.
3. Show the user the resulting document and let them request changes
   before treating this stage as done.

## Notes

- This can run in parallel with `prd-writer`, `architecture-writer`,
  `design-writer`, `security-writer`, and `best-practices-writer` — all six
  only need the confirmed discovery summary + stack, not each other's output.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
