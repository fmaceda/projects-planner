---
name: new-project
description: Entry point for Project Genesis — orchestrates discovery, stack-advisor, prd-writer, architecture-writer, design-writer, rules-writer, security-writer, best-practices-writer, task-planner, test-planner, and (optionally) repo-scaffolder to turn a rough software idea into a confirmed, ten-document planning set and optional starter project (source skeleton plus Claude Code setup, generated alongside the docs). Use when the user runs /new-project, or says something like "I have an idea for a new project" / "help me plan out a new app."
---

# New Project (orchestrator)

This is the entry point for Project Genesis. It runs the full pipeline,
stage by stage, showing the user each stage's output and letting them
request changes before moving on. It never runs the whole pipeline silently
and dumps everything at the end.

## Pipeline

0. **Idea generation (only if starting from a stack, not an idea)** — if the
   user opens with a tech stack and no real concept yet (e.g. "I want to
   build something with Next.js and Postgres, give me an idea"), invoke the
   `idea-generator` skill first. Skip this stage entirely if the user
   already has a pitch, even a rough one. Once they've picked a concept,
   carry it — plus the fact that the stack is already decided — into
   discovery as a seed.

1. **Discovery** — invoke the `discovery` skill. If stage 0 ran, pass along
   the seed pitch and the already-decided stack so discovery doesn't re-ask
   for either. Discovery must capture, at minimum, the project name and slug,
   problem statement, target users, main outcome, pitch, kind of software, MVP
   scope, and out of scope — not just the pitch and logistics. Do not proceed
   until it returns a confirmed summary (see the hard gate in the root
   `CLAUDE.md`). Every later stage uses that slug for `output/<slug>/` and
   never derives its own.

2. **Stack decision** — invoke the `stack-advisor` skill with the confirmed
   discovery summary. If stage 0 ran, the stack is already decided, so
   `stack-advisor` runs in its validate mode (fill gaps, flag genuine
   concerns) rather than recommending from scratch. The skill also writes
   `DECISIONS.md` once the stack is confirmed. Do not proceed until the
   user has confirmed the stack (as recommended, as validated, or as
   adjusted).

3. **Core docs, in parallel** — invoke `prd-writer`, `architecture-writer`,
   `design-writer`, `rules-writer`, `security-writer`, and
   `best-practices-writer` together (all six only need the confirmed
   discovery summary + confirmed stack, not each other's output). Show the
   user each result. Let them request changes to any before moving on. Do
   not proceed until **all six** are confirmed — `task-planner` needs PRD +
   ARCHITECTURE, and `repo-scaffolder` later needs ARCHITECTURE + RULES +
   BEST_PRACTICES, so none of the six can be left dangling.

4. **Task planning** — invoke the `task-planner` skill with the confirmed
   PRD and confirmed ARCHITECTURE. It writes `TASKS.md` (phased, sequential
   tasks covering MVP scope only) and seeds `MEMORY.md` as a fresh project
   start. Do not proceed until the user has confirmed the task breakdown.

5. **Test planning** — invoke the `test-planner` skill with the confirmed
   PRD and confirmed TASKS.md. It writes `TEST_PLAN.md`. Do not proceed
   until the user has confirmed it.

6. **Ask about scaffolding** — ask the user explicitly: *"Want me to
   generate the repo skeleton now too, or just the docs?"* Do not assume
   either answer.

7. **Scaffold (if yes)** — invoke `repo-scaffolder` with the confirmed
   stack, confirmed ARCHITECTURE.md/RULES.md/BEST_PRACTICES.md, and
   discovery notes. The project is generated directly into
   `output/<slug>/` next to `docs/` (no `scaffold/` subfolder), and its
   layout must match ARCHITECTURE.md's Folder Structure. It also includes
   the project's own Claude setup: `CLAUDE.md`, `.claude/agents/` (a dev
   team — Product Owner, QA engineer, Release Manager, story writer, code
   reviewer), and `.claude/skills/` (`/next-tasks`, `/validate-task`,
   `/ask-stakeholder`, `/suggest-features`, `/write-tests`,
   `/plan-release`), plus a seeded `docs/BACKLOG.md`. The project gets its own
   git repository and a local setting that keeps this toolkit's `CLAUDE.md`
   out of its sessions. Show the user the resulting tree and any manual next
   steps (e.g. running an install) before finishing. The skill updates
   `MEMORY.md` after scaffolding completes.

## Rules

- Never skip a stage or run it before its precondition is met — each skill
  file states its own precondition; respect it.
- Never run the full pipeline silently — pause after each stage for the
  user to review/adjust.
- Stage 3's six skills may run concurrently; nothing else in this pipeline
  should be parallelized, since every other stage depends on the previous
  one's confirmed output.

## Wrap-up

When the pipeline finishes (with or without scaffolding), print a short
summary of what was created and where, e.g.:

```
Created in output/<slug>/:
  docs/PRD.md
  docs/ARCHITECTURE.md
  docs/DESIGN.md
  docs/RULES.md
  docs/TASKS.md
  docs/TEST_PLAN.md
  docs/BEST_PRACTICES.md
  docs/SECURITY.md
  docs/DECISIONS.md
  docs/MEMORY.md
  docs/BACKLOG.md    (if scaffolded — seeded, grows via /suggest-features)
  CLAUDE.md          (if scaffolded)
  .claude/           (if scaffolded: agents/, skills/, settings.local.json)
  <source skeleton>  (if scaffolded, per ARCHITECTURE.md)
```

If scaffolded, tell them to copy `output/<slug>/` (including its `.git/` and
`.claude/`) to wherever they keep their projects, open Claude Code there, and
start with `/next-tasks`. Mention that opening it in place also works, because
the generated local setting excludes this toolkit's `CLAUDE.md`.

Remind the user this is a starting point that needs human review, not a
finished product — PRD assumptions, architecture/design choices, task
sequencing, and security notes should all be sanity-checked before they
start building on top of it. Also remind them `MEMORY.md` is meant to be
kept current as real work happens, not just at generation time — it's only
seeded here, not finished.
