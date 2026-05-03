# Daybook — Development Handoff Guide

---

## What Daybook Is

A personal homeschool assistant — not a planner the parent fills in.
The AI handles record-keeping. The parent describes what happened.
The planner is the output. The conversation is the interface.

**Core philosophy:** Zero pressure. Zero judgment. Zero streaks.
The app never asks for anything. It only offers.
Read PRODUCT.md, VOICE.md, and DECISIONS.md before building anything.

---

## Current State

A fully structured React + Vite scaffold. All screens are built as
working prototypes with seed data. The design system is locked and
documented. No database yet — all data is flat JS files.

**The app runs with:** `npm install && npm run dev`

---

## Tech Stack

- React 18 + Vite 5
- Plain CSS with custom properties (no Tailwind, no CSS-in-JS)
- Anthropic API (claude-sonnet-4) — client-side in dev only
- Netlify — hosting + serverless functions (AI calls move here before launch)
- Supabase — database, storage, auth (not yet wired up)

---

## Design System — The Rules

**Single source of truth:** `src/styles/tokens.css`
Never hardcode a color, font, radius, shadow, or spacing value in a component.
Always use a token. If a token doesn't exist for what you need, add it to tokens.css first.

**Font stack (locked — do not change):**
- `--font-brand` — Fraunces BlackItalic — logo wordmark and large display numbers ONLY
- `--font-display` — Crimson Pro — page titles, card names, headings
- `--font-ui` — Mulish — all UI text, labels, buttons, inputs, body copy

**Class naming convention:**
- Base classes: `.button` `.card` `.tag` `.badge` `.input` `.avatar`
- Modifiers: `.button--primary` `.button--ghost` `.card--done` `.card--interactive`
- Text: `.text-primary` `.text-secondary` `.text-muted` `.text-inverse`
- Headings: `.heading-xl` `.heading-lg` `.heading-md` `.heading-sm`
- Never create component-specific names like `.journal-submit-button` or `.subject-card-title`
- If a style applies to more than one place, it's a base class

