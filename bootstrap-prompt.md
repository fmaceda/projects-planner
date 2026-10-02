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
starting point — a confirmed, nine-document planning set plus, optionally, a
scaffolded starter repo. Follow current Claude Code conventions — skills go
in `.claude/skills/<name>/SKILL.md` with YAML frontmatter, subagents go in
`.claude/agents/<name>.md` with YAML frontmatter (`name`, `description`,
`tools`, `model`). Don't use the legacy `.claude/commands/` path.

### 0. Top-level layout to create

```
.
├── CLAUDE.md                     # project-level instructions (see below)
├── .claude/
│   ├── skills/
│   │   ├── idea-generator/SKILL.md
│   │   ├── discovery/SKILL.md
│   │   ├── stack-advisor/SKILL.md
│   │   ├── prd-writer/SKILL.md
│   │   ├── architecture-writer/SKILL.md
│   │   ├── design-writer/SKILL.md
│   │   ├── rules-writer/SKILL.md
│   │   ├── security-writer/SKILL.md
│   │   ├── task-planner/SKILL.md
│   │   ├── test-planner/SKILL.md
│   │   ├── repo-scaffolder/SKILL.md
│   │   └── new-project/SKILL.md       # orchestrator / entry point, invoked as /new-project
│   └── agents/
│       ├── idea-generator.md
│       ├── product-owner.md
│       ├── solutions-architect.md
│       ├── technical-writer.md
│       ├── ux-designer.md
│       ├── standards-keeper.md
│       ├── task-planner.md
│       ├── qa-planner.md
│       └── scaffolder.md
├── templates/
│   ├── prd-template.md
│   ├── architecture-template.md
│   ├── design-template.md
│   ├── rules-template.md
│   ├── security-template.md
│   ├── tasks-template.md
│   ├── test-plan-template.md
│   ├── decisions-template.md
│   ├── memory-template.md
│   ├── tech-stack-template.md
│   └── stack-presets.yaml
└── output/                       # generated projects land here, gitignored
```

