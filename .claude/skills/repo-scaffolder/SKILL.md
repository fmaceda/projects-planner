---
name: repo-scaffolder
description: Generate the actual starter repo skeleton at output/<project>/scaffold/ — folder layout, config manifests, README, .gitignore, basic CI, and placeholder source files — from a confirmed tech stack, confirmed ARCHITECTURE.md/RULES.md, and discovery notes on team size/repo preference. Use only after the full doc set has been confirmed, and only if the user has opted into scaffolding (it's optional, not automatic).
---

# Repo Scaffolder

Produces the actual starter repo skeleton, not just docs.

## Precondition

Requires a **confirmed** tech stack, a **confirmed** `ARCHITECTURE.md` and
`RULES.md`, and confirmed discovery notes (team size, repo-shape
preference, kind of software). This normally runs after every doc-writing
stage has completed and the user has explicitly opted in ("generate the
repo skeleton now too, or just the docs?" — see `new-project`). Do not run
this unprompted.

## What to do

1. Delegate to the `scaffolder` subagent via the Task tool, passing:
   - the confirmed tech stack
   - the confirmed `ARCHITECTURE.md` (folder structure and architectural
     rules) and `RULES.md` (especially its Git section)
   - discovery notes on kind of software, team size, and repo-shape
     preference
   - the target path `output/<slug>/scaffold/`
2. The agent decides monorepo vs. polyrepo vs. single-repo based on project
   type and team size (not a default), and explains that choice in the
   generated README before writing the rest of the structure. Don't force
   monorepo tooling (Turborepo, Nx, etc.) onto a small project.
3. The agent generates config manifests appropriate to the stack
   (`package.json`, `pyproject.toml`, etc.), README, `.gitignore`, a basic
   CI workflow file, and structured-but-empty source folders with a couple
   of placeholder files — a skeleton, not an implementation. **The folder
   layout must match `ARCHITECTURE.md`'s Folder Structure section** — if a
   reason to deviate turns up, reconcile it with the user rather than
   silently diverging from the doc.
4. **Before running any install or network-touching command** (`npm
   install`, `pip install`, `git push`, etc.), the agent must tell the user
   exactly what it's about to run and get explicit confirmation. Generating
   manifest files is fine without asking; running them is not.
5. After scaffolding, update `output/<slug>/docs/MEMORY.md` directly (this
   skill does this itself, not the `scaffolder` subagent, since it's
   outside the subagent's `scaffold/`-only write scope): append "Scaffold
   generated" to Completed and update Next Step to the first real
   implementation task.

## Output

A tree view of what was created under `output/<slug>/scaffold/`, plus any
manual next steps (e.g. "run `npm install` when ready").
