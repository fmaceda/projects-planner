---
name: idea-generator
description: Generate 2-3 concrete app-idea pitches tailored to a tech stack the user already has in mind, for the case where they want to start from "I know my stack, give me an idea" rather than from a project pitch. Use when the user names a tech stack up front and asks for an idea/concept to build with it, or opens /new-project by stating a stack with no concept yet. Runs before discovery; hands the user's picked concept forward as a seed pitch into discovery, with the stack already decided.
---

# Idea Generator

This skill is the alternate entry point into Project Genesis: **stack
first, idea second**, instead of the default idea-first flow. It exists so
`/new-project` can serve someone who says "I want to build something with
`<stack>` — give me an idea" just as well as someone who arrives with a
concept already in mind.

## When this fires

Only when the user's starting point is a tech stack with no (or a very
vague) application concept yet. If they already have a pitch/idea — even a
rough one — skip this skill entirely and go straight to `discovery`; don't
force an idea-generation detour on someone who doesn't need it.

## What to do

The subagent can't talk to the user, so you handle every question and choice
here in the main conversation.

1. If the user gave a stack with no domain, interest, or problem area, ask one
   quick question about it, or offer to range across a few different domains.
   Don't silently pick a domain for them.
2. Delegate to the `idea-generator` subagent via the Task tool, passing the
   stack the user stated and the domain/interest hint (or "range across
   domains").
3. Show the user the 2-3 concepts it returns. Let them pick one, mix elements
   from two, or request another batch — don't force a pick from the first
   batch shown. For a mix or a new batch, invoke the subagent again, passing
   the earlier concepts and what the user wants changed.
4. Make clear that the chosen idea and its target users are a **starting
   point** that discovery will still confirm and refine. Once the user settles
   on a concept, this skill's job is done.

## Handoff to discovery

Hand the chosen concept forward into `discovery` as a **seed**, not a
finished summary:

- Seed pitch = the chosen one-line pitch
- Seed target users = the chosen concept's target users
- Seed "kind of software" = the chosen concept's kind of software
- Preferred stack = already decided (exactly as the user stated it —
  unvalidated)

`discovery` still runs its full interview and still requires explicit user
confirmation of the final summary — this skill only removes the "what
should I even build" step, not the discovery gate itself. Make sure
whoever runs `discovery` next knows the stack is already fixed, so
`stack-advisor` later runs in **validate** mode (fill gaps, flag genuine
concerns) rather than recommend-from-scratch mode.

## Guardrail

This skill does not write files and does not touch `output/`. Its only
output is the chosen concept, handed back in the response, for `discovery`
to build on.
