---
name: consistency-check
description: Check a project's planning docs against each other for conflicts, MVP features with no coverage, scope creep, and leftover placeholders, and bring the findings to the user. Use after the core docs are written and again after the test plan, or whenever a confirmed doc changes. Read-only until the user decides.
---

# Consistency Check

Docs written by different agents drift apart. This finds where, before tasks
and code are built on the disagreement.

## Precondition

Requires `output/<slug>/docs/DISCOVERY.md` and at least the docs it's checking.

## What to do

1. Delegate to the `doc-reviewer` subagent via the Task tool, passing the slug
   and which stage this follows (core docs, final, or a doc change, naming the
   doc that changed).
2. Show the user each conflict with the agent's recommended resolution. Don't
   resolve conflicts silently; a conflict is a decision.
3. Once the user decides, apply the changes to the affected docs here in the
   main conversation, or by re-invoking the doc's writing agent for a large
   change. When a user's answer replaces an assumption, remove its
   `> **Assumption:**` marker.
4. If the changes were more than small corrections, run the check again.
5. Record the stage in `output/<slug>/.genesis/state.json`: `docs-consistent`
   after the core docs check, `final-consistent` after the final check.

If the agent finds nothing, say so plainly and record the stage.
