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

- `system/vision/PRODUCT.md` — what Daybook is (product philosophy and scope)
- `system/vision/UI-VOICE.md` — how Daybook sounds in UI text
- `system/DESIGN-SYSTEM.md` — visual, responsive, component, and accessibility standards
- `system/CODEX-IMPLEMENTATION-HANDBOOK.md` — required implementation workflow
- `system/CURRENT-ARCHITECTURE.md` — how the repository works today
- `system/FOUNDATION-PHASE.md` — current phase and next implementation phase
- `system/DECISIONS.md` — active architectural decisions

These documents define required product, architectural, design, and contribution
constraints. They guide implementation but do not replace task-specific
implementation instructions.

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
├── data/                 ← Seed/static data; persistent domains move behind replaceable repository boundaries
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

### Fonts (locked — see `system/DESIGN-SYSTEM.md`)
| Font | Use |
|---|---|
| Fraunces | Logo, display type, headings, page titles, card names |
| DM Sans | UI text, labels, controls, and body copy |

### Adding a screen in the current prototype

The current prototype registers screens as follows:

1. Create `src/components/screens/Name/Name.jsx` + `Name.css`
2. Add to `SCREENS` map in `Shell.jsx`
3. Add to `SCREEN_META` in `Shell.jsx`
4. Add to `NAV_GROUPS` in `NavMenu.jsx`

Do not add new Assignment destinations through this mechanism. ADR-001 in
`system/DECISIONS.md` requires React Router parity for existing destinations
before Assignment routes are introduced.

---

## Tech Stack
- React 18 + Vite 5
- Plain CSS with custom properties (no Tailwind, no CSS-in-JS)
- Anthropic API — Netlify Functions; current entry flow uses deterministic local NLP
- Netlify hosting
- Backend database, storage, and auth — not yet implemented; Firebase is planned after local Assignment MVP validation
