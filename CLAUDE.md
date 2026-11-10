# Project Genesis

Project Genesis is a self-contained Claude Code toolkit that turns a rough
software idea into a confirmed set of planning docs and, optionally, a scaffolded
starter project with its own Claude Code setup. This repo *is* the tool; it is
not itself an application. See `README.md` for the output layout and how to use it.

## Workflow

Entry point: `/new-project`. `/resume-project` continues an interrupted run from
what's on disk.

```
/new-project
   ▼
idea-generator ────────► only if the user started from a stack, not an idea:
   │                      2-3 stack-fit concepts, user picks one
   ▼
discovery ─────────────► confirmed summary, saved to DISCOVERY.md (user confirms)
   ▼
stack-advisor ─────────► confirmed stack, saved to STACK.md, + DECISIONS.md
   ▼                      (validates a stated stack, else recommends one)
prd-writer + architecture-writer ──► first wave, in parallel; user confirms
   ▼
design-writer + rules-writer +  ───► second wave, in parallel, written from the
security-writer + best-practices-    confirmed PRD and ARCHITECTURE
writer
   ▼
consistency-check ─────► conflicts across the six docs; user decides
   ▼
task-planner ──────────► TASKS.md + seeded MEMORY.md, from all six docs
   ▼
test-planner ──────────► TEST_PLAN.md
   ▼
consistency-check ─────► across the whole doc set
   ▼
"generate the repo skeleton too, or just the docs?"
   ▼ (if yes)
repo-scaffolder ───────► output/<project>/, alongside docs/ (no scaffold/
                          subfolder); offers a first commit
```

Each stage shows its output and lets the user request changes before moving on.
Nothing runs silently end-to-end.

Confirmed stages are recorded in `output/<project>/.genesis/state.json`, so
confirmation survives compaction and new sessions. A hook
(`.claude/hooks/guard-pipeline.js`, which needs Node) enforces stage order, each
agent's file scope, and the scaffolder's command limits.

Subagents can't ask the user questions, so all interviews and confirmations
happen in the main conversation, inside the skill. A subagent returns its work
to the skill, and the skill talks to the user.

## Hard gate: discovery must complete and be confirmed first

No document-writing skill and no `repo-scaffolder` run may start before the
`discovery` skill has produced a summary **and the user has explicitly confirmed
it**. If you are about to invoke `stack-advisor` or any doc-writing or scaffolding
skill and there is no confirmed summary in the conversation or in
`output/<project>/docs/DISCOVERY.md`, stop and run discovery first.

Discovery must capture the project name and slug, the problem, the user, the main
outcome, the MVP, and what is out of scope — not just the pitch and logistics. The
slug is set once, in discovery, after checking `output/<slug>/` doesn't already
exist; later stages never derive their own.

Starting from a stack doesn't shortcut this. `idea-generator` only removes the
"what should I build" step; `discovery` still runs in full, and `stack-advisor`
then runs in validate mode.

## Document dependency order

- `prd-writer` and `architecture-writer` need confirmed discovery + stack.
- `design-writer`, `rules-writer`, `security-writer`, and
  `best-practices-writer` also need confirmed `PRD.md` **and** `ARCHITECTURE.md`.
- `task-planner` needs all six core docs confirmed, so requirements in the design
  and security docs get tasks too.
- `test-planner` needs confirmed `TASKS.md`, and reads `DESIGN.md` and
  `SECURITY.md` for what they define.
- `repo-scaffolder` needs confirmed `ARCHITECTURE.md`, `RULES.md`, **and**
  `BEST_PRACTICES.md`. The generated layout must match ARCHITECTURE.md's Folder
  Structure, and the generated `/validate-task` reads BEST_PRACTICES.md.
- If a confirmed doc changes, name the docs that depend on it, run
  `consistency-check`, and re-confirm what changes.

## Generated projects

Output goes to `output/<slug>/`, which is gitignored here; projects are meant to
be copied out once reviewed, not committed in this repo. `MEMORY.md` is the file
meant to keep changing after generation; it's only seeded here.

The project's Claude setup is built from `templates/project-claude/`. Its everyday
loop is `/next-tasks`, `/implement-task` (or `/guide-task`, where the user writes
the code and Claude coaches), `/validate-task`. `PRD.md` stays the MVP baseline; `/suggest-features` and `/plan-release` handle what comes after.
Read-only agents there have no Bash; their skills pass in any git output they need.

Each scaffolded project gets its own `git init` and a gitignored
`.claude/settings.local.json` with `claudeMdExcludes`, because Claude Code otherwise
loads ancestor `CLAUDE.md` files, and this repo's skills and agents when there's no
nearer repo root, in sessions opened inside `output/<project>/`.

Permission rules must cover both `Bash(...)` and `PowerShell(...)`: on Windows the
only shell tool can be PowerShell, and `Bash` rules don't apply to it.

## Skills and agents

Each agent's file defines its job and limits.

| Skill | Delegates to | Fires when |
|---|---|---|
| `idea-generator` | `idea-generator` agent | Start of `/new-project`, only if the user opens with a stack and no concept |
| `discovery` | none — main conversation | Start of `/new-project`, or any "I have an idea for..." conversation |
| `stack-advisor` | `solutions-architect` agent, twice: propose, then record | After discovery is confirmed |
| `prd-writer`, `architecture-writer` | `technical-writer` agent | First wave, after stack is confirmed |
| `design-writer` | `ux-designer` agent | Second wave |
| `rules-writer`, `security-writer`, `best-practices-writer` | `standards-keeper` agent | Second wave |
| `consistency-check` | `doc-reviewer` agent | After the six core docs, after the test plan, and when a confirmed doc changes |
| `task-planner` | `task-planner` agent | After the core docs and their consistency check |
| `test-planner` | `qa-planner` agent | After TASKS.md is confirmed |
| `repo-scaffolder` | `scaffolder` agent | After the full doc set is confirmed, only if the user opts in |
| `new-project` | orchestrates all of the above | `/new-project` |
| `resume-project` | none — main conversation, then follows `new-project` | `/resume-project`, or a request to continue an earlier run |

## Guardrails

- Every skill and agent that writes files writes **only inside `output/`**, and
  each agent is scoped further (e.g. `solutions-architect` may only write `STACK.md`
  and `DECISIONS.md`; `scaffolder` may write anywhere in `output/<project>/` except
  `docs/`). The guard hook enforces this for subagents. Add a new agent to the
  hook's tables, and stop if it blocks you; don't work around it.
- Never run `npm install` (or any package-manager install or network command)
  without telling the user first and getting a go-ahead. Generate the manifests and
  let the user trigger the install.
- Every generated doc marks assumptions explicitly (`> **Assumption:** ...`) so the
  user can spot and correct them quickly.
- Discovery is short and adaptive: small batches of questions, follow-ups driven by
  prior answers, never a fixed questionnaire dumped at once.
- Stack presets (`templates/stack-presets.yaml`) are a starting point only. Verify
  versions against package registries or official release data, not search results
  or changelogs, and check that the tools work together.
- Security-adjacent sections (in `SECURITY.md` and `RULES.md`'s Security section)
  lead with the actual guidance, citing recognized industry practice (OWASP ASVS,
  NIST 800-63/SSDF), and keep any note about it not being checked against an internal
  standard short and trailing, never the headline.
