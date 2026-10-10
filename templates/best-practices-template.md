<!--
  Best-practices template for Project Genesis. A stack- and project-specific
  guide to writing good code HERE — not a generic style guide. It is read by
  humans and by the generated project's /validate-task command (via the
  code-reviewer agent), so every practice must be concrete enough to check
  against a diff. Mark any practice filled without a real basis in the
  confirmed stack/discovery with an inline "> **Assumption:** ..." blockquote.

  Scope boundaries (reference, don't duplicate):
  - RULES.md       = how work gets done (process, git, "before coding").
  - ARCHITECTURE.md = where logic lives (structure and hard layer rules).
  - SECURITY.md    = production security hardening.
  - This file      = how to write idiomatic, maintainable code with THIS
                     stack for THIS kind of product.
-->

# Best Practices — {{Project Name}}

## How this file is used

<!-- Two or three lines: contributors consult it while coding; the
     /validate-task command reviews the diff against it. Practices carry an
     ID (BP-001...) and a level so review findings can cite them. -->

- **MUST** — a violation fails review.
- **SHOULD** — a violation is noted; justify deviations in the PR.

## Stack Practices

<!-- One subsection per layer actually in the confirmed stack (language,
     frontend framework, backend framework, database/ORM, styling, build
     tooling, etc.). Idiomatic usage for the VERIFIED versions — e.g. "use
     the framework's data-loading primitive, don't fetch in effects."
     Format each practice as:
     - **BP-001 (MUST)** Practice — one-line reason / what to do instead. -->

### {{Layer, e.g. Language / TypeScript}}

### {{Layer, e.g. Frontend framework}}

### {{Layer, e.g. Backend / API}}

### {{Layer, e.g. Database / data access}}

## Project-Nature Practices

<!-- Practices driven by what this product IS, from discovery: e.g.
     multi-tenant data isolation, offline-first sync, real-time updates,
     money handling (integer minor units), heavy forms, content-heavy pages,
     CLI ergonomics, public API versioning. Only include what applies. -->

## Code Quality

<!-- Naming, function/module size, error handling, logging, comments,
     dependency hygiene — tied to the stack's conventions and the linter
     config the scaffold ships. -->

## Performance & Accessibility

<!-- Concrete, checkable items for this stack (e.g. "no N+1 queries in list
     endpoints," "interactive elements keyboard reachable"). Omit
     accessibility for products with no UI. -->

## Security-Relevant Practices

<!-- Coding-level practices that prevent common vulnerabilities in this
     stack (parameterized queries, output encoding, safe deserialization).
     Lead with the guidance and cite OWASP ASVS / NIST SSDF; reference
     SECURITY.md for production hardening rather than duplicating it. -->

## Anti-Patterns to Reject

<!-- A short list of specific things a reviewer should bounce on sight in
     this codebase, each linked to the BP-ID it violates. -->

## Review Checklist

<!-- The condensed, checkable version /validate-task walks through: one
     line per MUST practice (and the highest-value SHOULDs), each citing its
     BP-ID. Order by how often it catches real problems. -->

- [ ] BP-001 — ...

## Notes

<!-- Assumptions made in the absence of a stated team convention, and
     practices flagged to revisit once real code exists. -->
