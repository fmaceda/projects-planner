<!--
  Template for the generated project's root CLAUDE.md. repo-scaffolder fills
  every {{placeholder}} from the confirmed docs/stack, then writes the result
  to output/<slug>/CLAUDE.md. Keep it short: it is loaded into every session,
  so it points at the docs rather than restating them. Delete this comment
  block in the output.
-->

# {{Project Name}}

{{One-sentence product description, from PRD.md.}}

Planning docs live in `docs/` and are the source of truth. Read the relevant
one before working — don't rely on memory of them.

Current status: @docs/MEMORY.md

| Doc | Read it for |
|---|---|
| `docs/PRD.md` | What and why; the **MVP baseline**; what is out of scope |
| `docs/BACKLOG.md` | Everything proposed after the MVP: accepted / deferred / rejected features and improvements |
| `docs/releases/` | One file per planned/shipped release: scope, requirements, tasks, cut criteria |
| `docs/ARCHITECTURE.md` | Structure, folder layout, hard layer rules |
| `docs/DESIGN.md` | Look and feel, components, UX requirements |
| `docs/RULES.md` | Dev process: before coding, testing, git |
| `docs/BEST_PRACTICES.md` | Stack-specific coding practices (BP-IDs) used in review |
| `docs/SECURITY.md` | Production security considerations |
| `docs/TASKS.md` | Phased task list; each task: Implement → Test → Review → Complete |
| `docs/TEST_PLAN.md` | What "working" means per feature |
| `docs/DECISIONS.md` | Why the stack/architecture is what it is |
| `docs/MEMORY.md` | Living status — current task, known issues, next step |

## Stack

{{Confirmed stack, one line per layer with verified versions.}}

## Commands

<!-- /validate-task reads this section — keep it accurate. Use "n/a" where
     the stack has no such step; never leave a placeholder behind. -->

- Install: `{{INSTALL_CMD}}` *(ask before running — touches the network)*
- Dev server: `{{DEV_CMD}}`
- Test: `{{TEST_CMD}}`
- Lint: `{{LINT_CMD}}`
- Typecheck: `{{TYPECHECK_CMD}}`
- Build: `{{BUILD_CMD}}`

## Working agreements

- Work one task at a time, in `docs/TASKS.md` order. Stay within the task's
  approved scope: the PRD MVP, or `docs/releases/<version>.md` for a task in a
  `Release <version>` phase. If something seems missing, raise it
  (`/ask-stakeholder`) instead of building it.
- Follow `docs/ARCHITECTURE.md`'s Folder Structure and Architectural Rules,
  and `docs/RULES.md`. New code must satisfy `docs/BEST_PRACTICES.md`.
- Never run installs or other network-touching commands without asking.
- Never commit secrets; follow `docs/SECURITY.md`.
- Keep `docs/MEMORY.md` current whenever a task's status changes.
- `docs/PRD.md` is the MVP baseline; post-MVP requirements live in
  `docs/BACKLOG.md` and only become work after you accept them and they are
  scheduled with `/plan-release`.

## Project skills (in `.claude/skills/`, invoked as slash commands)

The everyday loop is `/next-tasks`, then `/implement-task` (or `/guide-task` to
write the code yourself), then `/validate-task`.

- `/next-tasks [N | TASK-ID]` — turn the next unfinished tasks into user
  stories with acceptance criteria, derived from the docs.
- `/implement-task [TASK-ID]` — build one task with its tests, or fix what a
  failed validation found.
- `/guide-task [TASK-ID]` — write one task yourself: Claude breaks it into small
  steps, reviews each one, and gives hints, but never edits the code.
- `/validate-task [TASK-ID]` — verify a task's work: acceptance criteria,
  tests/lint, and a code review against `docs/BEST_PRACTICES.md`.
- `/ask-stakeholder <question>` — ask the Product Owner a domain question
  (answers only from the docs/code, and flags what it can't answer).
- `/suggest-features [focus]` — the Product Owner proposes new features and
  improvements to what's built; **you decide** which to accept. Accepted ones
  are recorded as requirements in `docs/BACKLOG.md`.
- `/write-tests [TASK-ID | feature | path] [unit|integration|e2e|all]` — the
  QA engineer designs and writes tests, runs them, and reports defects.
- `/plan-release [version | check]` — the Release Manager (with the Product
  Owner) scopes a release — requirements and tasks — or checks whether the
  project is ready to cut one.

## Subagents (in `.claude/agents/`)

- `story-writer` — drafts stories/acceptance criteria from the docs.
- `code-reviewer` — reviews a diff against BEST_PRACTICES, RULES,
  ARCHITECTURE, and SECURITY. Read-only.
- `product-owner` — owns the domain; answers questions and proposes how the
  product should evolve. Suggests; never decides scope.
- `qa-engineer` — writes unit/integration/e2e tests; touches only test files.
- `release-manager` — scopes releases and judges readiness to cut; recommends,
  never tags or publishes.

{{Notes: repo-shape rationale in one or two lines, plus any assumption the
scaffolder had to make.}}
