---
name: stack-advisor
description: Recommend or validate a tech stack (core stack plus nice-to-haves like testing/linting/CI) from a confirmed discovery summary, with current-version verification, and log the decision to DECISIONS.md. Use after discovery is confirmed and before prd-writer, architecture-writer, design-writer, rules-writer, security-writer, task-planner, test-planner, or repo-scaffolder run, since those stages need a confirmed stack as input.
---

# Stack Advisor

Turns a confirmed discovery summary into a confirmed tech stack decision.

## Precondition

Requires a **confirmed** discovery summary (see the `discovery` skill and
the hard gate in the root `CLAUDE.md`). If one isn't present in the
conversation, run `discovery` first instead of proceeding.

## What to do

1. Delegate to the `solutions-architect` subagent via the Task tool, passing
   the full confirmed discovery summary.
2. The agent has two modes, and it decides which applies based on whether
   discovery captured a stack preference:
   - **No preference stated** → recommend from scratch, starting from
     `templates/stack-presets.yaml` for the project's "kind of software" but
     verifying current versions via WebSearch rather than trusting the
     preset file or training data.
   - **User already named a stack** → validate it (flag genuine concerns
     only, don't relitigate the choice) and fill in the gaps (testing, CI,
     linting, etc.) the user didn't specify.
3. The agent must produce output following
   `templates/tech-stack-template.md`, including at least one alternative
   for the primary pick with a stated reason it lost, and present it to the
   user for confirmation.
4. Once confirmed, the agent writes `output/<slug>/docs/DECISIONS.md`
   following `templates/decisions-template.md` — this is the stack
   decision's permanent record, including the alternatives considered and
   trade-offs accepted.
5. Do not proceed to `prd-writer`, `architecture-writer`, `design-writer`,
   `rules-writer`, `security-writer`, `task-planner`, `test-planner`, or
   `repo-scaffolder` until the user has confirmed the stack (as-is or with
   adjustments).

## Output

The confirmed stack decision, in the `tech-stack-template.md` shape, handed
forward to whichever skill invoked `stack-advisor`, plus a written
`DECISIONS.md` in `output/<slug>/docs/`.
