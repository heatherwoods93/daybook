# Architectural Decisions

**Last Updated:** 2026-08-03  
**Status:** Active decision log  
**Purpose:** Record durable architectural choices, their context, rationale, and considered alternatives.  
**Related Documents:** [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), [CODEX-IMPLEMENTATION-HANDBOOK.md](./CODEX-IMPLEMENTATION-HANDBOOK.md), [CURRENT-ARCHITECTURE.md](./CURRENT-ARCHITECTURE.md), [FOUNDATION-PHASE.md](./FOUNDATION-PHASE.md), [context/DECISIONS-LOG.md](./context/DECISIONS-LOG.md)

## How to use this log

Add a decision when a choice affects multiple features, establishes a durable boundary, changes a dependency or data source, or rejects a plausible alternative future contributors might otherwise revisit.

Each entry includes:

- **Date:** date accepted or proposed.
- **Status:** Proposed, Accepted, Superseded, or Rejected.
- **Context:** the problem and constraints.
- **Decision:** the chosen direction.
- **Rationale:** why it best serves Daybook.
- **Alternatives considered:** credible alternatives and why they were not selected.

Do not silently rewrite accepted decisions. Add a new entry that supersedes the old one and link both entries. Historical product reasoning may remain in `context/DECISIONS-LOG.md`; this file is the active architectural log.

## ADR-001: Adopt React Router

**Date:** 2026-08-03  
**Status:** Accepted for the next implementation phase

### Context

Daybook currently stores `activeScreen`, `activeProjectId`, and `activeSubjectId` in context. This was appropriate for a small prototype, but the application now has seven screens, nested detail states, three duplicated navigation configurations, and planned student/parent experiences. Refresh, deep links, browser history, route-level boundaries, and directly opening an assignment are not supported.

### Decision

Adopt React Router during the Assignment Dashboard MVP phase before adding assignment destinations. URLs will own navigable location; context will retain ephemeral shell state and active family context where it is not part of the route.

### Rationale

- Enables refreshable and shareable destinations.
- Provides browser back/forward behavior.
- Gives student and parent experiences explicit route boundaries.
- Supports nested project/subject/assignment detail routes.
- Allows one route configuration to drive navigation metadata.
- Avoids extending a prototype routing mechanism that is already at its practical limit.

### Proposed route structure

```text
/
  -> redirect to the appropriate default experience

/student/:studentId/today
/student/:studentId/assignments/:assignmentId

/parent/today
/parent/planner
/parent/assignments/new
/parent/assignments/:assignmentId/edit
/parent/projects
/parent/projects/:projectId
/parent/subjects
/parent/subjects/:subjectId
/parent/attendance
/parent/journal
/parent/portfolio
```

Authentication and authorization are not implied by these paths. Until roles exist, parent/student route groups are experience boundaries, not security boundaries.

### Migration strategy

1. Install React Router and add a top-level browser router.
2. Create a route configuration for existing screens without changing their internal behavior.
3. Introduce shared navigation metadata derived from routes.
4. Replace `setActiveScreen` calls with links/navigation.
5. Convert project and subject detail IDs to route parameters.
6. Preserve child selection temporarily in context, except student routes whose `studentId` is explicit.
7. Add assignment routes only after existing navigation parity is verified.
8. Remove obsolete screen-routing state after all callers migrate.

### Risks

- Existing imperative navigation is spread across layout and screen components.
- Child selection and route student IDs can conflict without a clear precedence rule.
- Project detail currently changes shell layout, which must become route metadata or nested-layout behavior.
- Incorrect ordering could leave navigation partly split between URLs and context.
- Route migration can accidentally broaden scope if combined with screen redesign.

### Implementation order

Implement routing as a narrow structural step at the start of the Assignment Dashboard MVP: existing-route parity first, assignment routes second, visual changes third.

### Alternatives considered

- **Keep context routing:** smallest immediate change, but compounds deep-link, history, duplication, and role-boundary problems.
- **Use hash routing:** easier on some static hosts, but Netlify already supports SPA redirects and clean browser URLs are preferable.
- **Build a custom history layer:** duplicates mature router behavior without product benefit.

## ADR-002: Introduce the Assignment model before Firebase

**Date:** 2026-08-03  
**Status:** Accepted

### Context

There is no Assignment entity. Project goals, planner blocks, and subject completion resemble parts of assignment behavior but represent different concepts. Designing Firebase collections before validating assignment workflows would embed prototype assumptions in a remote schema.

### Decision

Define and exercise a minimal Assignment model and repository contract locally before selecting the final Firebase schema.

### Rationale

The application should validate student/date/subject/title/notes/resource/order/completion behavior with real family use before backend decisions become costly.

### Alternatives considered

