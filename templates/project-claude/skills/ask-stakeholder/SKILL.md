---
name: ask-stakeholder
description: Ask the domain-expert stakeholder a question about the product — answered from docs/ only
argument-hint: "<your question about the product, users, rules, or priorities>"
allowed-tools: Read, Grep, Glob, Edit, Task
---

Put a question to the domain stakeholder. Question: `$ARGUMENTS`

## Steps

1. If the question is empty, ask the user what they want to know.
2. Delegate to the `domain-stakeholder` subagent with the question and any
   useful context (task ID being worked on, the file or feature involved).
   It searches `docs/` and answers with Answer / Basis / Confidence.
3. Relay the answer unchanged, including the confidence level. Don't
   upgrade an `Inferred` or `Not covered` answer into a decision.
4. If confidence is `Inferred` or `Not covered`, say plainly that the real
   stakeholder needs to confirm, and offer to record it as an open question
   in `docs/MEMORY.md` under **Known Issues** (one line: the question, what's
   blocked, and any suggested options). Add it only if the user agrees.
5. If the answer contradicts or extends a doc (e.g. the PRD), point that out
   and suggest which doc should be updated; don't edit PRD/ARCHITECTURE
   yourself.

## Rules

- Never fabricate a business rule to keep work moving. "The docs don't say"
  is a valid, useful answer.
- Don't let the answer silently expand scope beyond the PRD MVP.
