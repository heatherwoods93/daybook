# Daybook Feature Roadmap

**Last Updated:** 2026-08-14
**Status:** Active roadmap
**Purpose:** Provide the ordered index and current status of Daybook implementation specifications.
**Related Documents:** [Feature Documentation Standard](./README.md), [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md), [Current Architecture](../CURRENT-ARCHITECTURE.md), [Architectural Decisions](../DECISIONS.md)

## First usable daily-planning milestone

The near-term workflow is `child -> subjects -> dated subject plans -> Today`. Projects are not part of this milestone.

| ID | Feature | Status | Responsibility |
|---|---|---|---|
| 001 | [Router & Responsive Shell](./001-router-and-shell.md) | Complete | Preserve route parity, responsive navigation, recovery behavior, and active-child context. |
| 002 | [Child-Specific Subjects](./002-assignment-dashboard.md) | Ready | Establish one persistent child-scoped Subject source, minimal add/edit/archive behavior, weekday scheduling, and the Subjects overview/detail foundation. |
| 003 | [Subject Daily Planning](./003-subject-daily-planning.md) | Proposed | Create and maintain lightweight dated plans from within a child's Subject page. |
| 004 | [Today / Daily Assignments](./004-today-daily-assignments.md) | Proposed | Replace prototype Today with a mobile-first view derived from the active child's plans for the current date. |

Features 002-004 together complete the first practical daily-planning milestone. Each must satisfy its own readiness questions before implementation begins.

## Later roadmap

| Order | Feature | Status | Deferred intent |
|---|---|---|---|
| 005 | Assignment Planning Improvements | Planned | Improve validated planning workflows with week/bulk views, duplication, and templates; the initial parent editor is the Subject page from Feature 003. |
| 006 | Project Child-Scoping | Planned | Decide and then establish Project ownership/scoping. Whether Projects are single-child or multi-child remains a later product decision; no Assignment relationship is implied. |
| 007 | Project / Assignment Relationships | Planned | Define optional relationships only after both domains and Project scoping are stable. |
| 008 | Journal Integration | Planned | Stabilize Journal persistence and define whether assignment completion contributes to history without collapsing plans into Journal entries. |
| 009 | Timeline | Planned | Build chronological learning history from canonical events. |
| 010 | Portfolio | Planned | Add durable, parent-curated entries, media relationships, and later export/generation workflows. |
| 011 | Curriculum Sequencing | Planned | Evolve Subjects, curriculum resources, lessons, and sequencing only after the lightweight planner is validated. |
| 012 | AI Workflow Improvements | Planned | Improve optional AI capture, structuring, correction, summaries, and undo after manual workflows are reliable. |
| 013 | Firebase / Backend Sync | Planned | Add family ownership, authentication, synchronization, and a remote repository after local domain behavior is validated. |

## Status definitions

- **Proposed:** direction is recorded, but product questions or specification details remain.
- **Ready:** scope and required product decisions are accepted and implementation may begin.
- **In Progress:** implementation is active on a feature branch.
- **Blocked:** a named prerequisite prevents safe progress.
- **Complete:** implementation and required validation/documentation are finished.
- **Superseded:** replaced by linked feature specifications.

This roadmap is not a release-date commitment. Preserve later intent when sequencing changes, and keep current behavior in [Current Architecture](../CURRENT-ARCHITECTURE.md) rather than describing it here as implemented.
