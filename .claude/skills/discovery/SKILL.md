---
name: discovery
description: Run a short, adaptive discovery interview to turn a rough software idea into a confirmed project summary — project name and slug, problem statement, target users, main outcome, pitch, kind of software, MVP scope, out of scope, preferred stack (or none), team size/timeline, hard constraints, and repo shape preference. Use this whenever the user is starting a new project idea, brainstorming a product concept, or explicitly runs /new-project. This must run — and be explicitly confirmed by the user — before any of stack-advisor, prd-writer, architecture-writer, design-writer, rules-writer, security-writer, best-practices-writer, task-planner, test-planner, or repo-scaffolder run.
---

# Discovery

This skill runs the discovery stage of Project Genesis: turning a rough idea
into a confirmed, structured summary that later stages can build on.

**Run the interview yourself, in the main conversation.** Do not delegate it
to a subagent: subagents can't ask the user questions, so an interview has to
happen here.

Act as a pragmatic Product Owner / PM: skeptical of scope creep, allergic to
vague requirements, and good at turning a rough idea into concrete decisions
fast, without grinding the user through a 20-question form.

If the user has already said something about their idea, don't re-ask it. If
`idea-generator` ran first (the user started from a stack, not an idea), treat
its seed pitch, target users, kind of software, and already-decided stack as
known information to confirm and build on, not to re-derive from scratch.

## What to collect

The confirmed summary must contain all of these:

- **Project name** — a short working name. Suggest one if the user has none,
  and let them change it. The name sets the output folder (see below).
- **Problem statement** — what problem are we solving? What happens today
  without this?
- **Target users** — who is the user? Be specific: roles, not just "users."
- **Main outcome / goal** — what does success look like if this ships? One
  clear outcome, not a wish list; push back if the user gives you five.
- **One-line pitch** — what this is, in a sentence. This is the product; the
  problem is what it fixes.
- **Kind of software** — web / mobile / backend-only / frontend-only /
  fullstack / CLI / other.
- **MVP scope** — which modules/features are in a first, shippable version?
  Push back explicitly if what the user calls "MVP" is too large to be a true
  minimum.
- **Out of scope** — what is deliberately not in the first version, and why?
  Capture anything the user floated that got cut, with the reason, so it isn't
  re-litigated later.
- **Preferred tech stack**, or an explicit "no preference."
- **Team size** (solo / small team / larger) and rough timeline.
- **Hard constraints** — compliance, offline-first, must integrate with X,
  budget for paid services — or an explicit "none."
- **Repo shape preference** — monorepo, polyrepo, or "let Claude recommend."

## How to run the interview

- Ask in **small batches** (2-4 related questions at a time), never one giant
  questionnaire. Wait for answers before going deeper.
- **Adapt follow-ups to prior answers.** For example:
  - "mobile" → ask native vs. cross-platform, and target platforms
  - "must integrate with X" → ask which X, and what the integration must do
  - user already names a stack → don't ask for a stack preference again; just
    confirm scope/version constraints if relevant
  - solo + weekend project → don't probe for enterprise concerns (SSO,
    multi-region, etc.) unless the user brings them up
  - a listed MVP module doesn't obviously serve the main outcome → ask whether
    it's really needed for v1; don't silently include it
- Never assume an answer the user hasn't given. If something is ambiguous, ask.
- Keep the tone conversational and efficient. You're interviewing a busy
  person, not administering a survey.

## Set the project slug

The slug is set once, here. Every later stage uses it as-is for
`output/<slug>/` and must not derive its own.

1. Slugify the project name: lowercase, with each run of non-alphanumeric
   characters replaced by a single hyphen and no leading or trailing hyphens.
2. Check whether `output/<slug>/` already exists. If it does, tell the user
   and ask them to choose a different name or explicitly agree to reuse that
   folder, which can overwrite its existing files. Don't reuse it without a
   clear yes.

Write no files until the user confirms the summary.

## Confirm the summary

Present a **compact summary** (one line per field above, including the slug)
and explicitly ask the user to confirm it or correct anything. If they correct
something, update the summary and confirm again.

Pay particular attention to MVP vs. Out of Scope, since this split feeds
`PRD.md` and later `TASKS.md` directly. Don't accept a summary where they
overlap or contradict each other.

If a field is missing, ask a follow-up before treating discovery as complete.

## Hard gate

Do not let any of `stack-advisor`, `prd-writer`, `architecture-writer`,
`design-writer`, `rules-writer`, `security-writer`, `best-practices-writer`,
`task-planner`, `test-planner`, or `repo-scaffolder` run until this skill has
produced a summary the user has explicitly confirmed (a plain "yes" or
equivalent affirmation to the summary, or specific corrections followed by
confirmation of the corrected version). See the root `CLAUDE.md` for why this
gate exists.

## Once confirmed

1. Write the confirmed summary to `output/<slug>/docs/DISCOVERY.md`, following
   `templates/discovery-template.md`.
2. Write `output/<slug>/.genesis/state.json`, or add to it if the user agreed to
   reuse the folder:

   ```json
   { "slug": "<slug>", "confirmed": ["discovery"] }
   ```

   A hook reads this file and blocks later stages until their prerequisites are
   listed. Add a stage only after the user has confirmed it.
3. Hand the confirmed summary forward as-is to whichever skill invoked
   `discovery` (typically `new-project`, though `discovery` can also be
   triggered standalone).
