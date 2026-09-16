# Project Genesis

A self-contained [Claude Code](https://claude.com/claude-code) toolkit that
turns a rough software idea into a confirmed PRD, a scoped feature list, a
validated tech stack recommendation, and — optionally — a scaffolded starter
repo.

This repository *is* the tool. It's not an application you run outside of
Claude Code, and it doesn't contain a product of its own — it contains
skills and subagents that Claude Code uses to plan *your next* project.

## Quickstart

1. Open this repo in Claude Code: `claude`
2. Run `/new-project`
3. Answer a few short rounds of questions about your idea (target users,
   kind of software, preferred stack if any, team size/timeline,
   constraints). Confirm the summary when asked.
4. Review and confirm the recommended tech stack.
5. Review the generated PRD and feature list (produced in parallel).
6. Decide whether you also want a scaffolded starter repo, or just the docs.

Everything lands in `output/<slugified-project-name>/`:

```
output/<project>/
├── docs/
│   ├── PRD.md
│   ├── FEATURES.md
│   └── TECH_STACK.md
└── scaffold/            # only if you opted in
```

`output/` is gitignored here — copy the generated project out (or
`git init` it) once you've reviewed it. **Treat everything generated as a
draft that needs human review**, not a finished product — assumptions,
scope, and stack choices should all be sanity-checked before you start
building on top of it.

## How it works

`/new-project` runs a five-stage pipeline, pausing after each stage so you
can review or adjust before moving on:

1. **Discovery** — an adaptive interview (small batches of questions, not a
   fixed questionnaire) that produces a summary you must explicitly confirm.
   Nothing else runs until you do.
2. **Stack advisor** — recommends a tech stack (or validates one you already
   have in mind), always with at least one alternative and current-version
   verification via web search.
3. **PRD writer** and **feature planner** — run in parallel, since both only
   need the confirmed discovery summary + stack. Produce `PRD.md` and a
   `FEATURES.md` split into MVP/Core vs. Future/Nice-to-have.
4. **Repo scaffolder** *(optional)* — generates an actual folder/file
   skeleton (manifests, README, CI, placeholder source files) sized to the
   project — no monorepo tooling forced onto a weekend project. Never runs
   an install or any network-touching command without asking first.

You can also invoke `discovery`, `stack-advisor`, `prd-writer`,
`feature-planner`, or `repo-scaffolder` individually if you just want one
piece — each skill states its own precondition and will tell you if an
earlier stage needs to run first.

## Repo layout

```
CLAUDE.md                  Claude Code's own operating instructions for this repo
README.md                  this file
.claude/
├── skills/                one directory per skill, each with a SKILL.md
│   ├── discovery/
│   ├── stack-advisor/
│   ├── prd-writer/
│   ├── feature-planner/
│   ├── repo-scaffolder/
│   └── new-project/       orchestrator — entry point for /new-project
└── agents/                the personas each skill delegates to
    ├── product-owner.md
    ├── solutions-architect.md
    ├── technical-writer.md
    └── scaffolder.md
templates/                 doc templates + stack presets the skills follow
output/                    generated projects land here (gitignored)
```

## Guardrails

- Discovery must complete and be explicitly confirmed before any
  doc-writing or scaffolding skill runs.
- All generated files stay inside `output/` — nothing is written elsewhere.
- Assumptions made in the absence of a real answer are flagged inline in
  generated docs (`> **Assumption:** ...`) so you can spot and fix them fast.
- No install or network command runs without asking you first.

See `CLAUDE.md` for the full detail Claude Code itself follows when
operating this toolkit.
