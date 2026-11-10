---
name: repo-scaffolder
description: Generate the actual starter project directly in output/<project>/ (alongside docs/) — its own git repository, source folder layout, config manifests, README, .gitignore, basic CI, placeholder source files, plus the project's own Claude Code setup (CLAUDE.md, .claude/settings.json, .claude/agents, .claude/skills) — from a confirmed tech stack, confirmed ARCHITECTURE.md/RULES.md/BEST_PRACTICES.md, and discovery notes on team size/repo preference. Use only after the full doc set has been confirmed, and only if the user has opted into scaffolding (it's optional, not automatic).
---

# Repo Scaffolder

Produces the actual starter project, not just docs — in the same folder as
the docs, so the planning set is part of the project. It also ships the
project's own Claude Code configuration so work can continue from the docs.

## Precondition

Requires a **confirmed** tech stack, a **confirmed** `ARCHITECTURE.md`,
`RULES.md`, and `BEST_PRACTICES.md`, and confirmed discovery notes (team
size, repo-shape preference, kind of software). This normally runs after
every doc-writing stage has completed and the user has explicitly opted in
("generate the repo skeleton now too, or just the docs?" — see
`new-project`). Do not run this unprompted. Record `scaffold-opted-in` in
`output/<slug>/.genesis/state.json` first; a hook blocks the scaffold's writes
until it's there.

## What to do

1. Read the Claude config templates under `templates/project-claude/`
   (`CLAUDE.template.md`, `settings.template.json`, `agents/*.md`,
   `skills/*/SKILL.md`) so their content can be handed to the agent.
2. Delegate to the `scaffolder` subagent via the Task tool, passing:
   - the confirmed tech stack
   - the confirmed `ARCHITECTURE.md` (folder structure and architectural
     rules), `RULES.md` (especially its Git section), and
     `BEST_PRACTICES.md`
   - the confirmed PRD summary (for CLAUDE.md's product line)
   - discovery notes on kind of software, team size, and repo-shape
     preference
   - the target path `output/<slug>/` — **the project root itself, not a
     `scaffold/` subfolder**; `output/<slug>/docs/` already exists there and
     must not be touched
   - the Claude config templates from step 1
   - the absolute path of this toolkit's root `CLAUDE.md`, using forward
     slashes and a drive letter on Windows (e.g.
     `E:/path/to/toolkit/CLAUDE.md`), for the generated local setting
3. The agent uses the repo shape `ARCHITECTURE.md` decided and explains it in
   the generated README.
4. The agent generates config manifests appropriate to the stack
   (`package.json`, `pyproject.toml`, etc.), README, `.gitignore`, a basic
   CI workflow file, and structured-but-empty source folders with a couple
   of placeholder files — a skeleton, not an implementation. **The folder
   layout must match `ARCHITECTURE.md`'s Folder Structure section** — if the
   agent reports a reason to deviate, reconcile it with the user here rather
   than silently diverging from the doc.
5. The agent generates the project's Claude setup: a filled-in `CLAUDE.md`
   (including real test/lint/typecheck/build commands that
   `/validate-task` will run), a `.claude/settings.json` that allows those local
   check commands and asks before installs and pushes, `.claude/agents/`
   (`story-writer`, `code-reviewer`, `product-owner`, `qa-engineer`,
   `release-manager` — the project's development team), and `.claude/skills/`
   (`next-tasks`, `implement-task`, `guide-task`, `validate-task`, `ask-stakeholder`,
   `suggest-features`, `write-tests`, `plan-release`). It also runs `git init` in `output/<slug>/` and writes a
   gitignored `.claude/settings.local.json` that excludes this toolkit's
   `CLAUDE.md`, so the generated project's sessions don't load it, or this
   toolkit's skills and agents, when opened in place.
6. **Install and network-touching commands** (`npm install`, `pip install`,
   `git push`, etc.): the agent never runs these. It generates the manifests
   and lists the commands it recommends. Show the user exactly what would run,
   and run a command yourself only after they give an explicit go-ahead.
7. Verify before finishing: no `{{placeholder}}` remains anywhere under
   `output/<slug>/` outside `docs/`, `docs/` is unchanged, the generated
   layout matches `ARCHITECTURE.md`, `output/<slug>/.git/` exists,
   `.claude/settings.json` is valid JSON and not ignored by git, and
   `.claude/settings.local.json` and `.genesis/` are ignored by git.
8. After scaffolding, update `output/<slug>/docs/MEMORY.md` directly (this
   skill does this itself, not the `scaffolder` subagent, since `docs/` is
   outside the subagent's write scope): append "Project scaffolded (source
   skeleton + Claude setup)" to Completed and update Next Step to the first
   real implementation task — mentioning `/next-tasks` as the way to start.
   Also seed `output/<slug>/docs/BACKLOG.md` from
   `templates/backlog-template.md` (project name filled in, no entries) —
   the Product Owner and Release Manager skills build on it. Don't create
   `docs/releases/`; `/plan-release` makes it on first use. Record `scaffolded`
   in `.genesis/state.json`.
9. Ask the user whether to make the first commit now: the docs, skeleton, and
   Claude setup, in the new repo. Recommend yes, because `/validate-task` reviews
   what changed since a commit, and without one it has no diff to work from. Only
   commit if they say yes.

## Output

A tree view of what was created under `output/<slug>/` (docs plus
everything new), the seven project skills (slash commands) and five agents now available, and any manual
next steps (e.g. "run `npm install` when ready", then copy the project to
where you keep your projects, open Claude Code there, and run `/next-tasks`).
