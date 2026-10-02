<!--
  Test plan template for Project Genesis. Defines what "working" actually
  means, per feature, as a checklist usable later during real testing.
  Pull the feature list from PRD.md's Core Features / MVP section and
  TASKS.md phases — don't invent features that aren't in scope.
-->

# Test Plan — {{Project Name}}

## {{Feature name}}

**Definition of done:** <!-- One line: the observable behavior that means
this feature works. -->

- [ ] Happy path: {{primary success scenario}}
- [ ] Edge case: {{boundary/empty/zero-state scenario}}
- [ ] Error handling: {{expected failure mode is handled, not just
      uncaught}}
- [ ] Permissions: {{only the intended user/role can do this, if
      applicable}}
- [ ] Input validation: {{invalid/malicious input is rejected, not
      silently accepted}}

## {{Next feature name}}

- [ ] ...

## Cross-Cutting Checks

<!-- Checks that apply across most features rather than one at a time,
     e.g. responsive layout at defined breakpoints, keyboard navigation,
     error states matching DESIGN.md. -->

- [ ]

## Notes

<!-- Assumptions made about what counts as "done" in the absence of a
     stated acceptance criterion. -->
