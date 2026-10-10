---
name: security-writer
description: Write output/<project>/docs/SECURITY.md from a confirmed discovery summary and confirmed tech stack, following templates/security-template.md. Use after stack-advisor has produced a confirmed result, alongside prd-writer, architecture-writer, design-writer, rules-writer, and best-practices-writer.
---

# Security Writer

Produces the project's production security considerations: authentication,
authorization, secrets, database, input/request validation, and file
uploads.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Delegate to the `standards-keeper` subagent via the Task tool in its
   **Security** mode, passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the target path `output/<slug>/docs/SECURITY.md`
   - `templates/security-template.md` as the structure to follow exactly
2. The agent ties guidance to the confirmed stack specifically (the actual
   auth method, database, hosting) rather than giving abstract advice, and
   leads with the real guidance (citing OWASP ASVS / NIST as applicable)
   rather than a caveat about internal standards. If the product has no
   planned file uploads, the doc should say so explicitly instead of
   leaving the section blank.
3. Show the user the resulting document and let them request changes
   before treating this stage as done.

## Notes

- This can run in parallel with `prd-writer`, `architecture-writer`,
  `design-writer`, `rules-writer`, and `best-practices-writer` — all six only
  need the confirmed
  discovery summary + stack, not each other's output.
- This is a security-adjacent document. The agent is expected to label
  guidance as industry best practice where it hasn't been checked against
  an internal standard — see `standards-keeper.md` for the exact framing.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
