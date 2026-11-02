---
name: resume-project
description: Pick up an unfinished Project Genesis run in a new session — finds projects under output/, reads each one's recorded state, and continues from the next unconfirmed stage. Use when the user runs /resume-project, or asks to continue, resume, or finish planning a project started earlier.
---

# Resume Project

Continues a `/new-project` run from what's on disk, because the conversation
that started it may be gone.

## What to do

1. Find `output/*/.genesis/state.json`. If there are none, say so and offer
   `/new-project`. If the user named a project, use that one; if several exist
   and they didn't, list them with their next stage and ask which.
2. Read the state file, `docs/DISCOVERY.md`, and `docs/STACK.md` if present.
   Those two files are the confirmed discovery summary and tech stack. Don't
   ask the user to repeat anything in them.
3. Compare `confirmed` with the stages below, and check that each confirmed
   stage's document exists. A document that exists but isn't confirmed still
   needs the user's review, so show it before moving on rather than rewriting
   it. If a confirmed document is missing, tell the user and treat the stage as
   unconfirmed.
4. Tell the user in a few lines what's confirmed, what's written but
   unconfirmed, and what's next. Then continue from that stage, following
   `new-project` for the rest of the pipeline.

## Stages, in order

| State key | Document | Stage |
|---|---|---|
| `discovery` | `docs/DISCOVERY.md` | Discovery |
| `stack` | `docs/STACK.md`, `docs/DECISIONS.md` | Stack decision |
| `prd`, `architecture` | `docs/PRD.md`, `docs/ARCHITECTURE.md` | Core docs, first wave |
| `design`, `rules`, `security`, `best-practices` | `docs/DESIGN.md`, `docs/RULES.md`, `docs/SECURITY.md`, `docs/BEST_PRACTICES.md` | Core docs, second wave |
| `docs-consistent` | none | Consistency check |
| `tasks` | `docs/TASKS.md`, `docs/MEMORY.md` | Task planning |
| `test-plan` | `docs/TEST_PLAN.md` | Test planning |
| `final-consistent` | none | Final consistency check |
| `scaffold-opted-in` or `scaffold-declined` | none | Scaffolding question |
| `scaffolded` | `CLAUDE.md`, `.claude/` | Scaffold |

## Rule

Only add a stage to `confirmed` after the user has confirmed it in this
conversation or it was already recorded. Never mark a stage confirmed because
its file exists.
