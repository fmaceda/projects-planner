# Project Genesis

A self-contained [Claude Code](https://claude.com/claude-code) toolkit that
turns a rough software idea into a confirmed, nine-document planning set —
PRD, architecture, design system, dev rules, tasks, test plan, security
considerations, a decisions log, and a living status file — and,
optionally, a scaffolded starter repo.

This repository *is* the tool. It's not an application you run outside of
Claude Code, and it doesn't contain a product of its own — it contains
skills and subagents that Claude Code uses to plan *your next* project.

## Quickstart

1. Open this repo in Claude Code: `claude`
2. Run `/new-project`
3. Answer a few short rounds of questions about your idea (the problem,
   target users, main outcome, MVP scope, what's out of scope, preferred
   stack if any, team size/timeline, constraints). Confirm the summary
   when asked.
4. Review and confirm the recommended tech stack.
5. Review the five core docs — PRD, architecture, design, rules, and
   security — produced in parallel.
6. Review the task breakdown, then the test plan.
7. Decide whether you also want a scaffolded starter repo, or just the
   docs.

Everything lands in `output/<slugified-project-name>/`:

```
output/<project>/
├── docs/
│   ├── PRD.md            # WHAT + WHY
│   ├── ARCHITECTURE.md   # HOW the app works
│   ├── DESIGN.md         # how it should look and feel
│   ├── RULES.md          # dev process rule book
│   ├── TASKS.md          # phased, sequential task breakdown
│   ├── TEST_PLAN.md      # what "working" means, per feature
│   ├── SECURITY.md       # production security considerations
│   ├── DECISIONS.md      # architecture decision log
│   └── MEMORY.md         # living project status (seeded, not finished)
└── scaffold/             # only if you opted in
```

`output/` is gitignored here — copy the generated project out (or
`git init` it) once you've reviewed it. **Treat everything generated as a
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
   confirm. Nothing else runs until you do.
2. **Stack advisor** — recommends a tech stack (or validates one you
   already have in mind), always with at least one alternative and
   current-version verification via web search, then logs the decision to
   `DECISIONS.md`.
3. **Five core docs, in parallel** — `PRD.md`, `ARCHITECTURE.md`,
   `DESIGN.md`, `RULES.md`, and `SECURITY.md`, since all five only need the
   confirmed discovery summary + stack, not each other.
4. **Task planner** — breaks the confirmed PRD + architecture into
   `TASKS.md`, a phased, sequential list where each task tracks through
   Implement → Test → Review → Complete, and seeds `MEMORY.md`.
5. **Test planner** — writes `TEST_PLAN.md`, a per-feature checklist
   defining what "working" actually means, scoped to what's in `TASKS.md`.
6. **Repo scaffolder** *(optional)* — generates an actual folder/file
   skeleton (manifests, README, CI, placeholder source files) matching
   `ARCHITECTURE.md`'s folder structure, sized to the project — no
   monorepo tooling forced onto a weekend project. Never runs an install or
   any network-touching command without asking first.

You can also invoke any individual skill (`discovery`, `stack-advisor`,
`prd-writer`, `architecture-writer`, `design-writer`, `rules-writer`,
`security-writer`, `task-planner`, `test-planner`, `repo-scaffolder`) if
you just want one piece — each states its own precondition and will tell
you if an earlier stage needs to run first.

## Repo layout

```
CLAUDE.md                  Claude Code's own operating instructions for this repo
README.md                  this file
.claude/
├── skills/                one directory per skill, each with a SKILL.md
│   ├── discovery/
│   ├── stack-advisor/
│   ├── prd-writer/
│   ├── architecture-writer/
│   ├── design-writer/
│   ├── rules-writer/
│   ├── security-writer/
│   ├── task-planner/
│   ├── test-planner/
│   ├── repo-scaffolder/
│   └── new-project/       orchestrator — entry point for /new-project
└── agents/                the personas each skill delegates to
    ├── product-owner.md
    ├── solutions-architect.md
    ├── technical-writer.md
    ├── ux-designer.md
    ├── standards-keeper.md
    ├── task-planner.md
    ├── qa-planner.md
    └── scaffolder.md
templates/                 doc templates + stack presets the skills follow
output/                    generated projects land here (gitignored)
```

## Guardrails

- Discovery must complete and be explicitly confirmed before any
  doc-writing or scaffolding skill runs, and must capture the problem,
  users, main outcome, MVP, and out-of-scope — not just the pitch.
- Later docs respect dependency order: `task-planner` needs confirmed
  `PRD.md` + `ARCHITECTURE.md`; `test-planner` needs confirmed `TASKS.md`;
  `repo-scaffolder` needs confirmed `ARCHITECTURE.md` + `RULES.md`.
- All generated files stay inside `output/` — nothing is written elsewhere.
- Assumptions made in the absence of a real answer are flagged inline in
  generated docs (`> **Assumption:** ...`) so you can spot and fix them
  fast.
- Security-adjacent sections lead with the actual guidance (citing OWASP/
  NIST where relevant), not with a caveat.
- No install or network command runs without asking you first.

See `CLAUDE.md` for the full detail Claude Code itself follows when
operating this toolkit.
