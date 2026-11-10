# Project Genesis

A self-contained [Claude Code](https://claude.com/claude-code) toolkit that
turns a rough software idea into a confirmed planning set —
PRD, architecture, design system, dev rules, best practices, tasks, test
plan, security considerations, a decisions log, and a living status file —
and, optionally, a scaffolded starter project with its own Claude Code
setup, generated right next to the docs.

This repository *is* the tool. It's not an application you run outside of
Claude Code, and it doesn't contain a product of its own — it contains
skills and subagents that Claude Code uses to plan *your next* project.

## Quickstart

You need [Node.js](https://nodejs.org) on your PATH for the guard hook that
enforces stage order and file scopes. Without it, the guardrails fall back to
instructions only.

1. Open this repo in Claude Code: `claude`. Accept the workspace trust prompt.
2. Run `/new-project`
3. Answer a few short rounds of questions about your idea (the problem,
   target users, main outcome, MVP scope, what's out of scope, preferred
   stack if any, team size/timeline, constraints). Confirm the summary
   when asked.
4. Review and confirm the recommended tech stack.
5. Review the PRD and architecture, then design, rules, security, and best
   practices, and settle any conflicts the consistency check finds.
6. Review the task breakdown, then the test plan.
7. Decide whether you also want a scaffolded starter repo, or just the
   docs.

If a session ends partway, run `/resume-project` to continue from where you
left off.

Everything lands in `output/<slugified-project-name>/`:

```
output/<project>/
├── .genesis/state.json   # pipeline progress
├── docs/
│   ├── DISCOVERY.md      # the confirmed discovery summary
│   ├── STACK.md          # the confirmed tech stack
│   ├── PRD.md            # WHAT + WHY
│   ├── ARCHITECTURE.md   # HOW the app works
│   ├── DESIGN.md         # how it should look and feel
│   ├── RULES.md          # dev process rule book
│   ├── BEST_PRACTICES.md # stack/project-specific coding practices
│   ├── TASKS.md          # phased, sequential task breakdown
│   ├── TEST_PLAN.md      # what "working" means, per feature
│   ├── SECURITY.md       # production security considerations
│   ├── DECISIONS.md      # architecture decision log
│   └── MEMORY.md         # living project status (seeded, not finished)
│
│   # only if you opted into scaffolding (generated next to docs/;
│   # also seeds docs/BACKLOG.md — post-MVP requirements, kept by the team):
├── CLAUDE.md             # project instructions for Claude Code
├── .claude/
│   ├── agents/           # dev team: story-writer, code-reviewer, product-owner,
│   │                     #   qa-engineer, release-manager
│   ├── skills/           # /next-tasks, /implement-task, /guide-task,
│   │                     #   /validate-task, /ask-stakeholder, /suggest-features,
│   │                     #   /write-tests, /plan-release
│   └── settings.json     # allows local checks; asks before installs and pushes
├── README.md, .gitignore, manifests, CI
└── <source folders>      # layout matches ARCHITECTURE.md
```

If you scaffold, copy `output/<project>/` (including `.git/` and `.claude/`) to
where you keep your projects, open Claude Code there, and accept the workspace
trust prompt. Until you do, its `settings.json` won't pre-approve test and lint
commands. Then use:

- `/next-tasks [N | TASK-ID]` — turn the next tasks in `docs/TASKS.md` into
  user stories with acceptance criteria.
- `/implement-task [TASK-ID]` — build one task with its tests, or fix what a
  failed validation found.
- `/guide-task [TASK-ID]` — write one task yourself: Claude breaks it into small
  steps, reviews each one, and gives hints, but never edits the code.
- `/validate-task [TASK-ID]` — check a task's work: acceptance criteria,
  tests/lint, and a code review against `docs/BEST_PRACTICES.md`.
- `/ask-stakeholder <question>` — ask the Product Owner a domain question;
  answers only from the docs/code and flags anything they don't cover.
- `/suggest-features [focus]` — the Product Owner proposes new features and
  improvements to what's built; you accept/defer/reject, and accepted ones
  become requirements in `docs/BACKLOG.md`.
- `/write-tests [TASK-ID | feature | path] [unit|integration|e2e|all]` — the
  QA engineer writes and runs tests and reports defects.
- `/plan-release [version | check]` — the Release Manager and Product Owner
  scope a release (requirements + tasks → `docs/releases/`) or check whether
  the project is ready to cut one.

`output/` is gitignored here, so copy the generated project out once you've
reviewed it. Opening it in place also works: a scaffolded project has its own
git repository and a local setting that keeps this toolkit's `CLAUDE.md` out of
its sessions. **Treat everything generated as a
draft that needs human review**, not a finished product — assumptions,
scope, architecture/design choices, and security notes should all be
sanity-checked before you start building on top of it. `MEMORY.md` is the
one file meant to keep changing after generation — it's seeded with a
fresh-start state for you (or your coding assistant) to keep current as
real work happens.

## How it works

`/new-project` runs a staged pipeline, pausing after each stage so you can
review or adjust before moving on:

1. **Discovery** — an adaptive interview (small batches of questions, not a
   fixed questionnaire) that produces a summary you must explicitly
   confirm, saved to `DISCOVERY.md`. Nothing else runs until you do. If you
   start from a stack with no idea yet, `idea-generator` proposes concepts first.
2. **Stack advisor** — recommends a tech stack (or validates one you
   already have in mind), always with at least one alternative and
   current-version verification via web search, then saves it to `STACK.md`
   and logs the decision to `DECISIONS.md`.
3. **Core docs, in two waves** — `PRD.md` and `ARCHITECTURE.md` first. Once
   you've confirmed those, `DESIGN.md`, `RULES.md`, `SECURITY.md`, and
   `BEST_PRACTICES.md` are written from them.
4. **Consistency check** — compares the docs and brings you any conflicts to
   decide, before tasks are built on them. It runs again after the test plan.
5. **Task planner** — breaks the six core docs into
   `TASKS.md`, a phased, sequential list where each task tracks through
   Implement → Test → Review → Complete, and seeds `MEMORY.md`.
6. **Test planner** — writes `TEST_PLAN.md`, a per-feature checklist
   defining what "working" actually means, scoped to what's in `TASKS.md`.
7. **Repo scaffolder** *(optional)* — generates the project directly into
   `output/<project>/` next to `docs/`: an actual folder/file skeleton
   (manifests, README, CI, placeholder source files) matching
   `ARCHITECTURE.md`'s folder structure, sized to the project — no
   monorepo tooling forced onto a weekend project — plus the project's own
   Claude setup (`CLAUDE.md`, a small dev team of subagents — Product Owner,
   QA engineer, Release Manager, plus story writer and code reviewer — and
   the seven skills above). Never runs an install or
   any network-touching command without asking first.

You can also invoke any individual skill (`idea-generator`, `discovery`,
`stack-advisor`, `prd-writer`, `architecture-writer`, `design-writer`,
`rules-writer`, `security-writer`, `best-practices-writer`, `consistency-check`,
`task-planner`, `test-planner`, `repo-scaffolder`) if you just want one piece —
each states its own precondition and will tell you if an earlier stage needs to
run first, and a hook blocks writes whose prerequisites aren't recorded.

## Repo layout

```
CLAUDE.md                  Claude Code's own operating instructions for this repo
README.md                  this file
.claude/
├── settings.json          registers the guard hook
├── hooks/
│   └── guard-pipeline.js  enforces stage order, file scopes, scaffolder commands
├── skills/                one directory per skill, each with a SKILL.md
│   ├── idea-generator/
│   ├── discovery/
│   ├── stack-advisor/
│   ├── prd-writer/
│   ├── architecture-writer/
│   ├── design-writer/
│   ├── rules-writer/
│   ├── security-writer/
│   ├── best-practices-writer/
│   ├── consistency-check/
│   ├── task-planner/
│   ├── test-planner/
│   ├── repo-scaffolder/
│   ├── resume-project/    continues an interrupted run
│   └── new-project/       orchestrator — entry point for /new-project
└── agents/                the personas skills delegate to (discovery runs in
    │                      the main conversation, so it has no agent)
    ├── idea-generator.md
    ├── solutions-architect.md
    ├── technical-writer.md
    ├── ux-designer.md
    ├── standards-keeper.md
    ├── doc-reviewer.md
    ├── task-planner.md
    ├── qa-planner.md
    └── scaffolder.md
templates/                 doc templates + stack presets the skills follow;
                           project-claude/ holds the CLAUDE.md template,
                           agents and skills copied into generated projects
output/                    generated projects land here (gitignored)
```

## Guardrails

- Discovery must complete and be explicitly confirmed before any
  doc-writing or scaffolding skill runs, and must capture the problem,
  users, main outcome, MVP, and out-of-scope — not just the pitch.
- Later docs respect dependency order: design, rules, security, and best
  practices need confirmed `PRD.md` + `ARCHITECTURE.md`; `task-planner` needs
  all six core docs; `test-planner` needs confirmed `TASKS.md`;
  `repo-scaffolder` needs confirmed `ARCHITECTURE.md` + `RULES.md` +
  `BEST_PRACTICES.md`. A hook enforces this order from recorded state. It
  confirms a stage was recorded, not that you approved it, so keep reviewing.
- All generated files stay inside `output/`, and each subagent can only write
  the files it owns; the hook enforces both.
- Assumptions made in the absence of a real answer are flagged inline in
  generated docs (`> **Assumption:** ...`) so you can spot and fix them
  fast.
- Security-adjacent sections lead with the actual guidance (citing OWASP/
  NIST where relevant), not with a caveat.
- No install or network command runs without asking you first.

See `CLAUDE.md` for the full detail Claude Code itself follows when
operating this toolkit.
