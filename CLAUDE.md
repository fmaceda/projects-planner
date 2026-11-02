# Project Genesis

Project Genesis is a self-contained Claude Code toolkit that turns a rough
software idea into a confirmed, ten-document planning set — covering what
you're building, why, how it's architected, how it should look, the rules
of engagement, stack-specific best practices, the task breakdown, the test
plan, security considerations, and a running decisions/status log — and,
optionally, a scaffolded starter project (with its own Claude Code setup)
generated right alongside the docs. This repo *is* the tool; it is not
itself an application.

## Workflow

Entry point: `/new-project`. Works from either direction: a rough idea
(default), or a tech stack the user already wants to build with (stack
first — see `idea-generator` below).

```
/new-project
   │
   ▼
idea-generator ────────► (only if the user started from a stack, not an
   │                      idea) 2-3 stack-fit concepts, user picks one
   ▼
discovery ─────────────► confirmed discovery summary — problem, user,
   │                      outcome, MVP, out of scope, stack pref, etc.
   │                      (user must confirm)
   ▼
stack-advisor ─────────► confirmed tech stack (validates user's stack if
   │                      given, else recommends one; user confirms/edits)
   │                      + writes DECISIONS.md
   │
   ├────────────┬────────────┬────────────┬─────────────┬───────────────┐
   ▼            ▼            ▼            ▼             ▼               │
prd-writer  architecture-  design-    rules-       security-    best-practices-
   │          writer       writer     writer        writer         writer
   │            │            │            │             │               │
   └─────┬──────┴─────┬──────┴─────┬──────┴─────────────┴───────────────┘
         │            │            │      (all six run in parallel — all
         ▼            ▼            ▼       only need confirmed discovery +
   task-planner ◄──────┘                   stack)
   (needs confirmed PRD + ARCHITECTURE)
         │
         ▼
   test-planner (needs confirmed TASKS.md)
         │
         ▼
   "generate the repo skeleton too, or just the docs?"
         │
         ▼ (if yes)
   repo-scaffolder ────► output/<project>/   (alongside docs/ — no
                          scaffold/ subfolder) source skeleton matching
                          ARCHITECTURE.md + CLAUDE.md + .claude/agents +
                          .claude/skills; updates MEMORY.md on completion
```

Each stage shows its output to the user and lets them request changes
before the pipeline moves on. Nothing runs silently end-to-end.

## Starting from a stack instead of an idea

Some users know how they want to build something before they know what to
build. If the user opens `/new-project` by stating a tech stack with no
real concept yet, run `idea-generator` first: it proposes 2-3 concrete
concepts tailored to that stack's actual strengths, the user picks one (or
mixes/asks for another batch), and the pick becomes the seed pitch fed into
`discovery`. This does not replace or shortcut discovery — it only removes
the "what should I even build" step. `discovery` still runs its full
interview and confirmation, and `stack-advisor` still runs afterward, just
in validate mode since the stack is already decided.

## Hard gate: discovery must complete and be confirmed first

No document-writing skill (`prd-writer`, `architecture-writer`,
`design-writer`, `rules-writer`, `security-writer`,
`best-practices-writer`, `task-planner`, `test-planner`) and no `repo-scaffolder` run may start before the
`discovery` skill has produced a summary **and the user has explicitly
confirmed it**. This is not a suggestion — if you are about to invoke
`stack-advisor` or any doc-writing/scaffolding skill and there is no
confirmed discovery summary in the conversation, stop and run discovery
first.

Discovery must specifically capture: the project name and slug, the problem
being solved, who the user is, the main outcome/goal, the MVP (which
modules/features are included), and what is explicitly out of scope for the
first version — not just the pitch and logistics. The slug is set once, in
discovery, after checking `output/<slug>/` doesn't already exist; later stages
never derive their own.

## Document dependency order

Beyond the hard gate above, later docs depend on earlier confirmed ones:

- `task-planner` (TASKS.md + seeds MEMORY.md) requires confirmed `PRD.md`
  **and** confirmed `ARCHITECTURE.md`.
