---
name: design-writer
description: Write output/<project>/docs/DESIGN.md from a confirmed discovery summary and confirmed tech stack, following templates/design-template.md. Use after stack-advisor has produced a confirmed result, alongside prd-writer, architecture-writer, rules-writer, security-writer, and best-practices-writer.
---

# Design Writer

Produces the look-and-feel system for the project: typography, color,
components, and UX requirements.

## Precondition

Requires a **confirmed** discovery summary and a **confirmed** tech stack
decision (see `discovery` and `stack-advisor`). If either is missing, run
that skill first instead of proceeding.

## What to do

1. Delegate to the `ux-designer` subagent via the Task tool, passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the target path `output/<slug>/docs/DESIGN.md`
   - `templates/design-template.md` as the structure to follow exactly
2. The agent produces design principles tied to the actual product/users
   (not generic boilerplate), typography, a color palette, only the core
   components the product actually needs, and UX requirements
   (responsiveness, accessibility baseline, required states per screen).
3. Show the user the resulting document and let them request changes
   before treating this stage as done.

## Notes

- This can run in parallel with `prd-writer`, `architecture-writer`,
  `rules-writer`, `security-writer`, and `best-practices-writer` — all six
  only need the confirmed
  discovery summary + stack, not each other's output.
- If discovery didn't surface brand guidelines or a reference product, the
  agent should choose a neutral placeholder system and flag it as an
  assumption, not invent one and present it as given.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