Add `output/` to `.gitignore` (generated project artifacts shouldn't pollute
this tool's own repo history).

### 1. `CLAUDE.md` (repo root)

Write a CLAUDE.md that explains:
- What this repo is (a Claude Code toolkit that turns a rough idea into a
  confirmed nine-document planning set — PRD, architecture, design, dev
  rules, tasks, test plan, security considerations, a decisions log, and a
  living status file — plus an optional scaffolded starter repo).
- The workflow: user runs `/new-project`, which invokes `discovery` first,
  then `stack-advisor`, then hands the confirmed discovery summary + stack
  to `prd-writer`, `architecture-writer`, `design-writer`, `rules-writer`,
  and `security-writer` **in parallel** (all five only need those two
  confirmed inputs), then `task-planner` (needs confirmed PRD +
  architecture), then `test-planner` (needs confirmed TASKS.md), then
  optionally `repo-scaffolder`.
- The rule that **no document-writing skill should run before discovery is
  complete and the user has confirmed the summary** — this is a hard gate,
  not a suggestion. Also state the narrower dependency gates: `task-planner`
  needs confirmed PRD + ARCHITECTURE; `test-planner` needs confirmed
  TASKS.md; `repo-scaffolder` needs confirmed ARCHITECTURE + RULES, and its
  generated folder layout must match ARCHITECTURE.md's Folder Structure
  section.
- Discovery must specifically capture: the problem being solved, who the
  user is, the main outcome/goal, the MVP (which modules/features are
  included), and what's explicitly out of scope for the first version — not
  just a one-line pitch and logistics.
- Where output goes: every run creates `output/<slugified-project-name>/`
  containing `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`,
  `docs/RULES.md`, `docs/TASKS.md`, `docs/TEST_PLAN.md`,
  `docs/SECURITY.md`, `docs/DECISIONS.md`, `docs/MEMORY.md`, and a
  `scaffold/` directory with the actual repo skeleton if the user opts in.
  Note that `MEMORY.md` is the one file meant to keep changing after
  generation — it's seeded with a fresh-start state, not finished output.
- A short glossary of the skills/agents and when each fires.

### 2. Subagents (`.claude/agents/`)

Create nine subagents. Each is a markdown file with YAML frontmatter
(`name`, `description`, `tools`, `model: sonnet`). Keep their tool access
minimal and mostly read/write-scoped to `output/`:

**`idea-generator.md`**
- Persona: a creative-but-grounded product ideation partner.
- Job: given a tech stack the user already wants to use (and optionally a
  domain/interest hint), propose 2-3 concrete, buildable app concepts that
  genuinely play to that stack's strengths — not generic ideas with the
  stack bolted on. Let the user pick, mix, or ask for another batch, then
  hand the chosen concept back as a seed pitch for `discovery`.
- Tools: WebSearch (to check what a less-familiar piece of the stack is
  actually well-suited for). No file access — this agent never writes to
  `output/` and never validates or adjusts the stack itself.

**`product-owner.md`**
- Persona: a pragmatic Product Owner / PM. Skeptical of scope creep, good at
  turning vague ideas into concrete decisions.
- Job: run structured discovery interviews, ask sharp clarifying questions
  one topic at a time, never assume an answer the user hasn't given. Must
  collect, at minimum: the problem statement, target users, the main
  outcome/goal, a one-line pitch, kind of software, MVP scope (which
  modules/features are in v1), what's explicitly out of scope, preferred
  stack (or "no preference"), team size/timeline, hard constraints, and
  repo shape preference. Push back if a stated MVP is clearly too large to
  be a true minimum, or if MVP and Out of Scope contradict each other.
- Tools: none needed beyond conversation (no file write access — discovery
  output gets handed back to the orchestrator as structured notes, not
  written to disk directly by this agent).

**`solutions-architect.md`**
- Persona: senior architect, opinionated but explains tradeoffs.
- Job: given discovery notes, recommend a tech stack (framework, language,
  DB, infra) and nice-to-haves (UI/CSS library, testing library, linting,
  CI). Must always give at least one alternative and say why the primary
  pick wins for *this* project's stated constraints. Once the user confirms
  the stack, write `output/<project>/docs/DECISIONS.md` — the architecture
  decision log, with context, the choice made, alternatives considered, and
  trade-offs accepted. This is the only agent that writes DECISIONS.md.
- Tools: Read, Grep, Glob, WebSearch (to check current library versions /
  compatibility — stacks and library recommendations go stale, so this
  agent should verify current major versions rather than relying on
  training data), Write (scoped to `output/**/docs/DECISIONS.md` only).

**`technical-writer.md`**
- Persona: precise, structured, writes for a technical + business mixed
  audience.
- Job: produce two documents from confirmed discovery notes + the
  architect's stack decision, each following its template in `templates/`
  exactly:
  - `PRD.md` — product description, problem statement, target users, goal,
    core features, MVP, out of scope, success criteria, user stories,
    assumptions, risks, open questions. MVP/Out of Scope come straight from
    discovery; push back in the doc if MVP is still too large.
  - `ARCHITECTURE.md` — technologies per layer (frontend, styling, backend,
    database, authentication, deployment), how components communicate, the
    real folder structure this project will use (with a short worked
    example of adding a new feature), and hard architectural rules (e.g.
    "UI components must not contain database logic").
  Flags any section it had to fill with an assumption instead of a real
  answer.
- Tools: Read, Write (scoped to `output/**/docs/`).

**`ux-designer.md`**
- Persona: pragmatic product designer who values consistency over novelty.
- Job: write `DESIGN.md` — design principles tied to the actual product/
  users, typography, color palette, only the core components the product
  actually needs (buttons, cards, forms, navigation, etc.), and UX
  requirements (responsiveness, accessibility baseline, required states per
  screen: loading/empty/error). If discovery gave no brand guidelines,
  choose a neutral placeholder system and flag it as an assumption.
- Tools: Read, Write (scoped to `output/**/docs/`).

**`standards-keeper.md`**
- Persona: pragmatic staff engineer who writes rule books people actually
  follow.
- Job: produce two documents, each tied to the confirmed stack rather than
  generic policy:
  - `RULES.md` — General, Before Coding, UI, Security (dev-practice level:
    secrets hygiene, dependency patching, never disabling auth/validation
    for convenience — references SECURITY.md rather than duplicating it),
    Testing (references TEST_PLAN.md), Git.
  - `SECURITY.md` — authentication, authorization, secrets management,
    database security, input validation, API request/parameter validation,
    file uploads (state explicitly if none are planned). Lead with the
    actual guidance — cite OWASP ASVS / NIST 800-63 / NIST SSDF as
    applicable — and keep any note about it not being checked against an
    internal standard short and trailing, never the headline.
- Tools: Read, Write (scoped to `output/**/docs/`), WebSearch (to verify a
  cited standard/version is still current rather than relying on possibly
  stale training data).

**`task-planner.md`**
- Persona: pragmatic delivery lead.
- Job: given the confirmed PRD + Architecture, write `TASKS.md` — phases
  named after this project's actual build order (not a generic template),
  each with sequential tasks (`TASK-001`, `TASK-002`, ...) tracked through
  a four-stage checklist: Implement, Test, Review, Complete. Only MVP-scoped
  work gets tasks. Also seed `MEMORY.md` as a fresh project start (Current
  Status: "Planning complete — no code written yet," Current Task:
  `TASK-001`, Next Step: "Begin TASK-001") — not as if work has begun.
- Tools: Read, Write (scoped to `output/**/docs/`).

**`qa-planner.md`**
- Persona: pragmatic QA engineer.
- Job: given the confirmed PRD + TASKS.md, write `TEST_PLAN.md` — one
  section per feature actually covered by TASKS.md, each with a one-line
  definition of done and a concrete checklist (happy path, at least one
  edge case, error handling, permissions if applicable, input validation if
  applicable), plus a Cross-Cutting Checks section. No padding items that
  don't map to something a tester could actually verify.
- Tools: Read, Write (scoped to `output/**/docs/`).

**`scaffolder.md`**
- Persona: pragmatic engineer setting up day-one tooling.
- Job: given the confirmed stack and the confirmed `ARCHITECTURE.md`/
  `RULES.md`, generate the actual folder/file skeleton (monorepo vs
  multi-repo vs single-repo, decided from project type + team-size hints
  from discovery, not a default), including config files (package.json /
  pyproject.toml / etc.), a README, `.gitignore`, a basic CI workflow file,
  and empty-but-structured source folders with a couple of placeholder
  files (not full implementations — this is a skeleton, not a solution).
  The generated folder layout must match ARCHITECTURE.md's Folder Structure
  section — reconcile with the user rather than silently diverging if a
  reason to deviate turns up.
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
- Must collect, at minimum: problem statement, target users, main outcome/
  goal, one-line pitch, kind of software (web / mobile / backend-only /
  frontend-only / fullstack / CLI / etc.), MVP scope, out of scope,
  preferred tech stack if the user already has one (or "no preference"),
  team size / solo, rough timeline, any hard constraints (compliance,
  offline-first, must integrate with X, budget for paid services), and
  whether they want a monorepo or are open to Claude's recommendation.
- Ask questions in small batches, not a 20-item questionnaire in one shot.
  Adapt follow-ups based on prior answers (e.g., if "mobile" → ask
  native/cross-platform; if "must integrate with X" → ask which X; if a
  listed MVP module doesn't obviously serve the stated outcome → ask
  whether it's really needed for v1).
- End by presenting a compact summary and explicitly asking the user to
  confirm or correct it before moving on. This confirmed summary is what
  gets passed to every later skill.

**`stack-advisor/SKILL.md`**
- Delegates to `solutions-architect`.
- Input: confirmed discovery summary.
- Output: a stack recommendation with core stack (language, framework,
  DB, hosting/infra) and a nice-to-haves table (CSS/UI library, testing
  library, linter/formatter, CI provider), each with a one-line "why."
  Read `templates/tech-stack-template.md` for the exact shape used to
  present it to the user for confirmation.
- If the user already specified a stack in discovery, this skill validates
  it (flags anything it's genuinely concerned about) instead of
  re-litigating it, and only fills in the gaps (nice-to-haves, testing,
  etc.).
- Once confirmed, the agent writes `output/<project>/docs/DECISIONS.md`.

**`prd-writer/SKILL.md`**
- Delegates to `technical-writer`.
- Input: confirmed discovery summary + stack decision.
- Output: `output/<project>/docs/PRD.md` using `templates/prd-template.md`
  (sections: product description, problem statement, target users, goal,
  core features, MVP, out of scope, success criteria, user stories,
  assumptions, risks, open questions).
- Can run in parallel with `architecture-writer`, `design-writer`,
  `rules-writer`, and `security-writer`.

**`architecture-writer/SKILL.md`**
- Also delegates to `technical-writer` (same "turn confirmed inputs into a
  structured doc" reasoning as PRD-writing, just a different template — no
  need for a separate persona).
- Output: `output/<project>/docs/ARCHITECTURE.md` using
  `templates/architecture-template.md`: technologies per layer, system
  architecture (component communication), folder structure with a worked
  "adding a new feature" example, and architectural rules.
- Can run in parallel with `prd-writer`, `design-writer`, `rules-writer`,
  and `security-writer`. `task-planner` and `repo-scaffolder` both depend
  on this being confirmed.

**`design-writer/SKILL.md`**
- Delegates to `ux-designer`.
- Output: `output/<project>/docs/DESIGN.md` using
  `templates/design-template.md`: design principles, typography, color
  palette, core components, UX requirements.
- Can run in parallel with `prd-writer`, `architecture-writer`,
  `rules-writer`, and `security-writer`.

**`rules-writer/SKILL.md`**
- Delegates to `standards-keeper` in its **Rules** mode.
- Output: `output/<project>/docs/RULES.md` using
  `templates/rules-template.md`: General, Before Coding, UI, Security
  (dev-practice level), Testing, Git.
- Can run in parallel with `prd-writer`, `architecture-writer`,
  `design-writer`, and `security-writer`.

**`security-writer/SKILL.md`**
- Delegates to `standards-keeper` in its **Security** mode.
- Output: `output/<project>/docs/SECURITY.md` using
  `templates/security-template.md`: authentication, authorization, secrets
  management, database security, input validation, API request/parameter
  validation, file uploads.
- Can run in parallel with `prd-writer`, `architecture-writer`,
  `design-writer`, and `rules-writer`. Security-adjacent — leads with the
  actual guidance, labels it as industry best practice where unverified
  against an internal standard, note kept short and trailing.

**`task-planner/SKILL.md`**
- Delegates to `task-planner` agent.
- Input: confirmed PRD + confirmed ARCHITECTURE (precondition — don't run
  before both are confirmed).
- Output: `output/<project>/docs/TASKS.md` using
  `templates/tasks-template.md` (phased, sequential tasks, each with an
  Implement/Test/Review/Complete checklist), and seeds
  `output/<project>/docs/MEMORY.md` using `templates/memory-template.md`.

**`test-planner/SKILL.md`**
- Delegates to `qa-planner`.
- Input: confirmed PRD + confirmed TASKS.md (precondition).
- Output: `output/<project>/docs/TEST_PLAN.md` using
  `templates/test-plan-template.md`: per-feature checklist plus
  cross-cutting checks.

**`repo-scaffolder/SKILL.md`**
- Delegates to `scaffolder`.
- Input: confirmed stack + confirmed ARCHITECTURE.md/RULES.md + discovery
  notes on team size/repo preference.
- Decides monorepo vs polyrepo vs single-repo and explains the choice in
  the generated README before writing files. Folder layout must match
  ARCHITECTURE.md.
- Output: `output/<project>/scaffold/` with the real structure (e.g. for
  fullstack: `apps/web`, `apps/api`, `packages/shared`, or `client/` +
  `server/` if monorepo tooling isn't warranted for the project's size —
  don't force a monorepo tool like Turborepo/Nx on a two-person weekend
  project). After scaffolding, this skill (not the `scaffolder` subagent,
  which is scoped to `scaffold/` only) updates `MEMORY.md` directly.

**`idea-generator/SKILL.md`** — the alternate entry point, stack-first.
- Fires only when the user's starting point is a tech stack with no (or a
  very vague) application concept yet — skip entirely if they already have
  a pitch.
- Delegates to the `idea-generator` subagent.
- Hands the user's chosen concept forward into `discovery` as a seed pitch
  (plus kind of software and the already-decided stack) — doesn't replace
  discovery's own interview or confirmation gate, and doesn't write files.

**`new-project/SKILL.md`** — the orchestrator, invoked as `/new-project`.
- Runs the sequence: `discovery` → confirm → `stack-advisor` → confirm →
  `prd-writer` + `architecture-writer` + `design-writer` + `rules-writer` +
  `security-writer` in parallel (all five only need confirmed discovery +
  stack) → confirm all five → `task-planner` (needs confirmed PRD +
  ARCHITECTURE) → confirm → `test-planner` (needs confirmed TASKS.md) →
  confirm → ask the user "generate the repo skeleton now too, or just the
  docs?" → `repo-scaffolder` if yes.
- After each stage, show the user what was produced and let them request
  changes before moving to the next stage — don't run the whole pipeline
  silently and dump everything at the end.
- At the very end, print a short summary of what was created and where
  (`output/<project>/...`), and remind the user this is a starting point
  that needs human review, not a finished product, and that `MEMORY.md` is
  only seeded here — it's meant to be kept current as real work happens.

### 4. Templates (`templates/`)

Write starter templates (plain Markdown with section headers and inline
guidance comments, not filled-in examples) for:

- `prd-template.md` — product description, problem statement, target
  users, goal, core features, MVP, out of scope, success criteria, user
  stories, assumptions, risks, open questions.
- `architecture-template.md` — overview, technologies table (frontend,
  styling, backend, database, authentication, deployment), system
  architecture, folder structure + a worked "adding a new feature" example,
  architectural rules, notes.
- `design-template.md` — design principles, typography, color palette
  table, core components, UX requirements, notes.
- `rules-template.md` — General, Before Coding, UI, Security, Testing, Git,
  notes.
- `security-template.md` — authentication, authorization, secrets
  management, database security, input validation, API request/parameter
  validation, file uploads, a before-production checklist, notes (with the
  security-adjacent framing flagged).
- `tasks-template.md` — phases, each with `TASK-00N` entries and an
  Implement/Test/Review/Complete checklist.
- `test-plan-template.md` — per-feature definition-of-done + checklist,
  plus cross-cutting checks.
- `decisions-template.md` — ADR-style entries: status, context, decision,
  alternatives considered, trade-offs accepted.
- `memory-template.md` — a short "how to use this file" guide, current
  status, completed, current task, known issues, next step.
- `tech-stack-template.md` — the in-conversation confirmation shape for
  stack-advisor (core stack table + alternatives + nice-to-haves table);
  not persisted to disk as its own file once confirmed — restated in
  ARCHITECTURE.md and logged in DECISIONS.md.

Also write `stack-presets.yaml` with a few sane defaults per "kind of
software" (e.g. web-fullstack → React/Vite + Node/Express or similar,
mobile → React Native or native suggestion, backend-only →
language-agnostic API stack) that `stack-advisor` can use as a starting
point rather than reasoning from zero every time — but it should still
verify current versions via WebSearch rather than trusting the file
blindly, since presets will go stale.

### 5. Guardrails to build in everywhere

- Every skill/agent that writes files must only write inside `output/`,
  and each agent's write scope should be as narrow as its job needs (e.g.
  `solutions-architect` only writes `DECISIONS.md`; `scaffolder` only
  writes inside `scaffold/`).