**Palette (locked):**
- Background: `--color-old-lace` (#f8f3e7)
- Sidebar: `--color-mocha` (#472d30)
- Primary action: `--color-coral` (#e26d5c)
- Done/complete: `--color-dry-sage` (#c9cba3)
- Active nav: `--color-tangerine` (#f1a782)
- Logo text: `--color-soft-peach` (#ffe1a8)

---

## File Structure

```
src/
├── styles/
│   ├── tokens.css        ← ALL design tokens
│   ├── reset.css         ← Browser normalisation
│   ├── typography.css    ← Type scale + semantic text classes
│   ├── components.css    ← Base UI classes
│   └── utilities.css     ← Layout helpers
│
├── context/
│   └── AppContext.jsx    ← activeScreen, activeChildId, activeChild
│
├── data/                 ← Seed data (flat JS, migrates to Supabase later)
│   ├── children.js       ← Child profiles with id, name, grade, color
│   ├── subjects.js       ← Subjects + lessons keyed by child id
│   ├── schedule.js       ← Today's schedule + week planner data
│   └── entries.js        ← Journal and portfolio entries
│
└── components/
    ├── layout/
    │   ├── Shell.jsx           ← Outermost wrapper, SCREENS map, screen routing
    │   ├── Sidebar.jsx         ← Sidebar container
    │   ├── ChildSwitcher.jsx   ← Child selector — updates AppContext
    │   ├── NavMenu.jsx         ← Nav — NAV_GROUPS array, updates AppContext
    │   ├── TopBar.jsx          ← Title + action buttons
    │   └── [ConversationalInput.jsx]  ← NEXT TO BUILD
    │
    └── screens/
        ├── Today/
        │   ├── Today.jsx             ← Dashboard, composes sub-components
        │   ├── SubjectCard.jsx       ← Single subject card with check-off
        │   ├── ProgressStrip.jsx     ← Progress bar strip
        │   ├── ScheduleWidget.jsx    ← Today's schedule list
        │   └── AttendanceWidget.jsx  ← Mini attendance calendar
        ├── Journal/
        │   ├── Journal.jsx           ← Screen wrapper
        │   ├── JournalInput.jsx      ← AI-powered input box + chip selectors
        │   ├── AIResult.jsx          ← AI response display
        │   └── EntryCard.jsx         ← Past entry card
        ├── Planner/
        │   ├── Planner.jsx
        │   ├── UnitBanner.jsx        ← Active unit study dark banner
        │   └── WeekGrid.jsx          ← 5-day grid (also has DayColumn + LessonBlock)
        ├── Subjects/
        │   ├── Subjects.jsx          ← Grid view + local state for detail toggle
        │   └── SubjectDetail.jsx     ← Lesson list view (also has LessonItem)
        ├── Attendance/
        │   ├── Attendance.jsx
        │   ├── AttendanceCalendar.jsx
        │   └── StatCard.jsx
        └── Portfolio/
            ├── Portfolio.jsx
            └── PortfolioEntry.jsx
```

---

## Adding a New Screen

1. Create `src/components/screens/Name/Name.jsx` + `Name.css`
2. Add to `SCREENS` map in `Shell.jsx`
3. Add to `SCREEN_META` in `Shell.jsx`
4. Add to `NAV_GROUPS` in `NavMenu.jsx`

---

## Current Navigation Structure

```
Planner group:
  Today → 'today'
  Weekly Plan → 'planner'
  Subjects → 'subjects'
  Attendance → 'attendance'

Journal group:
  Log a Day → 'journal'
  Portfolio → 'portfolio'
```

Resources section is planned — not yet in nav.

---

## What's Built vs What's Next

### Built (working prototypes with seed data)
- All 6 screens with full UI
- Sidebar with child switcher and navigation
- Subject check-off with progress tracking
- AI journal feature (calls Anthropic API, graceful fallback)
- Attendance calendar with dot states
- Planner week grid with A/B rotation and unit study banner
- Subject detail with lesson list
- Portfolio entries

### Next to build (in priority order)

**1. ConversationalInput.jsx** — THE priority
A persistent input bar at the bottom of every screen.
Always accessible regardless of active screen.
Takes natural language → maps to app actions.
This is the feature that makes Daybook feel different from day one.
Lives in Shell.jsx alongside Sidebar and TopBar.

**2. Intent parser**
The AI layer that interprets natural language and returns structured actions.
"We did math and science today" → check off those subjects, log attendance.
"Skip writing this week" → reschedule writing blocks.
"We went to the zoo for 3 hours" → create journal entry, log attendance.

**3. Welcome back flow**
Zero-pressure backlog reconstruction after a gap.
Quick-select options: Holiday / Sick week / Mental health week /
We went deep on one thing / Tell me more...
Placeholder: "we hyperfocused on sharks all week"
NO guilt language. NO "you haven't logged in X days."

**4. Conversational onboarding**
Replace setup wizard with a single conversation.
"Tell me about your family" → builds child profiles, subjects, schedule.

**5. Resources screen**
Community resource library. Always free. Searchable.
Filters: type, age range, subject, style, format.
No engagement metrics. No likes or share counts.

**6. Netlify function for AI calls**
Required before any public release. Currently client-side (dev only).
Move to /netlify/functions/find-learning.js reading from env vars.

**7. Supabase integration**
Auth, database, storage. Migrate seed data to real persistence.

**8. Transcript generation**
First Plus feature. Live, always current, PDF export.

---

## Voice Rules (summary — full guide in VOICE.md)

The app never asks for anything. It only offers.
It never implies the parent is behind, failing, or forgetting.

Never use: reminder, don't forget, stay on track, behind, incomplete,
"you haven't...", gentle nudge, must/should/need to, streaks.

Notifications are "ambient offers" — easy to ignore, zero social cost.
Empty states are possibilities, not absences.
Confirmations are brief, factual, mention what happened, move on.

---

## Business Model (context for feature decisions)

**Free — always, no child limit:**
Core planning, AI logging, attendance, basic portfolio, 1 school year,
community resources.

**Daybook Plus (~$65/year):**
Transcript generation, file/photo uploads, multi-year history,
platform integrations, AI curriculum planning, portfolio PDF export.

**Military discount: 40% off Plus, always.**

AI API cost per active free user: ~$0.10/month.
Infrastructure: ~$0/month until meaningful scale (Netlify + Supabase free tiers).
Profitable at ~5% Plus conversion rate.

---

## Key Decisions (full reasoning in DECISIONS.md)

- Plain CSS over Tailwind — single source of truth in tokens.css
- AppContext over React Router — sufficient for current needs, migrate later
- Flat JS data over database — shape first, then migrate
- Unlimited children on free tier — never punish larger families
- No streak counters ever — punish gaps, anti-Daybook
- AI calls server-side in production — never expose API key client-side
- Community Resources always free — contribution is the value

---

## The One Question

When deciding whether to build something or how to word something:

**Does this make the parent's life lighter, or does it add weight?**

If it adds weight — don't build it, or redesign until it doesn't.
