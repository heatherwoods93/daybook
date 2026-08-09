# 003 - Subject Daily Planning

**Last Updated:** 2026-08-08
**Status:** Proposed - depends on Feature 002 and product review
**Purpose:** Let a parent plan dated work from inside a child's Subject page.
**Related Documents:** [Feature Roadmap](./index.md), [Feature 002](./002-assignment-dashboard.md), [Feature 004](./004-today-daily-assignments.md), [ADR-002 through ADR-004](../DECISIONS.md), [Design System](../DESIGN-SYSTEM.md), [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md)

## Objective

Provide the smallest useful dated Subject planner: a parent opens one child's Subject, records what is planned for a local calendar date, and can later revise or remove it.

The experience should feel like planning the Subject, not operating a generic task manager. Internally, the canonical record may be named Assignment in keeping with accepted architectural decisions.

## Scope

- Introduce one minimal dated-plan/Assignment model tied to `childId` and `subjectId`.
- Store a local calendar date, required planning text, and one optional HTTP(S) resource URL.
- Add ordering and status/completion fields only if the accepted Feature 004 contract requires them to be present from model inception.
- Persist records locally behind a narrow, versioned, replaceable Assignment repository.
- Create, edit, and delete plans from the Subject detail page.
- Show a simple chronological or grouped view of that Subject's dated/upcoming plans.
- Preserve entered values and surface validation/storage errors calmly.
- Ensure all queries constrain both child and Subject ownership.
- Make the records consumable by Feature 004 without copying or transforming them into a second Today store.

## Candidate dated-plan shape

```js
{
  id: "assignment_<opaque-id>",
  childId: "maya",
  subjectId: "subject_<opaque-id>",
  date: "2026-08-10",
  text: "Complete lesson 47 and check odd-numbered problems.",
  resourceUrl: "https://example.com/lesson-47"
}
```

Dates use local-calendar `YYYY-MM-DD` values and must not be derived through UTC conversion. Display labels and Subject presentation are derived. The accepted implementation may retain `studentId`, `title`, or `notes` naming from the Assignment domain, but the UI language and form hierarchy must remain Subject-planning oriented.

## Architecture notes

- Feature 002's canonical child-scoped Subjects are the prerequisite.
- Follow ADR-002 and ADR-004: define the minimal Assignment behavior locally before Firebase and keep persistence replaceable.
- The Subject planner and Today must read the same records. Do not store Today cards, daily counts, Subject names/colors, or formatted dates.
- Schedule is advisory only. It may help choose dates but cannot auto-create records.
- Do not reuse Project goals, planner blocks, lessons, or Subject `done` state as dated plans.
- Keep persistence and domain operations outside UI components and general shell context.

## Implementation notes

1. Resolve the readiness questions and finalize the record/repository contract shared with Feature 004.
2. Implement validation, normalization, serialization, schema versioning, and defensive reads.
3. Expose child/Subject/date selectors and CRUD operations through a focused state boundary only where reactive sharing requires it.
4. Add the lightweight planner to Subject detail.
5. Verify CRUD, filtering, chronological presentation, refresh persistence, invalid URLs, and storage failure behavior.
6. Update current-state and data-model documentation after implementation.

## Out of scope

- Today UI, completion controls, or progress presentation.
- Generic Assignment collection routes or a separate parent Assignment Editor.
- Week/bulk planning, drag-and-drop planning, recurrence, rollover, templates, or duplication.
- Multiple links, attachments, durations, time estimates, grades, rubrics, subtasks, or notifications.
- Schedule-generated work.
- Curriculum/lesson sequencing or a separate Info/Assignments/Resources Subject architecture.
- Projects, Project relationships, Journal, Timeline, Portfolio, AI, Firebase, authentication, or sync.

## Readiness questions

1. Does the first planner allow one plan per Subject/date or multiple independently ordered entries?
2. Is planning text one required field, or are a short title and optional notes separately necessary? Prefer one field unless observed workflow requires two.
3. Does completion/status belong in the initial stored model for forward compatibility, or should Feature 004 introduce it with an explicit schema migration?
4. If multiple entries are allowed, is explicit manual ordering required in Feature 003 or can deterministic creation order suffice until Feature 004?
5. Which dated range appears initially on Subject detail: upcoming only, a bounded recent/upcoming window, or all records with simple date grouping?
6. What delete confirmation or recovery behavior is appropriate for local-only plans?

## Success criteria

- A parent can create, edit, and delete a dated plan without leaving the relevant child's Subject page.
- The record stores child, Subject, local date, text, and optional URL with defined validation.
- Plans survive refresh and are isolated by child and Subject.
- The planner clearly distinguishes usual schedule from actual dated work.
- No second Today-specific representation is created.
- The interface remains deliberately lightweight.

## Validation checklist

- [ ] Required ownership/date/text fields reject invalid records.
- [ ] Subject ownership is checked against the child.
- [ ] Local dates remain stable across timezone boundaries.
- [ ] Optional URLs accept only the agreed empty or HTTP(S) forms.
- [ ] CRUD persists across refresh.
- [ ] Missing, malformed, older, or unwritable storage fails safely.
- [ ] Child switching never exposes another child's plans.
- [ ] Schedule changes do not create or delete plans.
- [ ] Keyboard, touch, labels, focus, errors, and responsive layout meet referenced global standards.
- [ ] Relevant tests and production build pass.

## Definition of Done

Feature 003 is done only when the minimal model and repository contract are accepted, Subject-based CRUD is useful and persistent, the same records are ready for Feature 004 consumption, all scoped validation passes, and no Today redesign or later planning improvements have entered scope.
