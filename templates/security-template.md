<!--
  Security doc template for Project Genesis.
  Production security considerations for THIS project's stack — not a
  generic security 101. Lead with the actual guidance; keep any note about
  it not being checked against an internal standard short and trailing.
-->

# Security — {{Project Name}}

<!-- Security-adjacent document. Guidance below follows recognized
     industry practice (OWASP ASVS, NIST 800-63 / SSDF) — label it as
     such and flag anywhere it hasn't been checked against an internal
     standard, per the generating org's own review process. -->

## Authentication

<!-- How users/services authenticate, session/token handling, and the
     relevant OWASP ASVS / NIST 800-63 guidance for the chosen approach. -->

## Authorization

<!-- Who can do what — role/permission model, and where enforcement lives
     (should match the layering rules in ARCHITECTURE.md). -->

## Secrets Management

<!-- How secrets (API keys, DB credentials, signing keys) are stored and
     loaded per environment. Never committed; never logged. -->

## Database Security

<!-- Least-privilege DB credentials, parameterized queries only, encryption
     at rest/in transit where the hosting choice supports it. -->

## Input Validation

<!-- Validation strategy for user-supplied input, client AND server side
     — client-side validation is UX only, never the security boundary. -->

## API Request & Parameter Validation

<!-- Schema validation for request bodies/params on every endpoint, with
     rejection of unexpected fields rather than silently dropping them. -->

## File Uploads

<!-- If the product has file uploads: type/size limits, storage location
     (never directly in a web-served path without checks), and malware/
     content-type verification. If no uploads are planned, say so rather
     than leaving this blank. -->

## Before Production Checklist

<!-- A short checklist pulling the above into actionable items, e.g.:
     - [ ] No secrets in source control
     - [ ] All endpoints validate input server-side
     - [ ] Dependencies scanned for known CVEs -->

## Notes

> *Security-adjacent topic — not yet checked against an internal standard;
> verify before shipping real auth/data-handling flows.*

<!-- Assumptions made in the absence of a confirmed answer. -->
