# Current Architecture

**Last Updated:** 2026-08-03  
**Status:** Current-state reference; descriptive, not aspirational  
**Purpose:** Explain exactly how the Daybook repository works today.  
**Related Documents:** [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), [CODEX-IMPLEMENTATION-HANDBOOK.md](./CODEX-IMPLEMENTATION-HANDBOOK.md), [FOUNDATION-PHASE.md](./FOUNDATION-PHASE.md), [DECISIONS.md](./DECISIONS.md), [architecture/FRONT-END-ARCHITECTURE.md](./architecture/FRONT-END-ARCHITECTURE.md), [data/DATA-MODEL.md](./data/DATA-MODEL.md)

## Runtime and toolchain

Daybook is a client-rendered React 18 application built with Vite 5. It uses JavaScript/JSX, plain CSS, Lucide React icons, Wink NLP, and Netlify Functions. There is no TypeScript, React Router, test framework, Firebase SDK, Supabase SDK, authentication, or backend database client.

Available package scripts are `dev`, `build`, and `preview`.

## Project structure

```text
index.html                    document shell and Google Fonts
src/
  main.jsx                    React mount and global stylesheet imports
  App.jsx                     AppProvider + Shell
  components/
    common/                   shared SectionPanel
    layout/                   shell, navigation, child switchers, AI input
    screens/                  Today, Planner, Projects, Subjects,
                              Attendance, Journal, Portfolio
  context/AppContext.jsx      global navigation and selected prototype data
  data/                       hard-coded children, entries, projects,
                              schedule, subjects, lessons
  lib/nlp/                    deterministic entry classification
  utils/                      entry structuring, tagging, IndexedDB file store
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

It renders `App` inside `React.StrictMode`. `App` wraps `Shell` with `AppProvider`.

## Routing

There is no URL router. `AppContext` stores an `activeScreen` string, initially `today`. `Shell.jsx` maps that string to one of seven screen components:

- `today`
- `planner`
- `projects`
- `subjects`
- `attendance`
- `journal`
- `portfolio`

Project and subject details are additional context values (`activeProjectId` and `activeSubjectId`), not nested routes. Reloading the app returns to Today. Browser history, deep links, route-level error handling, and route-level code splitting are absent.

## Navigation

Navigation exists in three implementations:

- `NavMenu.jsx`: persistent desktop sidebar navigation.
- `Drawer.jsx`: full navigation for collapsed layouts.
- `BottomNav.jsx`: mobile tabs for Today, Planner, Journal, Portfolio, and More.

Each implementation owns its own item configuration. Navigating clears active project and subject IDs and changes `activeScreen`.

The sidebar is visible at 1100px and above and hidden below 1100px. A menu button opens the drawer on tablet/mobile. Bottom navigation is displayed below 768px, but it currently participates in normal page flow rather than being fixed to the viewport.

## Layout

`Shell` renders:

1. Desktop sidebar.
2. Main column containing the top bar and active screen.
3. A conversational input on selected screens.
4. Mobile bottom navigation.
5. Navigation drawer.

The conversational input is omitted on Today, Journal, and Projects. The project detail view can hide the shared top bar.

The layout uses plain CSS with several breakpoints currently present across global, layout, Today, Projects, and common-component stylesheets. The main shell is responsive, but Planner and Attendance do not currently define their own mobile adaptations.

## Provider and state

`AppContext` is the only provider. It contains:

- Active screen
- Drawer open state
- Active child
- Active subject detail
- Active project detail
- Journal entries
- Activity events
- Subjects by child
- Actions for journal creation, activity CRUD/tag dismissal, and subject completion

The provider initializes from imported seed data. State is in memory and resets on reload. Some exposed state/actions are not consumed by visible screens, including activity-event editing/deletion and subject completion actions.

## Data flow

There is no shared repository or data-access layer.

- Most screens import hard-coded arrays directly from `src/data`.
- Journal reads and writes entries through `AppContext`.
- Conversational input writes activity events through `AppContext`.
- Subjects screen imports `SUBJECTS_BY_CHILD` directly instead of reading the mutable `subjectsByChild` context value.
- Today owns separate mock subject and recent-activity arrays inside the screen file.
- Projects combines imported seed data with component-local persistent state.

Consequently, child switching affects only screens that derive their content from active-child-aware data. Today remains populated with Maya-specific mock content, and Portfolio changes its heading but does not filter its entries by active child.

## Current data representations

The runtime contains informal JavaScript object shapes rather than validated schemas:

- Child
- Subject and Lesson
- Schedule Day and Block
- Journal Entry
- Activity Event and Tag
- Portfolio Entry
- Project
- Project Week, Goal, Resource, and Attachment

There is no Assignment entity. Attendance records exist only in documentation; the attendance screen calculates a fixed calendar presentation.

## Persistence

Most application state is not persistent.

Projects is the exception:

- Project notes use `localStorage` keys shaped like `daybook:project-notes:<projectId>`.
- Project plans use `localStorage` keys shaped like `daybook:project-plan:<projectId>`.
- Project attachment blobs use IndexedDB database `daybook-local-files`, object store `files`.
- Attachment metadata is stored with the project plan in `localStorage`.

There is no storage abstraction for Journal, activity, Subjects, Attendance, Portfolio, or assignments. There is no migration/version mechanism for local data.

## NLP and AI

### Active client-side path

Journal and conversational entry structuring dynamically import the deterministic Wink NLP classifier. The classifier derives a title candidate, children, domains, activities, projects, and tags. The separate `tagActivity` utility derives action/domain/format tags.

`USE_AI_ENTRY_STRUCTURING` is currently `false`, so `structureEntryText` returns deterministic fallback results and does not call the remote structuring endpoint.

The production build succeeds but emits a large-chunk warning for the NLP classifier bundle.

### Serverless functions

Netlify redirects `/api/*` to `netlify/functions/*`. Three Anthropic-backed functions exist:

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
- **Subjects:** active-child list and lesson detail; only Maya has subject data and only Literature has lessons.
- **Attendance:** static May 2025 stats/calendar; no record mutation or exports.
- **Journal:** functional in-memory entry creation with deterministic NLP; no persistence/edit/delete.
- **Portfolio:** static seed entries; generation/export controls are placeholders.

## Current limitations

- No assignment model or assignment workflows.
- No URL routing or deep links.
- No parent/student mode boundary.
- No authentication, authorization, family ownership, or backend sync.
- Most state resets on reload.
- Multiple overlapping activity/history representations are disconnected.
- Navigation metadata is duplicated.
- Seed data and mutable context are inconsistent sources of truth.
- Several visually interactive controls are placeholders.
- No automated application test command or CI configuration.
- NLP tests exist as a standalone script but are not exposed through `package.json`.
- Current documentation has historical claims that overstate active AI, attendance, and subject behavior.

This document should be updated whenever an implementation phase changes any of these facts.

