# Foundation Phase

**Last Updated:** 2026-08-04  
**Status:** Complete and accepted.  
**Purpose:** Define the current project phase, its boundaries, completion criteria, and handoff to implementation.  
**Related Documents:** [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), [CODEX-IMPLEMENTATION-HANDBOOK.md](./CODEX-IMPLEMENTATION-HANDBOOK.md), [CURRENT-ARCHITECTURE.md](./CURRENT-ARCHITECTURE.md), [DECISIONS.md](./DECISIONS.md), [data/DATA-MODEL.md](./data/DATA-MODEL.md)

## Current objective

Establish a durable architectural, design, and contributor foundation before Daybook resumes feature implementation. The phase converts repository knowledge and the repository audit into maintainable standards without changing application behavior.

## In scope

- Document the intended visual and interaction system.
- Document the repository exactly as it currently works.
- Define implementation standards for contributors and Codex.
- Record the initial architectural decisions that govern the next phases.
- Recommend, but do not implement, React Router migration.
- Define long-term desktop, tablet, and mobile navigation behavior.
- Establish CSS organization and incremental migration policy.
- State the boundary between student and parent experiences.
- Identify the next implementation phase and its prerequisites.

## Out of scope

- New application functionality.
- Runtime refactors or behavior changes.
- React Router installation or route implementation.
- Assignment model or assignment UI implementation.
- Student/parent mode implementation.
- Navigation behavior changes.
- CSS file migration or token cleanup.
- Backend database integration, including Firebase.
- Authentication or authorization.
- Repairing dormant prototype controls.
- Removing, archiving, or rewriting existing feature prototypes.

## Acceptance criteria

The Foundation Phase is complete when:

- [x] `DESIGN-SYSTEM.md` defines design philosophy, foundations, layouts, reusable components, responsiveness, modes, accessibility, and CSS organization.
- [x] `CODEX-IMPLEMENTATION-HANDBOOK.md` defines workflow, architecture/styling/component rules, documentation responsibilities, and a reusable checklist.
- [x] `CURRENT-ARCHITECTURE.md` accurately describes current structure, routing, state, persistence, APIs, data flow, and limitations.
- [x] `FOUNDATION-PHASE.md` defines this phase and its handoff.
- [x] `DECISIONS.md` records initial architectural decisions and routing/navigation recommendations.
- [x] Each foundation document contains Last Updated, Status, Purpose, and Related Documents.
- [x] Current and future behavior are explicitly distinguished.
- [x] Existing prototype features are preserved.
- [x] No runtime behavior is changed.
- [x] The documents are reviewed and accepted as the standard for future work.

## Foundation constraints carried forward

- Assignments, Journal, activity history, Projects, Portfolio, Attendance, Schedule, and Subjects remain distinct concepts.
- New work uses semantic design tokens and the documented responsive system.
- New persistent domains use a replaceable local repository boundary before backend integration.
- Existing features migrate only when touched by approved work.
- Future implementation begins with the smallest usable vertical slice.

## Next phase

The next implementation phase is **Assignment Dashboard MVP**.

Its intended sequence is:

1. Introduce the minimal Assignment model and local repository contract.
2. Add local persistence with safe loading and versioning.
3. Build the student Today dashboard for today's assignments, resources, completion, and daily progress.
4. Build the parent create/edit/delete/date/student/subject/resource/reorder workflow.
5. Validate the complete workflow on desktop and mobile with one family for a real school week.

React Router migration should occur at the beginning of that phase, before new assignment destinations depend on the current screen-string navigation system. Firebase integration remains a later phase after the local workflow and data model are validated.
