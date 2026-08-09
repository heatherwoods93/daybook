# 004 - Today / Daily Assignments

**Last Updated:** 2026-08-08
**Status:** Proposed - depends on Features 002 and 003
**Purpose:** Complete the first practical daily-planning milestone with an assignment-first, mobile-first Today view.
**Related Documents:** [Feature Roadmap](./index.md), [Feature 002](./002-assignment-dashboard.md), [Feature 003](./003-subject-daily-planning.md), [ADR-002 through ADR-004](../DECISIONS.md), [Design System](../DESIGN-SYSTEM.md), [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md)

## Objective

When a parent opens Today, show the active child's actual plans for the current local date, with enough information and completion feedback to run the school day.

This feature replaces the existing project-heavy Today prototype. It does not insert another list beneath that composition.

## Background

Implemented Today currently owns hard-coded Maya-specific Subject/activity arrays, imports Projects directly, and prioritizes Active Projects, Core Subjects, and Recent Activities. It is not child-specific and does not read a dated-plan domain.

Feature 004 redesigns the page around the canonical records created by Feature 003. Existing Today composition is prototype-era UI and must not constrain the new information hierarchy.

## Scope

- Use active child plus the current local calendar date as the Today query.
- Aggregate canonical dated plans across that child's canonical Subjects.
- Display Subject identity, planning text, and an optional resource link directly on each Today card.
- Add or expose a persisted completion state on the canonical Assignment record.
- Derive completed count, total count, and daily progress from visible records.
- Keep completed work visible with a clear non-color-only state.
- Provide calm empty and all-complete states.
- Design mobile first so today's work dominates the first viewport.
- Replace the project-first Today layout rather than preserving it above or around the new list.
- Keep resource opening independent from completion toggling.

## Information hierarchy

1. Active child and human-readable current date.
2. Daily progress summary when plans exist.
3. Today's ordered/grouped Subject-plan cards.
4. Calm empty or completed-day messaging.
5. Secondary navigation only where it supports planning without competing with today's work.

Projects, recent activity, Journal administration, Portfolio, Attendance, AI capture, and planning forms must not compete in the first viewport.

## Architecture notes

- Today reads Feature 003's repository/state and Feature 002's Subject source. It must not copy records into Today-specific state or data files.
- Filter with both active `childId` and exact local `date`.
- Derive Subject label/presentation and all progress values.
- Completion is factual state, not evidence that learning occurred, a grade, a streak, or a Journal entry.
- If completion was omitted from Feature 003, this feature owns the explicit repository/schema migration and its backward-compatible defaults.
- Schedule must not cause a Subject or placeholder card to appear without a dated plan.
- Parent shell routing remains the current experience boundary; a separate student route is not required for this milestone.
- Apply the [Design System](../DESIGN-SYSTEM.md) and [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md) for mobile hierarchy, accessibility, persistence, and validation.

## Implementation notes

1. Confirm the completion and ordering contracts accepted across Features 003-004.
2. Add completion persistence/migration if it is not already part of the record.
3. Implement selectors for active child and current local date.
4. Replace the existing Today composition with the daily-plan hierarchy.
5. Add completion controls, resource actions, progress, and calm empty/completed states.
6. Verify cross-screen consistency: Subject edits and Today completion operate on the same record.
7. Validate mobile first, then tablet/desktop, timezone boundaries, refresh, accessibility, and production build.
8. Update current-state documentation after implementation.

## Out of scope

- Projects or Project cards on the near-term Today workflow.
- Subject or plan creation/editing directly on Today unless separately approved after initial use.
- Future-date browsing, week planning, bulk editing, templates, duplication, recurrence, or rollover.
- Student-mode routes, authentication, or authorization.
- Schedule-fabricated work.
- Automatic Journal, Timeline, Attendance, Project, or Portfolio changes.
- Curriculum sequencing, grades, time tracking, notifications, AI, Firebase, or sync.

## Readiness questions

1. If a Subject has multiple plans for the day, are cards individually completed and ordered, or grouped under one Subject heading with individual completion?
2. What is the default ordering: explicit stored order, Subject overview order, creation order, or another deterministic rule?
3. Is completion a boolean/status only, or must `completedAt` be stored now for later history integration?
4. Should Today expose any parent correction affordance beyond completion and resource opening, or always route edits back to Subject detail?
5. At local midnight, should an already-open Today view update automatically or on reload/navigation for the MVP?

## Success criteria

- Today displays only the active child's canonical plans for the current local date.
- Each card directly shows Subject, plan text, and optional link.
- Completion persists and derived progress updates immediately.
- Subject-planner edits and Today always agree because they share records.
- Zero-plan and all-complete states are calm and nonjudgmental.
- The first mobile viewport prioritizes today's work, with no project-heavy prototype composition above it.

## Validation checklist

- [ ] Active-child switching changes the complete Today dataset.
- [ ] Current date uses the user's local calendar date without UTC drift.
- [ ] Only exact child/date matches appear.
- [ ] Subject presentation is derived from canonical Subject records.
- [ ] Optional resource links are semantic and do not toggle completion.
- [ ] Completion survives refresh and progress is always derived.
- [ ] Empty and all-complete states avoid pressure, failure, or gamification language.
- [ ] No schedule-only, Project, or duplicated Today records appear.
- [ ] Mobile first viewport, tablet/desktop layouts, keyboard, touch, focus, screen-reader names, and progress semantics meet referenced global standards.
- [ ] Relevant tests and production build pass.

## Definition of Done

Feature 004 is done only when Today has been replaced by the active-child/current-date daily-plan view, completion and progress use canonical persisted records, cross-screen consistency and scoped validation pass, and Projects or later planning/backend work have not entered scope.
