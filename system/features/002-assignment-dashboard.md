# 002 - Child-Specific Subjects

**Last Updated:** 2026-08-14
**Status:** In Progress - awaiting Netlify Branch Deploy testing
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

## Implementation outcome

Implementation completed locally on 2026-08-14. Feature 002 introduced a focused `SubjectsProvider` and versioned local repository, migrated useful Maya seeds to globally unique opaque IDs, and made the active-child overview and detail page read the same canonical records. Parents can add Subjects, edit basic identity, archive from the active list, and select usual weekdays. Eli and Nora retain calm configurable empty states. Legacy slug routes redirect to canonical opaque-ID routes. Feature acceptance remains pending required Netlify Branch Deploy testing on a physical device.

## Scope

- Establish one canonical Subject source of truth used by overview, detail, and later consumers.
- Associate every Subject with exactly one configured child through an explicit `childId`.
- Filter the Subjects overview by the active child.
- Render the active child's Subjects as semantic, keyboard-operable cards/links.
- Preserve refreshable Subject detail navigation and recover safely when a Subject does not belong to the active child.
- Replace the lesson-heavy detail prototype with an intentionally simple Subject identity/planning foundation.
- Let a parent add a Subject for the active child, edit its basic identity, and archive it so it leaves the active list without normal hard deletion.
- Let a parent edit a Subject's usual school days through a simple weekday selection on the Subject detail page.
- Provide a calm empty state with an add-Subject action; children do not require elaborate starter Subjects.
- Persist Subject identity, child ownership, archive state, and usual days locally behind a replaceable repository boundary.
- Keep archive handling minimal: safe removal from the active list is required, but archive browsing, restoration, and management UI are not.
- Define migration/normalization from current seeds without creating duplicate Subject stores.

## Candidate Subject shape

The minimal stored direction is:

```js
{
  id: "subject_<opaque-id>",
  childId: "maya",
  name: "Algebra I",
  colorKey: "math",
  emoji: "...",
  usualDays: ["monday", "tuesday", "wednesday", "thursday"],
  archivedAt: null
}
```

`id` is a globally unique opaque identifier and is never derived from a Subject name or route slug. Children may independently have Subjects with the same human-readable name. `archivedAt` is `null` for an active Subject and an ISO timestamp when archived; active Subject queries exclude archived records.

Only basic identity and planning-essential presentation belong here. A generic description/About field is not included. Existing curriculum, lesson progress, `currentLesson`, and daily `done` fields must not silently become requirements. If retained for prototype compatibility, document them as legacy/noncanonical rather than extending their use.

Schedule and dated plans remain separate concepts. `usualDays` assists the parent; it neither creates plans nor causes work to appear on Today.

## Architecture notes

- Feature 001 is complete and its routes are the baseline.
- Use one Subject repository/state boundary. Components must not directly maintain competing seed, context, and storage copies.
- Child filtering must be enforced in domain selectors and detail lookup, not only visually.
- The active child remains shell context under the current routing decision. A Subject detail opened after switching children must never show another child's record.
- Subject IDs are globally unique and opaque. Detail lookup must also verify active-child ownership even though IDs are globally unique.
- Archive is the normal removal operation. Do not expose hard deletion as the routine parent action, and do not build a general archive-management surface in this feature.
- Local persistence must be versioned and replaceable in accordance with the [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md).
- Do not extend general `AppContext` with a growing Subject domain by default; follow the [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md).
- Follow the [Design System](../DESIGN-SYSTEM.md) for card semantics, responsive behavior, controls, empty states, and accessibility rather than duplicating those rules here.

## Implementation notes

1. Finalize the minimal Subject validation and normalization rules around the accepted shape.
2. Select the canonical Subject source and migration path from useful existing `SUBJECTS_BY_CHILD` seeds.
3. Implement the focused repository/state boundary and child-scoped active/archive selectors.
4. Update the overview and detail route to use that source.
5. Add Subject creation, basic-identity editing, archive removal, and weekday selection.
6. Remove or clearly retire lesson-oriented placeholder behavior from the initial detail experience without deleting unrelated prototype data unnecessarily.
7. Validate switching children, direct loads, refresh, empty states, CRUD/archive behavior, weekday editing, and persistence.
8. Update current-state and data-model documentation only after implementation.