- `test-planner` (TEST_PLAN.md) requires confirmed `TASKS.md`.
- `repo-scaffolder` requires confirmed `ARCHITECTURE.md`, `RULES.md`, **and**
  `BEST_PRACTICES.md` — the generated folder layout must match
  ARCHITECTURE.md's Folder Structure section, and the generated
  `/validate-task` review reads BEST_PRACTICES.md.
- `prd-writer`, `architecture-writer`, `design-writer`, `rules-writer`,
  `security-writer`, and `best-practices-writer` have no dependency on each
  other — only on confirmed discovery + confirmed stack — so they run in
  parallel.

## Where output goes

Every run creates:

```
output/<slugified-project-name>/
├── docs/
│   ├── PRD.md            # WHAT + WHY
│   ├── ARCHITECTURE.md   # HOW the app works
│   ├── DESIGN.md         # how it should look and feel
│   ├── RULES.md          # dev process rule book
│   ├── BEST_PRACTICES.md # stack/project-specific coding practices (BP-IDs)
│   ├── TASKS.md          # phased, sequential task breakdown
│   ├── TEST_PLAN.md      # what "working" means, per feature
│   ├── SECURITY.md       # production security considerations
│   ├── DECISIONS.md      # architecture decision log
│   └── MEMORY.md         # living project status (seeded, not finished)
│   # (+ BACKLOG.md, seeded at scaffold time; releases/ created by /plan-release)
│
│   # only if the user opts into scaffolding — generated directly into
│   # output/<project>/, next to docs/ (there is no scaffold/ subfolder):
├── CLAUDE.md             # project instructions for Claude Code
├── .claude/
│   ├── agents/           # dev team: story-writer, code-reviewer, product-owner,
│   │                     #   qa-engineer, release-manager
│   └── skills/           # /next-tasks, /validate-task, /ask-stakeholder,
│                         #   /suggest-features, /write-tests, /plan-release
├── README.md, .gitignore, manifests, CI
└── <source folders>      # layout matches ARCHITECTURE.md
```

The generated project's Claude setup is built from `templates/project-claude/`.
`/validate-task` reads the test/lint commands from the generated `CLAUDE.md`
and reviews code against `docs/BEST_PRACTICES.md`; `/ask-stakeholder` answers
only from `docs/` and flags anything the docs don't cover.

The generated project ships a small **development team** as subagents, each
with a skill: **Product Owner** (`/suggest-features` — proposes new
features/improvements, the user decides, accepted ones are recorded in
`docs/BACKLOG.md`), **QA engineer** (`/write-tests` — unit, integration, e2e;
writes only test files), and **Release Manager** (`/plan-release` — scopes a
release with requirements and tasks into `docs/releases/`, or checks readiness
to cut; never tags or publishes). `PRD.md` stays the MVP baseline.

`output/` is gitignored in this repo — generated projects are meant to be
copied out once reviewed, not committed here. Each scaffolded project gets its
own `git init` and a gitignored `.claude/settings.local.json` with
`claudeMdExcludes`, because Claude Code otherwise loads ancestor `CLAUDE.md`
files, and this repo's skills and agents when there's no nearer repo root, in
sessions opened inside `output/<project>/`.

`MEMORY.md` is the one file that's meant to keep changing after generation
— it's seeded with a fresh-start state and is meant to be kept current as
real build work happens, not treated as finished output.

## Skills and agents glossary

