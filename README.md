# Daybook

**A personal homeschool assistant. Not another planner to fill in.**

Daybook handles the record-keeping so you can focus on actually teaching
your kids. Tell it what happened — a field trip, a sick week, a deep
dive into Ancient Rome — and it takes care of logging, tagging, tracking,
and filing. The planner is the output. The conversation is the interface.

Built by a homeschool parent. Designed for how homeschool families
actually live — including the complicated weeks, the neurodivergent
brains, the PCS moves, and the days when everything goes sideways.

Zero pressure. Zero judgment. Zero streaks.

---

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

---

## System Guidance (Do Not Confuse With Code Structure)

These files define product behavior and philosophy:

- PRODUCT.md — what Daybook is (product philosophy & scope)
- VOICE.md — how Daybook sounds in UI text
- DECISIONS.md — historical reasoning behind choices

Note: These are not code instructions. They define constraints, not implementation.

---

## Project Structure

```
src/
├── styles/
│   ├── tokens.css        ← ALL design tokens — edit here only
│   ├── reset.css         ← Browser normalisation
│   ├── typography.css    ← Type scale and semantic text classes
│   ├── components.css    ← Base UI classes (.button, .card, etc.)
│   └── utilities.css     ← Layout helpers
│
├── context/
│   └── AppContext.jsx     ← Global state: active screen, active child
│
├── data/                 ← Seed data (migrates to Supabase later)
│
└── components/
    ├── layout/
    │   ├── Shell.jsx
    │   ├── Sidebar.jsx
    │   ├── ChildSwitcher.jsx
    │   ├── NavMenu.jsx
    │   ├── TopBar.jsx
    │   └── ConversationalInput.jsx  ← persistent AI bar (coming)
    │
    └── screens/
        ├── Today/
        ├── Journal/
        ├── Planner/
        ├── Subjects/
        ├── Attendance/
        ├── Portfolio/
        └── Resources/    ← community resource library (coming)
```

---

## Design System Rules

**Never hardcode a value in a component.**
Every color, font, radius, shadow, spacing value lives in tokens.css.

### Class naming
- Base: `.button` `.card` `.tag` `.badge` `.input` `.avatar`
- Modifiers: `.button--primary` `.card--done` `.tag--sage`
- Text: `.text-primary` `.text-secondary` `.text-muted` `.text-inverse`
- Headings: `.heading-xl` `.heading-lg` `.heading-md` `.heading-sm`

### Fonts (locked — see DECISIONS.md)
| Font | Use |
|---|---|
| Fraunces BlackItalic | Logo + large display numbers only |
| Crimson Pro | Headings, page titles, card names |
| Mulish | All UI text |

### Adding a new screen
1. Create `src/components/screens/Name/Name.jsx` + `Name.css`
2. Add to `SCREENS` map in `Shell.jsx`
3. Add to `SCREEN_META` in `Shell.jsx`
4. Add to `NAV_GROUPS` in `NavMenu.jsx`

---

## Tech Stack
- React 18 + Vite 5
- Plain CSS with custom properties (no Tailwind, no CSS-in-JS)
- Anthropic API — client-side in dev, Netlify Functions in production
- Netlify hosting
- Supabase — database, storage, auth (coming)
