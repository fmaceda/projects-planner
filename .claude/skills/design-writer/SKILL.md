---
name: design-writer
description: Write output/<project>/docs/DESIGN.md from the confirmed discovery summary, tech stack, PRD, and architecture, following templates/design-template.md. Use after prd-writer and architecture-writer have confirmed results, alongside rules-writer, security-writer, and best-practices-writer.
---

# Design Writer

Produces the look-and-feel system for the project: typography, color,
components, and UX requirements.

## Precondition

Requires a **confirmed** discovery summary, tech stack decision, `PRD.md`, and
`ARCHITECTURE.md`. If any is missing, run that skill first instead of
proceeding.

## What to do

1. Delegate to the `ux-designer` subagent via the Task tool, passing:
   - the confirmed discovery summary
   - the confirmed tech stack decision
   - the paths of the confirmed `PRD.md` and `ARCHITECTURE.md`
   - the target path `output/<slug>/docs/DESIGN.md`
   - `templates/design-template.md` as the structure to follow exactly
2. The agent produces design principles tied to the actual product/users
   (not generic boilerplate), typography, a color palette, only the core
   components the product actually needs, and UX requirements
   (responsiveness, accessibility baseline, required states per screen).
3. Show the user the resulting document and let them request changes
   before treating this stage as done.

## Notes

- This runs in the second wave, in parallel with `rules-writer`,
  `security-writer`, and `best-practices-writer`.
- For software with no graphical UI, such as a CLI or backend, adapt the
  template to what the product really has, and mark what doesn't apply as "not
  applicable" instead of inventing a visual system.
- If discovery didn't surface brand guidelines or a reference product, the
  agent should choose a neutral placeholder system and flag it as an
  assumption, not invent one and present it as given.
- File writes are scoped to `output/<slug>/docs/` — nothing outside it.
