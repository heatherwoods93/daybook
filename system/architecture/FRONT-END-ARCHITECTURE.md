# Daybook — Architecture & Design Decisions

> **Status note (2026-08-03):** This file records prototype-era decisions. For the
> current implementation, use `../CURRENT-ARCHITECTURE.md`. For active decisions,
> including the accepted React Router migration, use `../DECISIONS.md`.

This file contains structural, UI, and system-level design decisions.

It defines HOW the system is built, not what the product is or how it is monetized.

---

## Design System

### Decision: Plain CSS with custom properties, no Tailwind or CSS-in-JS
**Why:** Single source of truth in tokens.css. Prevents style drift across components and ensures global consistency without abstraction layers.

---

### Decision: Three-font stack (Fraunces / Crimson Pro / Mulish)
**Why:** Each font has a strict role:
- Fraunces → brand identity only
- Crimson Pro → headings / editorial structure
- Mulish → all UI text for readability

Mixing roles breaks visual hierarchy.

---

### Decision: Semantic class names over component-specific names
**Why:** Enables reusable styling patterns instead of component lock-in.
Changes propagate globally and reduce duplication.

---

### Decision: No streak counters
**Why:** Gaps are normal in homeschool life. Streak systems introduce guilt pressure, which conflicts with product philosophy.

---

## Architecture

### Decision: AppContext for screen routing instead of React Router
**Why:** App is currently a single-page system. React Router introduces unnecessary complexity until deep linking is required.

---

### Decision: AI calls via Netlify Functions (server-side only)
**Why:** Prevents API key exposure. Client-side AI calls are only acceptable in local prototype mode.

---

### Decision: Flat JS data layer before backend persistence
**Why:** Data models are still evolving. Premature backend structure would slow iteration.

---

### Decision: Persistent conversational input is part of Shell layout
**Why:** AI input is a global interaction layer, not screen-specific UI.

It must persist across navigation and maintain context globally.
