---
name: new-project
description: Entry point for Project Genesis — orchestrates discovery, stack-advisor, prd-writer, feature-planner, and (optionally) repo-scaffolder in sequence to turn a rough software idea into a confirmed PRD, feature list, tech stack, and optional starter repo skeleton. Use when the user runs /new-project, or says something like "I have an idea for a new project" / "help me plan out a new app."
---

# New Project (orchestrator)

This is the entry point for Project Genesis. It runs the full pipeline,
stage by stage, showing the user each stage's output and letting them
request changes before moving on. It never runs the whole pipeline silently
and dumps everything at the end.

## Pipeline

1. **Discovery** — invoke the `discovery` skill. Do not proceed until it
   returns a confirmed summary (see the hard gate in the root `CLAUDE.md`).

2. **Stack decision** — invoke the `stack-advisor` skill with the confirmed
   discovery summary. Do not proceed until the user has confirmed the stack
   (as recommended, or as adjusted).

3. **Docs, in parallel** — invoke `prd-writer` and `feature-planner`
   together (both only need the confirmed discovery summary + confirmed
   stack, not each other's output). Show the user both results. Let them
   request changes to either before moving on.

4. **Ask about scaffolding** — ask the user explicitly: *"Want me to
   generate the repo skeleton now too, or just the docs?"* Do not assume
   either answer.

5. **Scaffold (if yes)** — invoke `repo-scaffolder` with the confirmed stack
   and discovery notes. Show the user the resulting tree and any manual
   next steps (e.g. running an install) before finishing.

## Rules

- Never skip a stage or run it before its precondition is met — each skill
  file states its own precondition; respect it.
- Never run the full pipeline silently — pause after each stage for the
  user to review/adjust.
- Stage 3's two skills may run concurrently; nothing else in this pipeline
  should be parallelized, since every other stage depends on the previous
  one's confirmed output.

## Wrap-up

When the pipeline finishes (with or without scaffolding), print a short
summary of what was created and where, e.g.:

```
Created in output/<slug>/:
  docs/PRD.md
  docs/FEATURES.md
  docs/TECH_STACK.md
  scaffold/          (if generated)
```

Remind the user this is a starting point that needs human review, not a
finished product — PRD assumptions, feature scope, and stack choices should
all be sanity-checked before they start building on top of it.
