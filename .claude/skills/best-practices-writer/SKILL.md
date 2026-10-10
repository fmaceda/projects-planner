---
name: best-practices-writer
description: Write output/<project>/docs/BEST_PRACTICES.md — stack- and project-specific coding best practices with checkable IDs — from a confirmed discovery summary and confirmed tech stack, following templates/best-practices-template.md. Use after stack-advisor has produced a confirmed result, alongside prd-writer, architecture-writer, design-writer, rules-writer, and security-writer. The generated project's /validate-task command uses this file for code review.
---

# Best Practices Writer

Produces the project's best-practices guide: how to write idiomatic,
maintainable code with this stack, for this kind of product.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Delegate to the `standards-keeper` subagent via the Task tool in its
   **Best Practices** mode, passing:
   - the confirmed discovery summary (especially kind of software and
     anything that shapes the code: multi-tenancy, money, real-time,
     offline, public API, etc.)
   - the confirmed tech stack decision, with verified versions
   - the target path `output/<slug>/docs/BEST_PRACTICES.md`
   - `templates/best-practices-template.md` as the structure to follow
     exactly
2. The agent writes practices tied to the **verified versions** of this
   stack (checking current idioms via WebSearch rather than trusting stale
   training data) and to the product's nature — not a generic clean-code
   list. Each practice gets an ID (`BP-001`…) and a level (MUST / SHOULD) so
   the generated project's `/validate-task` command can cite it. The Review
   Checklist section must be concrete enough to check against a diff.
3. It references `RULES.md`, `ARCHITECTURE.md`, and `SECURITY.md` instead of
   duplicating them, and leads security-relevant practices with the actual
   guidance (OWASP ASVS / NIST SSDF).
4. Show the user the resulting document and let them request changes
   before treating this stage as done. Make clear that the MUSTs become
   review failures later, so they should be ones the team will really hold.

## Notes

- This can run in parallel with `prd-writer`, `architecture-writer`,
  `design-writer`, `rules-writer`, and `security-writer` — all six only need
  the confirmed discovery summary + stack, not each other's output.
- `repo-scaffolder` depends on this document being confirmed: the code
  reviewer agent and `/validate-task` command it generates read it.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
