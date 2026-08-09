# 002 - Child-Specific Subjects

**Last Updated:** 2026-08-08
**Status:** Proposed - product review required before Ready
**Purpose:** Establish genuinely child-specific Subjects and the minimal overview/detail foundation for daily planning.
**Supersedes:** The former oversized "Assignment Dashboard MVP" plan. Its dated planning and Today responsibilities now belong to [Feature 003](./003-subject-daily-planning.md) and [Feature 004](./004-today-daily-assignments.md).
**Related Documents:** [Feature Roadmap](./index.md), [Feature 001](./001-router-and-shell.md), [Feature 003](./003-subject-daily-planning.md), [Current Architecture](../CURRENT-ARCHITECTURE.md), [Architectural Decisions](../DECISIONS.md), [Design System](../DESIGN-SYSTEM.md), [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md)

## Objective

Give each child their own Subject collection and make Subjects the parent-facing entry point for planning, without prematurely building curriculum management.

## Background

The implemented Subjects screen already filters the imported `SUBJECTS_BY_CHILD` seed object by active child and routes cards to `/parent/subjects/:subjectId`. It is not yet a reliable domain foundation:

- only Maya has seeded Subjects;
- the screen reads imported seed data while `AppContext` owns a separate mutable copy;
- the detail page presents prototype lessons/readings and placeholder controls;
- Subject records mix identity with curriculum progress and a daily `done` flag;
- no Subject persistence or schedule model exists;
- Subject IDs are only unique within the selected child's array in current usage, while the URL contains no child ID.

This feature stabilizes the smallest Subject boundary needed by later dated planning. It does not introduce dated plans.

## Scope

- Establish one canonical Subject source of truth used by overview, detail, and later consumers.
- Associate every Subject with exactly one configured child through an explicit `childId` (or consistently named equivalent accepted during review).
- Filter the Subjects overview by the active child.
- Render the active child's Subjects as semantic, keyboard-operable cards/links.
- Preserve refreshable Subject detail navigation and recover safely when a Subject does not belong to the active child.
- Replace the lesson-heavy detail prototype with an intentionally simple Subject identity/planning foundation.
- Represent usual school days on the Subject if schedule editing is accepted for this feature.
- Provide calm empty behavior for a child with no Subjects.
- Add replaceable local persistence only if editable Subject or schedule behavior is included in the accepted scope.
- Define migration/normalization from current seeds without creating duplicate Subject stores.

## Candidate Subject shape

The final shape must be accepted before Ready. A minimal direction is:

```js
{
  id: "subject_<opaque-id>",
  childId: "maya",
  name: "Algebra I",
  colorKey: "math",
  emoji: "...",
  usualDays: ["monday", "tuesday", "wednesday", "thursday"]
}
```

Only identity and planning-essential presentation belong here. Existing curriculum, lesson progress, `currentLesson`, and daily `done` fields must not silently become requirements. If retained for prototype compatibility, document them as legacy/noncanonical rather than extending their use.

Schedule and dated plans remain separate concepts. `usualDays` assists the parent; it neither creates plans nor causes work to appear on Today.

## Architecture notes

- Feature 001 is complete and its routes are the baseline.
- Use one Subject repository/state boundary if Subjects become editable. Components must not directly maintain competing seed, context, and storage copies.
- Child filtering must be enforced in domain selectors and detail lookup, not only visually.
- The active child remains shell context under the current routing decision. A Subject detail opened after switching children must never show another child's record.
- Resolve whether IDs are globally unique or child-scoped before implementation. Globally unique opaque IDs fit the existing route most cleanly.
- Do not extend general `AppContext` with a growing Subject domain by default; follow the [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md).
- Follow the [Design System](../DESIGN-SYSTEM.md) for card semantics, responsive behavior, controls, empty states, and accessibility rather than duplicating those rules here.

## Implementation notes

1. Accept the readiness decisions below and finalize the minimal Subject shape.
2. Select the canonical Subject source and migration path from `SUBJECTS_BY_CHILD`.
3. Implement child-scoped selectors and, only if needed, a focused repository/state boundary.
4. Update the overview and detail route to use that source.
5. Add accepted Subject/schedule editing behavior, if any.
6. Remove or clearly retire lesson-oriented placeholder behavior from the initial detail experience without deleting unrelated prototype data unnecessarily.
7. Validate switching children, direct loads, refresh, empty states, and persistence when applicable.
8. Update current-state and data-model documentation only after implementation.

## Out of scope

- Dated plans or Assignment CRUD.
- Today redesign, completion, or daily progress.
- Projects or Project child-scoping.
- Project/Assignment relationships.
- Curriculum sequencing, standards, courses, units, lesson systems, grades, or progress tracking.
- Resource libraries, attachments, multiple links, or a full Subject information architecture.
- Week/bulk planning, templates, duplication, or recurrence.
- Journal, Timeline, Portfolio, AI workflows, Firebase, authentication, or sync.

## Readiness questions

These require product review before this feature can be marked Ready:

1. **Subject CRUD:** Must Feature 002 let parents create, rename, recolor, and archive/delete Subjects, or may it begin with configured child-specific seeds? If seeds are acceptable, define how Eli and Nora receive useful configuration without fabricating product data.
2. **Schedule editing UX:** Is `usualDays` edited directly on the Subject detail page, through a compact weekday control, or deferred while the model field is seeded/configured?
3. **First-page information:** Beyond name, visual identity, and usual days, is any freeform Subject description/note required now? Curriculum metadata and resource management should remain deferred unless explicitly accepted.
4. **Identity/migration:** Should Subject IDs become globally unique opaque IDs now, and how should current stable slugs migrate without breaking detail links?
5. **Removal semantics:** If CRUD is included, is a Subject archived or hard-deleted, and what future safeguard is expected once dated plans reference it? Feature 002 must not prebuild that relationship, but its behavior should not force data loss later.

## Success criteria

- Switching the active child immediately shows only that child's Subjects.
- A Subject card opens the matching Subject detail and supports direct load/refresh.
- Invalid or cross-child Subject access recovers without displaying another child's data.
- Overview and detail read the same canonical Subject records.
- Schedule, if included, expresses usual days only and does not generate dated work.
- The Subject detail remains a lightweight planning foundation rather than a curriculum-management screen.
- Eli/Nora empty or configured states are deliberate and usable according to the accepted CRUD decision.

## Validation checklist

- [ ] Canonical Subject records have explicit child ownership.
- [ ] No duplicate mutable Subject source remains in active use.
- [ ] Active-child switching, deep links, history, and refresh behave correctly.
- [ ] Cross-child and unknown IDs recover safely.
- [ ] Empty Subjects state is calm and actionable only when an action exists.
- [ ] Subject cards use semantic navigation and work by keyboard and touch.
- [ ] Schedule changes persist if editing is in scope.
- [ ] Schedule never fabricates dated plans.
- [ ] Existing routes and unrelated prototype features remain intact.
- [ ] Relevant tests and production build pass.

## Definition of Done

Feature 002 is done only when its readiness questions are accepted, one child-scoped Subject source drives overview and detail, scoped behavior and validation pass, current-state documentation reflects only implemented changes, and no dated planning, Today redesign, Project work, or backend work has entered scope.
