# Current Architecture

**Last Updated:** 2026-08-14
**Status:** Current-state reference; descriptive, not aspirational  
**Purpose:** Explain exactly how the Daybook repository works today.  
**Related Documents:** [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), [CODEX-IMPLEMENTATION-HANDBOOK.md](./CODEX-IMPLEMENTATION-HANDBOOK.md), [DECISIONS.md](./DECISIONS.md), [Feature 001](./features/001-router-and-shell.md), [architecture/FRONT-END-ARCHITECTURE.md](./architecture/FRONT-END-ARCHITECTURE.md), [data/DATA-MODEL.md](./data/DATA-MODEL.md)

## Runtime and toolchain

Daybook is a client-rendered React 18 application built with Vite 5. It uses JavaScript/JSX, React Router 7, plain CSS, Lucide React icons, Wink NLP, and Netlify Functions. There is no TypeScript, test framework, Firebase SDK, Supabase SDK, authentication, or backend database client.

Available package scripts are `dev`, `build`, `preview`, and the focused `test:subjects` repository checks.

## Project structure

```text
index.html                    document shell and Google Fonts
src/
  main.jsx                    React mount and global stylesheet imports
  App.jsx                     BrowserRouter, route tree, AppProvider, Shell
  components/
    common/                   shared SectionPanel
    layout/                   shell, navigation, child switchers, AI input
    screens/                  Today, Planner, Projects, Subjects,
                              Attendance, Journal, Portfolio
  context/AppContext.jsx      drawer, child, and selected prototype data
  features/subjects/          focused Subject provider and local repository
  data/                       hard-coded children, entries, projects,
                              schedule, subjects, lessons
  lib/nlp/                    deterministic entry classification
  utils/                      entry structuring, tagging, IndexedDB file store
  routes/navigation.js        shared destination/navigation metadata
  styles/                     tokens and global CSS layers
netlify/functions/            Anthropic-backed serverless functions
system/                       product and engineering documentation
```

## Application startup

`src/main.jsx` imports the global styles in this order:

1. `tokens.css`
2. `reset.css`
3. `typography.css`
4. `components.css`
5. `utilities.css`
6. `index.css`

It renders `App` inside `React.StrictMode`. `App` mounts `BrowserRouter`, then `AppProvider`, the route tree, and the shared Shell layout.

## Routing

`App.jsx` owns a React Router route tree. `/` redirects with replacement semantics to `/parent/today`. Unknown routes render a not-found recovery state with a link to Today. The implemented parent routes are:

- `/parent/today`
- `/parent/planner`
- `/parent/projects`
- `/parent/projects/:projectId`
- `/parent/subjects`
- `/parent/subjects/:subjectId`
- `/parent/attendance`
- `/parent/journal`
- `/parent/portfolio`

`Shell.jsx` is the `/parent` layout route and renders child routes through an outlet. Project and Subject screens read detail IDs from route parameters; invalid IDs redirect to their collection route. Existing screens and details therefore support direct loads, refresh, and browser history. There are no student, Assignment, protected, error-boundary, or lazy-loaded routes.

## Navigation

Navigation is rendered through three responsive components:

- `NavMenu.jsx`: persistent desktop sidebar navigation.
- `Drawer.jsx`: full navigation for collapsed layouts.
- `BottomNav.jsx`: mobile tabs for Today, Planner, Journal, Portfolio, and More.

All three derive destinations, labels, icons, grouping, mobile-primary membership, and active matching from `src/routes/navigation.js`. Destinations use semantic router links and route-derived `aria-current`; More remains a button that opens the drawer.

The sidebar is visible at 1100px and above and hidden below 1100px. A menu button opens the drawer on tablet/mobile. Bottom navigation is hidden on tablet and desktop, and fixed to the viewport below 768px. The shell reserves its height plus the safe-area inset.

## Layout

`Shell` renders:

1. Desktop sidebar.
2. Main column containing the top bar and active screen.
3. A conversational input on selected screens.
4. Fixed mobile bottom navigation.
5. Navigation drawer.

The conversational input is omitted on Today, Journal, and Projects. The project detail route hides the shared top bar based on its URL rather than domain context state.

The shell includes a skip link and focusable main landmark. Route changes close the drawer and move focus to main content; non-history navigation also scrolls to the top. The drawer uses modal semantics, background isolation, a focus trap, Escape/backdrop close behavior, body scroll locking, and trigger-focus restoration. Reduced-motion styles disable nonessential shell transitions.

The layout uses plain CSS with several breakpoints currently present across global, layout, Today, Projects, and common-component stylesheets. The main shell is responsive, but Planner and Attendance do not currently define their own mobile adaptations.

## Provider and state

`AppContext` contains:

- Drawer open state
- Active child
- Journal entries
- Activity events
- Actions for journal creation and activity CRUD/tag dismissal

`SubjectsProvider` is a focused domain provider. It owns canonical Subject records, child-scoped active selectors, add/edit/archive operations, and storage error state through a versioned local repository.

`AppContext` initializes from imported seed data. Active-child selection is validated and persisted under `daybook:shell:active-child`; its other state is in memory and resets on reload. Some exposed activity-event actions are not consumed by visible screens.

## Data flow

There is no application-wide repository or data-access layer. Subjects now have a focused repository boundary.

