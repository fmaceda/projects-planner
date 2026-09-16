# Bootstrap Prompt — "Project Genesis" (Claude Code idea-to-scaffold generator)

Paste everything below the line into Claude Code, run **inside the empty (or
freshly `git init`'d) repository** you want to turn into this tool. It's one
big prompt because the pieces reference each other (skills call agents,
the entry command calls the skill), so it works best built in one pass.

Claude Code will create files under `.claude/` and a `templates/` folder.
Once built, using the tool in *other* projects is just: `cd new-idea && claude`
then `/new-project`.

---

## PROMPT TO PASTE INTO CLAUDE CODE

I want you to build out this repository as a self-contained Claude Code
toolkit called **Project Genesis**. Its job: given a rough software idea, run
a structured discovery + planning workflow and produce a ready-to-code
starting point. Follow current Claude Code conventions — skills go in
`.claude/skills/<name>/SKILL.md` with YAML frontmatter, subagents go in
`.claude/agents/<name>.md` with YAML frontmatter (`name`, `description`,
`tools`, `model`). Don't use the legacy `.claude/commands/` path.

### 0. Top-level layout to create

```
.
├── CLAUDE.md                     # project-level instructions (see below)
├── .claude/
│   ├── skills/
│   │   ├── discovery/SKILL.md
│   │   ├── prd-writer/SKILL.md
│   │   ├── feature-planner/SKILL.md
│   │   ├── stack-advisor/SKILL.md
│   │   ├── repo-scaffolder/SKILL.md
│   │   └── new-project/SKILL.md      # orchestrator / entry point, invoked as /new-project
│   └── agents/
│       ├── product-owner.md
│       ├── solutions-architect.md
│       ├── technical-writer.md
│       └── scaffolder.md
├── templates/
│   ├── prd-template.md
│   ├── features-template.md
│   ├── tech-stack-template.md
│   └── stack-presets.yaml
└── output/                       # generated projects land here, gitignored
```

Add `output/` to `.gitignore` (generated project artifacts shouldn't pollute
this tool's own repo history).

### 1. `CLAUDE.md` (repo root)

Write a CLAUDE.md that explains:
- What this repo is (a Claude Code toolkit that turns a rough idea into a
  PRD, feature list, tech stack recommendation, and a scaffolded starter
  repo).
- The workflow: user runs `/new-project`, which invokes the `discovery`
  skill first, then hands structured answers to `prd-writer`,
  `feature-planner`, and `stack-advisor` in sequence, then optionally
  `repo-scaffolder`.
- The rule that **no document-writing or scaffolding skill should run
  before discovery is complete and the user has confirmed the summary** —
  this is a hard gate, not a suggestion.
- Where output goes: every run creates `output/<slugified-project-name>/`
  containing `docs/PRD.md`, `docs/FEATURES.md`, `docs/TECH_STACK.md`, and a
  `scaffold/` directory with the actual repo skeleton.
- A short glossary of the skills/agents and when each fires.

### 2. Subagents (`.claude/agents/`)

Create four subagents. Each is a markdown file with YAML frontmatter
(`name`, `description`, `tools`, `model: sonnet`). Keep their tool access
minimal and mostly read/write-scoped to `output/`:

**`product-owner.md`**
- Persona: a pragmatic Product Owner / PM. Skeptical of scope creep, good at
  turning vague ideas into concrete decisions.
- Job: run structured discovery interviews, ask sharp clarifying questions
  one topic at a time, never assume an answer the user hasn't given.
- Tools: none needed beyond conversation (no file write access — discovery
  output gets handed back to the orchestrator as structured notes, not
  written to disk directly by this agent).

**`solutions-architect.md`**
- Persona: senior architect, opinionated but explains tradeoffs.
- Job: given discovery notes, recommend a tech stack (framework, language,
  DB, infra) and nice-to-haves (UI/CSS library, testing library, linting,
  CI). Must always give at least one alternative and say why the primary
  pick wins for *this* project's stated constraints.
- Tools: Read, Grep, Glob, WebSearch (to check current library versions /
  compatibility — stacks and library recommendations go stale, so this
  agent should verify current major versions rather than relying on
  training data).

**`technical-writer.md`**
- Persona: precise, structured, writes for a technical + business mixed
  audience.
- Job: produce the PRD and the MVP/future feature split from discovery
  notes + the architect's stack decision. Follows `templates/prd-template.md`
  and `templates/features-template.md` structure exactly. Flags any section
  it had to fill with an assumption instead of a real answer.
- Tools: Read, Write (scoped to `output/**/docs/`).

**`scaffolder.md`**
- Persona: pragmatic engineer setting up day-one tooling.
- Job: given the confirmed stack, generate the actual folder/file skeleton
  (monorepo vs multi-repo vs single-repo, decided from project type +
  team-size hints from discovery), including config files (package.json /
  pyproject.toml / etc.), a README, `.gitignore`, a basic CI workflow file,
  and empty-but-structured source folders with a couple of placeholder
  files (not full implementations — this is a skeleton, not a solution).
- Tools: Read, Write, Bash (scoped to `output/**/scaffold/`, e.g. running
  `npm init`, `git init` inside the generated folder only — never touch
  anything outside `output/`).

### 3. Skills (`.claude/skills/`)

Each skill is a directory with a `SKILL.md` (frontmatter: `name`,
`description` — write the description so Claude Code can auto-trigger the
skill from natural language, not just the slash command). Skills should
delegate real work to the matching subagent via the Task tool rather than
doing everything inline, to keep the orchestrator's context small.

**`discovery/SKILL.md`** — the PM/PO role.
- Triggers on: starting a new project idea, or explicit `/new-project`.
- Delegates to the `product-owner` subagent.
- Must collect, at minimum: one-line pitch, target users, kind of software
  (web / mobile / backend-only / frontend-only / fullstack / CLI / etc.),
  preferred tech stack if the user already has one (or "no preference"),
  team size / solo, rough timeline, any hard constraints (compliance,
  offline-first, must integrate with X, budget for paid services), and
  whether they want a monorepo or are open to Claude's recommendation.
- Ask questions in small batches, not a 20-item questionnaire in one shot.
  Adapt follow-ups based on prior answers (e.g., if "mobile" → ask
  native/cross-platform; if "must integrate with X" → ask which X).
- End by presenting a compact summary and explicitly asking the user to
  confirm or correct it before moving on. This confirmed summary is what
  gets passed to the next skills.

**`stack-advisor/SKILL.md`**
- Delegates to `solutions-architect`.
- Input: confirmed discovery summary.
- Output: a stack recommendation with core stack (language, framework,
  DB, hosting/infra) and a nice-to-haves table (CSS/UI library, testing
  library, linter/formatter, CI provider), each with a one-line "why."
  Read `templates/tech-stack-template.md` for the exact output shape.
- If the user already specified a stack in discovery, this skill validates
  it (flags anything it's genuinely concerned about) instead of
  re-litigating it, and only fills in the gaps (nice-to-haves, testing,
  etc.).

**`prd-writer/SKILL.md`**
- Delegates to `technical-writer`.
- Input: confirmed discovery summary + stack decision.
- Output: `output/<project>/docs/PRD.md` using `templates/prd-template.md`
  (sections: overview, problem statement, target users, goals /
  non-goals, user stories or use cases, success metrics, assumptions,
  risks, open questions).

**`feature-planner/SKILL.md`**
- Also delegates to `technical-writer` (or add a `feature-planner`
  subagent if you think the reasoning is different enough to deserve its
  own persona — your call, but justify it in the SKILL.md if you split it
  out).
- Output: `output/<project>/docs/FEATURES.md` with two clearly separated
  sections: **MVP / Core** (the minimum that makes the product usable and
  testable end-to-end — push back if the user's "MVP" list is actually too
  big) and **Future / Nice-to-have** (grouped by theme, not just a flat
  list). Each feature gets a one-line rationale for which bucket it's in.

**`repo-scaffolder/SKILL.md`**
- Delegates to `scaffolder`.
- Input: confirmed stack + kind of software + discovery notes on team
  size/repo preference.
- Decides monorepo vs polyrepo vs single-repo and explains the choice in
  the generated README before writing files.
- Output: `output/<project>/scaffold/` with the real structure (e.g. for
  fullstack: `apps/web`, `apps/api`, `packages/shared`, or `client/` +
  `server/` if monorepo tooling isn't warranted for the project's size —
  don't force a monorepo tool like Turborepo/Nx on a two-person weekend
  project).

**`new-project/SKILL.md`** — the orchestrator, invoked as `/new-project`.
- Runs the sequence: `discovery` → confirm → `stack-advisor` → `prd-writer`
  + `feature-planner` (these two can run in parallel, both only need the
  confirmed summary + stack) → ask the user "generate the repo skeleton
  now too, or just the docs?" → `repo-scaffolder` if yes.
- After each stage, show the user what was produced and let them request
  changes before moving to the next stage — don't run the whole pipeline
  silently and dump everything at the end.
- At the very end, print a short summary of what was created and where
  (`output/<project>/...`), and remind the user this is a starting point
  that needs human review, not a finished product.

### 4. Templates (`templates/`)

Write starter templates for `prd-template.md`, `features-template.md`, and
`tech-stack-template.md` (plain Markdown with section headers and inline
guidance comments, not filled-in examples) so the skills have a consistent
shape to follow. Also write `stack-presets.yaml` with a few sane defaults
per "kind of software" (e.g. web-fullstack → React/Vite + Node/Express or
similar, mobile → React Native or native suggestion, backend-only →
language-agnostic API stack) that `stack-advisor` can use as a starting
point rather than reasoning from zero every time — but it should still
verify current versions via WebSearch rather than trusting the file
blindly, since presets will go stale.

### 5. Guardrails to build in everywhere

- Every skill/agent that writes files must only write inside `output/`.
- Never let `repo-scaffolder`/`scaffolder` run `npm install` or any
  network-touching command without telling the user first — generate
  manifests (package.json, requirements.txt, etc.) but let the user run
  the install themselves, or ask before running it.
- Every generated PRD/feature list must clearly mark assumptions made in
  the absence of a real answer, so the user can spot and fix them fast.
- Keep the discovery interview short and adaptive — no fixed-length
  questionnaires.

### 6. After building all of this

Do a final pass: open each generated SKILL.md and agent file, confirm the
frontmatter is valid, confirm `new-project` actually references the other
skills by name correctly, and give me a short summary of the file tree you
created plus how to invoke the tool (`/new-project`) once you're done.
