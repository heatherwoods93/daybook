# Tagging System — Behavior

Daybook uses a lightweight, non-AI tagging system to add structure
to activity entries.

Tags are generated automatically and require no user management.

---

## Purpose

Tags exist to:
- support filtering and grouping
- improve AI input quality
- detect patterns (e.g., projects)

Tags are not the primary interface for the user.

---

## Tag Categories

### Action
What happened.
Examples: watched, read, built, wrote

---

### Domain
Area of learning.
Examples: math, science, history, language

---

### Format
How it happened.
Examples: video, book, experiment, game

---

### Signals (internal only)
Pattern indicators.
Examples: repetition, project candidate

---

## User Interaction

Users can:
- edit the activity text (primary method of correction)
- dismiss individual tags (optional, lightweight)

There is no tag management UI.

---

## Core Principle

Text is the source of truth. Tags are a reflection.

Editing the text updates the tags automatically.

---

## Guardrails

- Tags are optional and non-blocking
- The system should prefer under-tagging over incorrect tagging
- No more than 2–3 tags should be surfaced at once
- Tags should never require user validation

---

## Anti-Overreach Rule

If the system is uncertain, it should assign no tag rather than guess.

Incorrect structure increases mental load more than missing structure.

----------------------

## Activity Logging Slice (Current Implementation)

The first functional slice of Daybook is basic activity logging:

- The user enters free text
- The system creates an activity event immediately
- Lightweight non-AI tags are derived from the text
- Editing the text recalculates tags

### Visible vs Internal Tags

The tagging system distinguishes between internal signals and visible tags.

- Action keywords (e.g. watched, built, read) may be used internally
- These should not always be shown as user-facing tags

Visible tags should focus on:
- domains (science, math, reading)
- formats (video, book, experiment, game)

Tags exist to support recall and grouping, not to describe every action.

### Guiding Rule

Prefer fewer, more meaningful tags over complete but noisy tagging.

If a tag does not add clarity for the parent, it should not be shown.