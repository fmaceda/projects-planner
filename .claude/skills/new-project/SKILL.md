---
name: new-project
description: Entry point for Project Genesis — orchestrates discovery, stack-advisor, prd-writer, architecture-writer, design-writer, rules-writer, security-writer, best-practices-writer, consistency-check, task-planner, test-planner, and (optionally) repo-scaffolder to turn a rough software idea into a confirmed planning set and optional starter project (source skeleton plus Claude Code setup, generated alongside the docs). Use when the user runs /new-project, or says something like "I have an idea for a new project" / "help me plan out a new app."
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
   `STACK.md` and `DECISIONS.md` once the stack is confirmed. Do not proceed
   until the user has confirmed the stack (as recommended, as validated, or as
   adjusted).

3. **Core docs, first wave** — invoke `prd-writer` and `architecture-writer`
   together. Show the user both, and record `prd` and `architecture` once
   confirmed. They come first because every other doc depends on the final
   scope and structure.

4. **Core docs, second wave** — invoke `design-writer`, `rules-writer`,
   `security-writer`, and `best-practices-writer` together, each given the
   confirmed PRD and ARCHITECTURE. Show the user the results in one combined
   review (key decisions, then every assumption and open question), and record
   each doc once confirmed.

5. **Consistency check** — invoke `consistency-check` on the six core docs and
   settle what it finds with the user before moving on.

6. **Task planning** — invoke the `task-planner` skill with all six confirmed
   core docs. It writes `TASKS.md` (phased, sequential tasks covering MVP scope
   only) and seeds `MEMORY.md` as a fresh project start. Do not proceed until
   the user has confirmed the task breakdown.

7. **Test planning** — invoke the `test-planner` skill with the confirmed PRD,
   TASKS.md, DESIGN.md, and SECURITY.md. It writes `TEST_PLAN.md`. Do not
   proceed until the user has confirmed it.

8. **Final consistency check** — invoke `consistency-check` across the whole
   doc set, which now includes tasks and tests.

9. **Ask about scaffolding** — ask the user explicitly: *"Want me to
   generate the repo skeleton now too, or just the docs?"* Do not assume
   either answer. Record `scaffold-opted-in` or `scaffold-declined`.

10. **Scaffold (if yes)** — invoke `repo-scaffolder` with the confirmed
   stack, confirmed ARCHITECTURE.md/RULES.md/BEST_PRACTICES.md, and
   discovery notes. The project is generated directly into
   `output/<slug>/` next to `docs/` (no `scaffold/` subfolder), and its
   layout must match ARCHITECTURE.md's Folder Structure. It also includes
   the project's own Claude setup: `CLAUDE.md`, `.claude/settings.json`,
   `.claude/agents/` (a dev team — Product Owner, QA engineer, Release Manager,
   story writer, code reviewer), and `.claude/skills/` (`/next-tasks`,
   `/implement-task`, `/guide-task`, `/validate-task`, `/ask-stakeholder`, `/suggest-features`,
   `/write-tests`, `/plan-release`), plus a seeded `docs/BACKLOG.md`. The project gets its own
   git repository and a local setting that keeps this toolkit's `CLAUDE.md`
   out of its sessions. Show the user the resulting tree and any manual next
   steps (e.g. running an install) before finishing. The skill updates
   `MEMORY.md` after scaffolding completes.

## Rules

- Never skip a stage or run it before its precondition is met — each skill
  file states its own precondition; respect it.
- Never run the full pipeline silently — pause after each stage for the
  user to review/adjust.
- Within stage 3 and within stage 4, the skills may run concurrently; nothing
  else in this pipeline should be parallelized, since every other stage depends
  on the previous one's confirmed output.
- After the user confirms a stage, add its key to `confirmed` in
  `output/<slug>/.genesis/state.json` before starting the next stage (keys are
  listed in `resume-project`). A hook blocks writes whose prerequisites aren't
  recorded. If it blocks something, finish the missing stage; don't work around
  it.
- If a confirmed doc changes later, name the docs that depend on it, run
  `consistency-check`, and re-confirm what changes.
- If the session is interrupted, `/resume-project` continues from the recorded
  state.

## Wrap-up

When the pipeline finishes (with or without scaffolding), print a short
summary of what was created and where, e.g.:

```
Created in output/<slug>/:
  docs/DISCOVERY.md
  docs/STACK.md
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
  .claude/           (if scaffolded: agents/, skills/, settings.json, settings.local.json)
  .genesis/          (pipeline state, gitignored)
  <source skeleton>  (if scaffolded, per ARCHITECTURE.md)
```

If scaffolded, tell them to copy `output/<slug>/` (including its `.git/` and
`.claude/`) to wherever they keep their projects, open Claude Code there, accept
the workspace trust prompt so `settings.json` can pre-approve its checks, and
start with `/next-tasks`. Mention that opening it in place also works, because
the generated local setting excludes this toolkit's `CLAUDE.md`.

Remind the user this is a starting point that needs human review, not a
finished product — PRD assumptions, architecture/design choices, task
sequencing, and security notes should all be sanity-checked before they
start building on top of it. Also remind them `MEMORY.md` is meant to be
kept current as real work happens, not just at generation time — it's only
seeded here, not finished.
