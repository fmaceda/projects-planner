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

| Doc | Read it for |
|---|---|
| `docs/PRD.md` | What and why; MVP scope; what is out of scope |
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

- Work one task at a time, in `docs/TASKS.md` order. Don't add scope that
  isn't in the PRD MVP; if something seems missing, raise it
  (`/ask-stakeholder`) instead of building it.
- Follow `docs/ARCHITECTURE.md`'s Folder Structure and Architectural Rules,
  and `docs/RULES.md`. New code must satisfy `docs/BEST_PRACTICES.md`.
- Never run installs or other network-touching commands without asking.
- Never commit secrets; follow `docs/SECURITY.md`.
- Keep `docs/MEMORY.md` current whenever a task's status changes.

## Project skills (in `.claude/skills/`, invoked as slash commands)

- `/next-tasks [N | TASK-ID]` — turn the next unfinished tasks into user
  stories with acceptance criteria, derived from the docs.
- `/validate-task [TASK-ID]` — verify a task's work: acceptance criteria,
  tests/lint, and a code review against `docs/BEST_PRACTICES.md`.
- `/ask-stakeholder <question>` — ask a domain-expert stakeholder (answers
  only from the docs, and flags what it can't answer).

## Subagents (in `.claude/agents/`)

- `story-writer` — drafts stories/acceptance criteria from the docs.
- `code-reviewer` — reviews a diff against BEST_PRACTICES, RULES,
  ARCHITECTURE, and SECURITY.
- `domain-stakeholder` — domain expert who answers from the docs.

{{Notes: repo-shape rationale in one or two lines, plus any assumption the
scaffolder had to make.}}
