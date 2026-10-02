---
name: discovery
description: Run a short, adaptive discovery interview to turn a rough software idea into a confirmed project summary — problem statement, target users, main outcome, pitch, kind of software, MVP scope, out of scope, preferred stack (or none), team size/timeline, hard constraints, and repo shape preference. Use this whenever the user is starting a new project idea, brainstorming a product concept, or explicitly runs /new-project. This must run — and be explicitly confirmed by the user — before any of stack-advisor, prd-writer, architecture-writer, design-writer, rules-writer, security-writer, task-planner, test-planner, or repo-scaffolder run.
---

# Discovery

This skill runs the discovery stage of Project Genesis: turning a rough idea
into a confirmed, structured summary that later stages can build on.

## What to do

1. Delegate the interview to the `product-owner` subagent via the Task tool.
   Pass along whatever the user has already said about their idea so the
   agent doesn't re-ask what's already known. If `idea-generator` ran first
   (the user started from a stack, not an idea), pass its seed pitch, kind
   of software, and already-decided stack the same way — as known
   information to confirm and build on, not to re-derive from scratch.
2. The `product-owner` agent will ask adaptive, small-batch questions and
   must end with a compact summary that the user explicitly confirms. Do not
   short-circuit this — if the agent comes back without an explicit user
   confirmation, send it back to get one.
3. Once confirmed, this skill's job is done. Hand the confirmed summary
   forward as-is to whichever skill invoked `discovery` (typically
   `new-project`, but `discovery` can also be triggered standalone).

## Hard gate

Do not let any of `stack-advisor`, `prd-writer`, `architecture-writer`,
`design-writer`, `rules-writer`, `security-writer`, `task-planner`,
`test-planner`, or `repo-scaffolder` run until this skill has produced a
summary the user has explicitly confirmed (a plain "yes" or equivalent
affirmation to the summary, or specific corrections followed by
confirmation of the corrected version). See the root `CLAUDE.md` for why
this gate exists.

## Minimum fields the confirmed summary must contain

- **Problem statement** — what problem are we solving?
- **Target users** — who is the user?
- **Main outcome / goal** — what does success look like?
- One-line pitch
- Kind of software (web / mobile / backend-only / frontend-only / fullstack
  / CLI / other)
- **MVP scope** — what modules/features are in the first version?
- **Out of scope** — what is explicitly not part of the first version, and
  why?
- Preferred tech stack, or explicit "no preference"
- Team size / solo, and rough timeline
- Hard constraints (compliance, offline-first, must integrate with X,
  budget for paid services) — or explicit "none"
- Repo shape preference (monorepo / polyrepo / let Claude recommend)

If the `product-owner` agent's summary is missing one of these, ask a
follow-up before treating discovery as complete.