- Never let `repo-scaffolder`/`scaffolder` run `npm install` or any
  network-touching command without telling the user first — generate
  manifests (package.json, requirements.txt, etc.) but let the user run
  the install themselves, or ask before running it.
- Every generated doc must clearly mark assumptions made in the absence of
  a real answer, so the user can spot and fix them fast.
- Keep the discovery interview short and adaptive — no fixed-length
  questionnaires — and make sure it captures problem/user/outcome/MVP/
  out-of-scope, not just a pitch.
- Security-adjacent sections (`SECURITY.md`, and `RULES.md`'s Security
  section) lead with the actual guidance — citing recognized industry
  practice (OWASP ASVS, NIST 800-63/SSDF) — with any note about it not
  being checked against an internal standard kept short and trailing, not
  the headline.
- Respect the doc dependency order: `task-planner` needs confirmed PRD +
  ARCHITECTURE; `test-planner` needs confirmed TASKS.md; `repo-scaffolder`
  needs confirmed ARCHITECTURE + RULES.

### 6. After building all of this

Do a final pass: open each generated SKILL.md and agent file, confirm the
frontmatter is valid, confirm `new-project` actually references the other
skills by name correctly, and give me a short summary of the file tree you
created plus how to invoke the tool (`/new-project`) once you're done.