- Most screens import hard-coded arrays directly from `src/data`.
- Journal reads and writes entries through `AppContext`.
- Conversational input writes activity events through `AppContext`.
- Subjects overview and detail use `SubjectsProvider`, which reads and mutates one canonical collection through `subjectRepository`.
- Today owns separate mock subject and recent-activity arrays inside the screen file.
- Projects combines imported seed data with component-local persistent state.

Consequently, child switching affects only screens that derive their content from active-child-aware data. Today remains populated with Maya-specific mock content, and Portfolio changes its heading but does not filter its entries by active child.

## Current data representations

The runtime contains informal JavaScript object shapes rather than validated schemas:

- Child
- Subject
- Schedule Day and Block
- Journal Entry
- Activity Event and Tag
- Portfolio Entry
- Project
- Project Week, Goal, Resource, and Attachment

There is no Assignment entity. Attendance records exist only in documentation; the attendance screen calculates a fixed calendar presentation.

## Persistence

Most application state is not persistent.

The shell persists the active child ID in `localStorage` under `daybook:shell:active-child`. Invalid or obsolete IDs fall back to the first configured child.

Projects is the exception:

- Project notes use `localStorage` keys shaped like `daybook:project-notes:<projectId>`.
- Project plans use `localStorage` keys shaped like `daybook:project-plan:<projectId>`.
- Project attachment blobs use IndexedDB database `daybook-local-files`, object store `files`.
- Attachment metadata is stored with the project plan in `localStorage`.

Subjects use versioned `localStorage` under `daybook:subjects`. Defensive reads preserve unreadable saved data and show starter Subjects without overwriting it. Add, identity edit, weekday scheduling, and archive operations write through the Subject repository. Journal, activity, Attendance, Portfolio, and assignments have no storage abstraction, and there is no application-wide migration mechanism.

## NLP and AI

### Active client-side path

Journal and conversational entry structuring dynamically import the deterministic Wink NLP classifier. The classifier derives a title candidate, children, domains, activities, projects, and tags. The separate `tagActivity` utility derives action/domain/format tags.

`USE_AI_ENTRY_STRUCTURING` is currently `false`, so `structureEntryText` returns deterministic fallback results and does not call the remote structuring endpoint.

The production build succeeds but emits a large-chunk warning for the NLP classifier bundle.

### Serverless functions

Netlify builds with `npm run build`, publishes `dist`, and deploys functions from `netlify/functions`. Redirect order preserves `/api/*` to `/.netlify/functions/:splat` before a `/*` fallback to `/index.html`, allowing React Router routes to load directly without intercepting API requests. The production branch is `main`; `develop` is the reviewed integration branch.

Three Anthropic-backed functions exist:

- `structure-entry`: lightweight title/text/subject/child structuring with fallback behavior.
- `intent`: parses navigation, subject completion, hours, and attendance actions.
- `find-learning`: derives learning subjects, narrative, and hours.

They read `DAYBOOK_ANTHROPIC_KEY` server-side. Optional model environment variables select entry and insight models.

Only `structure-entry` has a frontend call site, and that call is disabled by the feature constant. `intent` and `find-learning` have no active frontend callers.

## Styling

The current global CSS files are:

- `tokens.css`
- `reset.css`
- `typography.css`
- `components.css`
- `utilities.css`
- `layout.css` (imported directly by selected screens rather than in `main.jsx`)
- `index.css`
- `App.css`

Layout, common components, and screens also have colocated CSS files.

The active fonts loaded by `index.html` and referenced by tokens are Fraunces and DM Sans. Some older documentation names Crimson Pro and Mulish; those fonts are not the current implementation.

The token file contains semantic and raw palette values, typography, spacing, radii, shadows, transitions, z-index, and layout dimensions. Existing runtime code still contains some inline styles and hard-coded colors despite the stated token policy.

## Screen status

- **Today:** project/subject continuity UI using mock data; not an assignment dashboard.
- **Planner:** static weekly grid and unit banner; controls do not mutate data.
- **Projects:** seed project list plus functional local notes, goals, resources, completion, and attachments; several controls remain placeholders.
- **Subjects:** child-specific persistent overview/detail with add, basic-identity edit, archive removal, calm empty states, opaque-ID routes, and editable usual weekdays. Maya has starter Subjects; other children begin empty and can be configured in the UI.
- **Attendance:** static May 2025 stats/calendar; no record mutation or exports.
- **Journal:** functional in-memory entry creation with deterministic NLP; no persistence/edit/delete.
- **Portfolio:** static seed entries; generation/export controls are placeholders.

## Current limitations

- No assignment model or assignment workflows.
- No parent/student mode boundary.
- No authentication, authorization, family ownership, or backend sync.
- Most state resets on reload.
- Multiple overlapping activity/history representations are disconnected.
- Several prototype domains still read seed data or own local state directly; Subjects is no longer one of them.
- Several visually interactive controls are placeholders.
- Several legacy screens have substantial mobile layout problems outside the shared shell.
- The retired conversational input bar still appears on Planner, Subjects, Attendance, and Portfolio.
- No automated application test command or CI configuration.
- NLP tests exist as a standalone script but are not exposed through `package.json`.
- Current documentation has historical claims that overstate active AI, attendance, and subject behavior.

This document should be updated whenever an implementation phase changes any of these facts.

