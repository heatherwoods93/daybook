# Daybook Feature Documentation

**Last Updated:** 2026-08-08
**Status:** Active feature-document standard
**Purpose:** Define how implementation work is specified, validated, and preserved over time.
**Related Documents:** [Feature Roadmap](./index.md), [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md), [Design System](../DESIGN-SYSTEM.md), [Current Architecture](../CURRENT-ARCHITECTURE.md), [Architectural Decisions](../DECISIONS.md)

## Purpose of this folder

`system/features/` contains the canonical implementation specifications for Daybook features. Permanent documents define project standards and architectural rationale; feature documents translate those standards into bounded implementation work.

Feature documents are authoritative for the implementation scope, sequence, acceptance criteria, and validation of their named feature. They do not override product vision, accepted architectural decisions, the Design System, or explicit task instructions.

## Required feature-document structure

Every feature document includes:

1. Status
2. Objective and background
3. Scope
4. Out of scope
5. Architecture and implementation notes
6. Success criteria
7. Validation checklist
8. Definition of Done

Add data-model, accessibility, responsive, migration, risk, dependency, and open-question sections when the feature needs them. Reference global rules instead of copying them into each feature.

## Naming and lifecycle

- Use a three-digit sequence and concise slug, such as `001-router-and-shell.md`.
- Sequence numbers communicate intended roadmap order, not permanent coupling.
- Use Proposed, Ready, In Progress, Blocked, Complete, or Superseded status.
- A feature remains Proposed until its required product questions and acceptance boundaries are resolved.
- If scope materially changes, revise the feature document. Create an ADR only when the durable architectural choice changes.
- Keep completed feature documents as historical implementation records.
- Keep superseded documents available and link them to their replacements.
- Update [index.md](./index.md) whenever feature status or order changes.

## Relationship to permanent documentation

- **Design System:** global visual, responsive, interaction, and accessibility rules.
- **Implementation Handbook:** contributor workflow and engineering rules.
- **Current Architecture:** implemented behavior only.
- **Architectural Decisions:** accepted durable choices and their rationale.
- **Feature document:** bounded future or active implementation specification.