## Out of scope

- Dated plans or Assignment CRUD.
- Today redesign, completion, or daily progress.
- Projects or Project child-scoping.
- Project/Assignment relationships.
- Curriculum sequencing, standards, courses, units, lesson systems, grades, or progress tracking.
- Resource libraries, attachments, multiple links, or a full Subject information architecture.
- Generic Subject descriptions/About fields.
- Week/bulk planning, templates, duplication, or recurrence.
- Journal, Timeline, Portfolio, AI workflows, Firebase, authentication, or sync.

## Accepted product decisions

- Feature 002 includes minimal Subject CRUD: add, edit basic identity, and archive/remove from the active list.
- Archive is the normal removal behavior. Full archive management and hard-delete UI are deferred.
- Every Subject has a globally unique opaque ID independent of its name; matching names across children are valid.
- Usual days are editable through simple weekday selection and remain advisory schedule data.
- Schedule does not generate dated plans or populate Today.
- CRUD plus a calm empty state is sufficient for children without starter Subjects; useful minimal seeds may remain.
- The Subject page has no generic freeform description/About field in this feature.
- Dated planning text and optional resource links begin in Feature 003.

## Success criteria

- Switching the active child immediately shows only that child's Subjects.
- A Subject card opens the matching Subject detail and supports direct load/refresh.
- Invalid or cross-child Subject access recovers without displaying another child's data.
- Overview and detail read the same canonical Subject records.
- A parent can add, edit, and archive Subjects without editing source files.
- Archived Subjects leave the active list without normal hard deletion.
- Weekday selection persists and expresses usual days only; it does not generate dated work.
- The Subject detail remains a lightweight planning foundation rather than a curriculum-management screen.
- A child with no Subjects receives a calm empty state and can have Subjects added independently.

## Validation checklist

- [x] Canonical Subject records have explicit child ownership.
- [x] No duplicate mutable Subject source remains in active use.
- [x] Active-child switching, deep links, history, and refresh behave correctly.
- [x] Cross-child and unknown IDs recover safely.
- [x] Empty Subjects state is calm and actionable only when an action exists.
- [x] Subject cards use semantic navigation and work by keyboard and touch.
- [x] Add and basic-identity edits persist for the correct child.
- [x] Archive removes a Subject from the active list without routine hard deletion.
- [x] Globally unique IDs remain stable across rename, archive, refresh, and routing.
- [x] Different children may retain Subjects with the same display name without collision.
- [x] Weekday-selection changes persist.
- [x] Schedule never fabricates dated plans.
- [x] Existing routes and unrelated prototype features remain intact.
- [x] Production build and scoped browser validation pass.

### Validation record

- Focused Subject repository checks and the production build passed on 2026-08-14; the build retains the existing large NLP chunk warning.
- Browser validation covered Maya starter Subjects, Eli empty state, Subject creation, opaque-ID routing, rename, weekday selection, refresh persistence, cross-child route recovery, two-step archive, archived persistence, and a 390px mobile viewport.
- The browser reported no console warnings/errors during the scoped workflow and no horizontal overflow at the mobile viewport.

### Branch Deploy acceptance checklist

- [ ] Netlify Branch Deploy completes successfully for the latest `feature/child-specific-subjects` commit.
- [ ] Physical-device testing confirms child switching shows only the selected child's active Subjects.
- [ ] Add, identity edit, weekday selection, refresh persistence, and two-step archive work on the deployed site.
- [ ] Direct loading and refreshing an opaque-ID Subject detail URL succeeds through Netlify routing.
- [ ] Mobile cards, forms, weekday controls, and archive confirmation remain usable without horizontal overflow or bottom-navigation obstruction.
- [ ] No browser console errors or unexpected storage warnings occur during the deployed workflow.
- [ ] Any discovered fix is committed and pushed on this feature branch, then retested on the updated Branch Deploy.

## Definition of Done

Feature 002 is done only when one persistent child-scoped Subject source drives overview and detail; add, basic-identity edit, archive, empty-state, and weekday-selection workflows pass validation; current-state documentation reflects only implemented changes; and no dated planning, Today redesign, Project work, curriculum system, or backend work has entered scope.
