---
name: stack-advisor
description: Recommend or validate a tech stack (core stack plus nice-to-haves like testing/linting/CI) from a confirmed discovery summary, with current-version verification, and log the decision to DECISIONS.md. Use after discovery is confirmed and before prd-writer, architecture-writer, design-writer, rules-writer, security-writer, best-practices-writer, task-planner, test-planner, or repo-scaffolder run, since those stages need a confirmed stack as input.
---

# Stack Advisor

Turns a confirmed discovery summary into a confirmed tech stack decision.

## Precondition

Requires a **confirmed** discovery summary (see the `discovery` skill and
the hard gate in the root `CLAUDE.md`), in the conversation or in
`output/<slug>/docs/DISCOVERY.md`. If neither exists, run `discovery` first
instead of proceeding.

## What to do

The subagent can't talk to the user, so this takes two separate invocations,
with the confirmation handled here in the main conversation between them.

1. Delegate to the `solutions-architect` subagent via the Task tool in its
   **Propose** phase, passing the full confirmed discovery summary.
2. The agent has two modes, and it decides which applies based on whether
   discovery captured a stack preference:
   - **No preference stated** → recommend from scratch, starting from
     `templates/stack-presets.yaml` for the project's "kind of software" but
     verifying current versions against package registries and release data,
     and that the tools work together, rather than trusting the preset file,
     search results, or training data.
   - **User already named a stack** → validate it (flag genuine concerns
     only, don't relitigate the choice) and fill in the gaps (testing, CI,
     linting, etc.) the user didn't specify.
3. The agent returns a proposal following
   `templates/tech-stack-template.md`, including at least one alternative
   for the primary pick with a stated reason it lost. It writes nothing in
   this phase.
4. Show the user the proposal and ask them to confirm or adjust it. If they
   ask for changes that need new research, invoke the Propose phase again with
   their feedback. Apply small adjustments yourself and confirm the result.
5. Once confirmed, add `stack` to `confirmed` in
   `output/<slug>/.genesis/state.json`, then invoke `solutions-architect` again
   in its **Record** phase, passing the confirmed stack, the alternatives and
   reasons from the proposal, any adjustments the user made, and the slug from
   the discovery summary. It writes `output/<slug>/docs/STACK.md` following
   `templates/tech-stack-template.md`, and `output/<slug>/docs/DECISIONS.md`
   following `templates/decisions-template.md` — the stack decision's permanent
   record, including the alternatives considered and trade-offs accepted.
6. Do not proceed to `prd-writer`, `architecture-writer`, `design-writer`,
   `rules-writer`, `security-writer`, `best-practices-writer`, `task-planner`,
   `test-planner`, or `repo-scaffolder` until the user has confirmed the stack
   (as-is or with adjustments).

## Output

The confirmed stack decision, handed forward to whichever skill invoked
`stack-advisor`, plus written `STACK.md` and `DECISIONS.md` files in
`output/<slug>/docs/`.
