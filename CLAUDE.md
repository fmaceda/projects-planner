# Project Genesis

Project Genesis is a self-contained Claude Code toolkit that turns a rough
software idea into a confirmed PRD, a scoped feature list, a validated tech
stack recommendation, and — optionally — a scaffolded starter repo. This repo
*is* the tool; it is not itself an application.

## Workflow

Entry point: `/new-project`.

```
/new-project
   │
   ▼
discovery ─────────────► confirmed discovery summary (user must confirm)
   │
   ▼
stack-advisor ─────────► confirmed tech stack (validates user's stack if given,
   │                      else recommends one; user confirms/edits)
   │
   ├──────────────┬─────────────────────────┐
   ▼              ▼                         │
prd-writer   feature-planner                │  (run in parallel — both only
   │              │                         │   need discovery + stack)
   └──────┬───────┘                         │
          ▼                                 │
   "generate the repo skeleton too, or just the docs?" ◄────┘
          │
          ▼ (if yes)
   repo-scaffolder ────► output/<project>/scaffold/
```

Each stage shows its output to the user and lets them request changes before
the pipeline moves on. Nothing runs silently end-to-end.

## Hard gate: discovery must complete and be confirmed first

No document-writing skill (`prd-writer`, `feature-planner`) and no
`repo-scaffolder` run may start before the `discovery` skill has produced a
summary **and the user has explicitly confirmed it**. This is not a
suggestion — if you are about to invoke `stack-advisor`, `prd-writer`,
`feature-planner`, or `repo-scaffolder` and there is no confirmed discovery
summary in the conversation, stop and run discovery first.

## Where output goes

Every run creates:

```
output/<slugified-project-name>/
├── docs/
│   ├── PRD.md
│   ├── FEATURES.md
│   └── TECH_STACK.md
└── scaffold/            # only if the user opts into scaffolding
```

`output/` is gitignored in this repo — generated projects are meant to be
copied out (or `git init`'d themselves) once reviewed, not committed here.

## Skills and agents glossary

| Skill | Delegates to | Fires when |
|---|---|---|
| `discovery` | `product-owner` agent | Start of `/new-project`, or any "I have an idea for..." conversation |
| `stack-advisor` | `solutions-architect` agent | After discovery is confirmed |
| `prd-writer` | `technical-writer` agent | After stack is confirmed |
| `feature-planner` | `technical-writer` agent | After stack is confirmed, alongside `prd-writer` |
| `repo-scaffolder` | `scaffolder` agent | After docs are confirmed, only if user opts in |
| `new-project` | orchestrates all of the above | `/new-project` |

Subagents are intentionally narrow:

- **product-owner** — runs the discovery interview. No file access; hands
  back structured notes to the orchestrator.
- **solutions-architect** — recommends/validates the tech stack, always with
  at least one alternative and a stated reason. Uses WebSearch to check
  current major versions instead of trusting memory or the presets file.
- **technical-writer** — writes PRD.md and FEATURES.md from confirmed
  discovery + stack, following the templates in `templates/`. Flags any
  section it had to fill with an assumption.
- **scaffolder** — generates the actual folder/file skeleton and config
  files for the confirmed stack. Never runs installs or network-touching
  commands without asking first.

## Guardrails

- Every skill/agent that writes files writes **only inside `output/`**.
- Never run `npm install` (or any package-manager install / network command)
  without telling the user first and getting a go-ahead — generate the
  manifest files (package.json, requirements.txt, etc.) and let the user (or
  an explicit follow-up) trigger the install.
- Every generated PRD/FEATURES doc marks assumptions explicitly (e.g. `> **Assumption:** ...`)
  so the user can spot and correct them quickly.
- Discovery is short and adaptive — small batches of questions, follow-ups
  driven by prior answers, never a fixed-length questionnaire dumped at once.
- Stack recommendations and presets (`templates/stack-presets.yaml`) are a
  starting point only; `solutions-architect` verifies current versions
  before finalizing since both training data and the presets file go stale.
