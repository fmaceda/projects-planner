---
name: rules-writer
description: Write output/<project>/docs/RULES.md from the confirmed discovery summary, tech stack, PRD, and architecture, following templates/rules-template.md. Use after prd-writer and architecture-writer have confirmed results, alongside design-writer, security-writer, and best-practices-writer.
---

# Rules Writer

Produces the project's rule book: General, Before Coding, UI, Security
(dev-practice level), Testing, and Git.

## Precondition

Requires a **confirmed** discovery summary, tech stack decision, `PRD.md`, and
`ARCHITECTURE.md`. If any is missing, run that skill first instead of
proceeding.

## What to do

1. Delegate to the `standards-keeper` subagent via the Task tool in its
   **Rules** mode, passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the paths of the confirmed `PRD.md` and `ARCHITECTURE.md`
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

- This runs in the second wave, in parallel with `design-writer`,
  `security-writer`, and `best-practices-writer`.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