| Skill | Delegates to | Fires when |
|---|---|---|
| `idea-generator` | `idea-generator` agent | Start of `/new-project`, only if the user opens with a stack and no concept yet |
| `discovery` | none — runs in the main conversation | Start of `/new-project`, or any "I have an idea for..." conversation |
| `stack-advisor` | `solutions-architect` agent | After discovery is confirmed |
| `prd-writer` | `technical-writer` agent | After stack is confirmed, alongside the other five doc-writers |
| `architecture-writer` | `technical-writer` agent | After stack is confirmed, alongside the other five doc-writers |
| `design-writer` | `ux-designer` agent | After stack is confirmed, alongside the other five doc-writers |
| `rules-writer` | `standards-keeper` agent | After stack is confirmed, alongside the other five doc-writers |
| `security-writer` | `standards-keeper` agent | After stack is confirmed, alongside the other five doc-writers |
| `best-practices-writer` | `standards-keeper` agent | After stack is confirmed, alongside the other five doc-writers |
| `task-planner` | `task-planner` agent | After PRD and ARCHITECTURE are both confirmed |
| `test-planner` | `qa-planner` agent | After TASKS.md is confirmed |
| `repo-scaffolder` | `scaffolder` agent | After the full doc set is confirmed, only if user opts in |
| `new-project` | orchestrates all of the above | `/new-project` |

Subagents can't ask the user questions, so all interviews and confirmations
happen in the main conversation, inside the skill. A subagent returns its work
to the skill, and the skill talks to the user.

Subagents are intentionally narrow:

- **idea-generator** — proposes stack-fit app concepts when the user starts
  from a stack instead of an idea. No file access; returns concepts to its
  skill, which handles the user's pick, and never validates or adjusts the
  stack itself.
- **solutions-architect** — recommends/validates the tech stack, always
  with at least one alternative and a stated reason. Invoked twice: to return
  a proposal, then to write `DECISIONS.md` once its skill has the user's
  confirmation. Uses WebSearch to check current major versions instead of
  trusting memory or the presets file.
- **technical-writer** — writes `PRD.md` and `ARCHITECTURE.md` from
  confirmed discovery + stack, following the templates in `templates/`.
  Flags any section it had to fill with an assumption.
- **ux-designer** — writes `DESIGN.md`: typography, color, core
  components, UX requirements, tied to the actual product and users rather
  than generic boilerplate.
- **standards-keeper** — writes `RULES.md` (dev process rules),
  `SECURITY.md` (production security considerations), and
  `BEST_PRACTICES.md` (stack/project-specific coding practices with
  checkable BP-IDs, verified against current versions), tied to the
  confirmed stack. Leads with industry best practice (OWASP/NIST) on
  security-adjacent sections rather than leading with a caveat.
- **task-planner** — writes `TASKS.md` (phased, sequential tasks covering
  MVP scope, each tracked through Implement/Test/Review/Complete) and
  seeds `MEMORY.md` with a fresh-start status.
- **qa-planner** — writes `TEST_PLAN.md`: a per-feature checklist defining
  what "working" means, scoped to what's actually in TASKS.md.
- **scaffolder** — generates the actual folder/file skeleton, config
  files, and the project's own Claude setup (`CLAUDE.md`, agents,
  skills) directly into `output/<project>/`, matching
  `ARCHITECTURE.md`'s folder structure exactly and never touching
  `docs/`. Runs `git init`, but never installs or network-touching commands:
  it lists those for its skill to confirm with the user.

## Guardrails

- Every skill/agent that writes files writes **only inside `output/`**,
  and each agent's own file is scoped further (e.g. `solutions-architect`
  may only write `DECISIONS.md`; `scaffolder` may write anywhere in
  `output/<project>/` except `docs/`).
- Never run `npm install` (or any package-manager install / network
  command) without telling the user first and getting a go-ahead —
  generate the manifest files (package.json, requirements.txt, etc.) and
  let the user (or an explicit follow-up) trigger the install.
- Every generated doc marks assumptions explicitly (e.g.
  `> **Assumption:** ...`) so the user can spot and correct them quickly.
- Discovery is short and adaptive — small batches of questions, follow-ups
  driven by prior answers, never a fixed-length questionnaire dumped at
  once.
- Stack recommendations and presets (`templates/stack-presets.yaml`) are a
  starting point only; `solutions-architect` verifies current versions
  before finalizing since both training data and the presets file go
  stale.
- Security-adjacent sections (in `SECURITY.md` and `RULES.md`'s Security
  section) lead with the actual guidance — citing recognized industry
  practice (OWASP ASVS, NIST 800-63/SSDF) — and keep any note about it not
  being checked against an internal standard short and trailing, never the
  headline.
