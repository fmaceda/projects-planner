<!--
  Architecture doc template for Project Genesis.
  Defines HOW the application works. Mark any section filled without a real
  answer from discovery/stack-advisor with an inline "> **Assumption:** ..."
  blockquote.
-->

# Architecture — {{Project Name}}

## Overview

<!-- One paragraph: the shape of the system (e.g. "a server-rendered
     fullstack app with a single Postgres database and no background
     workers") — enough that a new engineer knows what they're looking at
     before reading further. -->

## Technologies

| Layer | Choice | Version (verified) | Why |
|---|---|---|---|
| Frontend | | | |
| Styling | | | |
| Backend | | | |
| Database | | | |
| Authentication | | | |
| Deployment / Hosting | | | |

<!-- Pull this from the confirmed stack decision (stack-advisor). Don't
     re-derive or re-litigate it here — restate it. -->

## System Architecture

<!-- How the components talk to each other: request flow, where state
     lives, sync vs async boundaries, third-party services in the loop.
     A short diagram (ASCII or a described flow) is encouraged if it
     clarifies more than prose would. -->

## Folder Structure

<!-- The real top-level layout this project will use, as a tree. Match
     whatever repo-scaffolder will actually generate (monorepo/polyrepo/
     single-repo) rather than a generic layout. The project root IS
     output/<project>/ — the scaffold is generated directly into it, next
     to the docs — so the tree must include docs/, CLAUDE.md and .claude/
     (agents/, skills/) alongside the source folders. -->

```
{{project-root}}/
├── docs/        # planning docs (PRD, ARCHITECTURE, BEST_PRACTICES, ...)
├── CLAUDE.md    # project instructions for Claude Code
├── .claude/     # agents/ and skills/ for this project
└── ...          # source folders for this stack
```

### Adding a new feature

<!-- A short worked example: "To add a new feature, you'd add X to
     folder/, a route in Y, a migration in Z." This is the thing future
     contributors (or the user, mid-project) will actually look up. -->

## Architectural Rules

<!-- Hard rules about where logic is allowed to live, stated as
     imperatives, e.g.:
     - UI components must not contain database logic.
     - All external API calls go through the service layer, never directly
       from a route handler.
     - No business logic in migration files.
     Keep this list short and enforceable, not aspirational. -->

## Notes

<!-- Assumptions made in the absence of a confirmed answer, and anything
     flagged for the user to revisit before build starts. -->