- **Model assignments directly in Firebase:** enables sync earlier but couples workflow discovery to backend migration.
- **Reuse project goals:** faster superficially but collapses planned daily work into long-running project structure.
- **Reuse planner blocks:** loses assignment notes, resources, status timestamps, and stable domain identity.

## ADR-003: Preserve Journal as distinct from Assignments

**Date:** 2026-08-03  
**Status:** Accepted

### Context

Assignments describe planned work. Journal content describes or interprets what actually happened. Homeschool days frequently diverge from plans.

### Decision

Assignments and Journal remain separate entities and workflows. Assignment completion may later contribute an event to learning history, but it does not replace or automatically become a Journal entry.

### Rationale

The distinction preserves honest records, supports unplanned learning, and matches Daybook's product philosophy.

### Alternatives considered

- **Treat completed assignments as Journal entries:** creates noisy, administrative Journal content.
- **Use one generic activity entity for both:** reduces model count but obscures planned versus actual meaning.

## ADR-004: Use local persistence before backend integration

**Date:** 2026-08-03  
**Status:** Accepted

### Context

The assignment workflow must become usable quickly, while backend provider, authentication, family ownership, and security rules remain unresolved.

### Decision

Implement the Assignment MVP behind a repository contract using versioned local persistence first. Replace the repository implementation with Firebase only after real-world workflow validation.

### Rationale

Local persistence shortens feedback cycles and separates product validation from distributed-data concerns. A repository contract makes later replacement intentional.

### Alternatives considered

- **In-memory only:** too fragile for real family testing.
- **Firebase first:** introduces authentication, rules, synchronization, and migration before the domain is stable.
- **Continue direct component `localStorage` access:** expedient but couples UI, serialization, and storage behavior.

## ADR-005: Maintain a small number of intentional global CSS files

**Date:** 2026-08-03  
**Status:** Accepted

### Context

Daybook uses plain CSS with strong tokens and several existing global layers. Splitting every primitive into a separate stylesheet would make discovery and consistency harder, while putting all screen styling globally would create collisions.

### Decision

Converge incrementally on four global files—`tokens.css`, `base.css`, `components.css`, and `utilities.css`—while keeping screen-specific CSS colocated. Existing files migrate only when touched.

### Rationale

This balances discoverability, reuse, and feature isolation without a disruptive stylesheet rewrite.

### Alternatives considered

- **One CSS file per small component:** increases fragmentation and duplicate variants.
- **Single global stylesheet:** makes ownership and safe change difficult.
- **CSS-in-JS or utility framework:** adds a new styling paradigm without solving a current product problem.

## ADR-006: Preserve prototype features until actively migrated

**Date:** 2026-08-03  
**Status:** Accepted

### Context

Projects, Journal, Portfolio, AI, Attendance, Schedule, Subjects, and responsive layouts contain valuable design and implementation work but vary in completeness.

### Decision

Do not delete or broadly refactor prototype features merely because they are outside the current MVP. Preserve them, label their current status, and migrate them only as approved work touches their domain.

### Rationale

This protects useful product exploration, avoids expanding MVP scope, and reduces regression risk.

### Alternatives considered

- **Remove non-MVP features:** simplifies the surface temporarily but discards validated ideas and working local functionality.
- **Stabilize every feature before assignments:** delays the core family use case.
- **Refactor all prototypes into a new architecture immediately:** creates high-risk work without user-value validation.

## ADR-007: Long-term responsive navigation model

**Date:** 2026-08-03  
**Status:** Accepted

### Context

The current shell already has a sidebar, drawer, and bottom navigation, but navigation configuration is duplicated and mobile bottom navigation is not fixed. Tablet and mobile have different primary-navigation needs.

### Decision

- **Desktop (1100px+):** persistent sidebar.
- **Tablet (768–1099px):** hamburger menu and slide-out drawer; no bottom navigation.
- **Mobile (<768px):** hamburger/drawer for all destinations plus fixed bottom navigation for three to five primary destinations.
- The sidebar is removed from layout below desktop and never reserves mobile width.
- All navigation surfaces derive from one route/navigation configuration.

### Rationale

The pattern preserves desktop efficiency, gives tablet sufficient content width, and provides immediate mobile access to high-frequency destinations without crowding every destination into tabs.

### Risks and implementation notes

- Fixed bottom navigation requires content safe-area padding and keyboard testing.
- Parent and student modes may require different primary destination subsets.
- Drawer focus management and background isolation must be corrected as part of implementation.
- Route changes should close the drawer and restore or move focus appropriately.

### Alternatives considered

- **Persistent sidebar on tablet:** consumes too much content width.
- **Bottom navigation on tablet:** unnecessary duplication where a visible menu trigger is sufficient.
- **Drawer-only mobile navigation:** makes frequent student destinations slower to reach.
- **Every destination in bottom navigation:** produces cramped labels and weak hierarchy.

