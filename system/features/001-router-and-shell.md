# 001 — Router & Responsive Shell

**Last Updated:** 2026-08-08
**Status:** Complete
**Purpose:** Provide the canonical implementation specification for React Router parity, unified navigation, and the accepted responsive application shell.
**Related Documents:** [ADR-001 and ADR-007](../DECISIONS.md), [Design System](../DESIGN-SYSTEM.md), [Implementation Handbook](../CODEX-IMPLEMENTATION-HANDBOOK.md), [Current Architecture](../CURRENT-ARCHITECTURE.md)

## Objective

Replace Daybook's prototype `activeScreen` navigation with React Router while preserving existing screen behavior and visual identity. Establish one navigation configuration and a reliable shell for desktop, tablet, and mobile before Assignment destinations are added.

## Background: Why this work exists

The prototype router was intentionally small, but it no longer supports the application's needs:

- Refresh returns to Today rather than the current screen.
- Browser back and forward do not navigate screens.
- Projects and Subjects detail views cannot be linked directly.
- Sidebar, drawer, and bottom navigation duplicate destination definitions.
- Planned parent/student experience boundaries need explicit URL structure.
- Adding Assignment destinations to the screen-map mechanism would create another migration immediately afterward.

ADR-001 accepts React Router; ADR-007 accepts the long-term responsive navigation model. This feature implements those decisions without implementing Assignments or redesigning existing screens.

## Starting state

Before this feature was implemented:

- `AppContext` stores `activeScreen`, `activeProjectId`, and `activeSubjectId`.
- `Shell.jsx` maps screen IDs to components and contains screen-specific layout exceptions.
- `NavMenu.jsx`, `Drawer.jsx`, and `BottomNav.jsx` each contain navigation configuration.
- Navigation handlers clear detail IDs and call `setActiveScreen`.
- Desktop sidebar disappears below 1100px.
- Drawer exists for collapsed layouts.
- Bottom navigation appears below 768px but is in normal document flow.
- The drawer lacks complete modal focus behavior.

## Scope

### Routing parity

- Add React Router as the application router.
- Represent every existing screen with a URL route.
- Represent Project and Subject detail views with route parameters.
- Preserve the current default experience through a redirect.
- Preserve direct navigation between existing screens.
- Render a calm not-found recovery state for unknown routes with a clear path back to Today.
- Preserve the active-child shell context across client-side route navigation and refresh.
- Remove obsolete screen/detail routing state only after all callers migrate.

### Navigation architecture

- Create one route/navigation configuration as the source for destination IDs, paths, labels, icons, visibility, and navigation groups.
- Derive desktop sidebar and drawer destinations from that source.
- Derive the mobile primary destination subset from the same source.
- Use router links/navigation rather than `setActiveScreen`.
- Derive active navigation state from the current route.
- Close the drawer after successful navigation.

### Responsive shell

- Preserve the existing visual identity, top bar, content container, sidebar, drawer, and bottom navigation components where practical.
- Make shell layout behavior match the Design System breakpoints.
- Make mobile bottom navigation fixed and reserve content/safe-area space for it.
- Ensure the shell does not create horizontal overflow.
- Preserve the current project-detail top-bar exception through route metadata or nested-layout behavior rather than project context state.

### Documentation

- Update `CURRENT-ARCHITECTURE.md` to describe implemented routing and navigation after completion.
- Update this feature Status and validation checklist.
- Update `features/index.md`.
- Record a new ADR only if implementation requires changing an accepted decision.

## Out of scope

- Assignment data, routes, dashboards, or forms.
- Student-mode implementation or authentication.
- Authorization or route protection.
- Firebase or other backend integration.
- Redesigning Today or any existing screen.
- Refactoring screen internals unrelated to navigation.
- Fixing dormant controls within screens.
- Renaming product destinations without explicit approval.
- Migrating all domain state out of `AppContext`.
- Adding analytics, transitions, or route prefetching.

## Routing strategy

### Route structure for parity

Use a parent experience prefix now so Assignment work does not require another top-level route migration:

```text
/
  -> redirect to /parent/today

/parent/today
/parent/planner
/parent/projects
/parent/projects/:projectId
/parent/subjects
/parent/subjects/:subjectId
/parent/attendance
/parent/journal
/parent/portfolio

*
  -> render not-found recovery with a link to /parent/today
```

Reserved future routes such as `/student/:studentId/today` and parent Assignment routes are not created in this feature. Feature 002 owns them.

### Route ownership

- URL paths own navigable screen and detail location.
- `AppContext` continues to own active child context during parity and persists the validated child ID locally so route changes and refresh do not reset it.
- Drawer state remains ephemeral shell state.
- Screen-specific local UI state remains local.
- Project/Subject detail components read route parameters and handle invalid IDs gracefully.
- Route components may adapt existing screens; they should not duplicate screen implementations.

### Redirect and history behavior

- `/` redirects with replacement semantics to `/parent/today`.
- Ordinary destination changes push browser history.
- Closing a detail view navigates to its parent collection route.
- Invalid detail IDs show calm recovery UI or redirect to the collection; they must not render a blank screen.
- Unknown routes render the not-found recovery state rather than silently leaving or replacing the current screen.
- Preserve the existing `/api/*` Netlify redirect so API requests continue to reach `/.netlify/functions/:splat`.
- Add the `/*` SPA fallback to `/index.html` after the API redirect so it cannot intercept API requests.
- Validate direct loads and browser refreshes for nested React Router routes in a deployed Netlify context before this feature is Complete.

## Navigation architecture

The shared configuration should express stable metadata without coupling navigation components to screen implementation details. At minimum each destination needs:

- stable ID
- path or path builder
- label
- icon reference
- navigation group
- desktop/drawer visibility
- mobile-primary visibility
- active-match behavior when detail routes are open

Expected behavior:

- Projects remains active at `/parent/projects/:projectId`.
- Subjects remains active at `/parent/subjects/:subjectId`.
- Sidebar and drawer expose the full existing destination set.
- Mobile bottom navigation exposes Today, Planner, Journal, Portfolio, and More unless a later approved design decision changes that subset.
- “More” opens the drawer and is not a route.
- Account, Settings, and Add Child remain nonfunctional prototype controls unless explicitly removed from navigation scope; this feature must not invent their destinations.

## Responsive shell requirements

### Desktop — 1100px and above

- Persistent, sticky sidebar consumes `--sidebar-width`.
- No hamburger menu or bottom navigation is required.
- Main content fills remaining width with `min-width: 0`.
- Current screen hierarchy and spacing remain visually stable.

### Tablet — 768px through 1099px

- Sidebar is removed from layout and reserves no width.
- Top-bar hamburger opens the slide-out drawer.
- Drawer provides the complete destination set and child switcher.
- Bottom navigation is not displayed.
- Content uses tablet-appropriate gutters and does not overflow.

### Mobile — below 768px

- Sidebar is removed from layout.
- Hamburger/drawer exposes the complete destination set.
- Fixed bottom navigation exposes primary destinations.
- Main content includes bottom padding for navigation height plus safe-area inset.
- The drawer and bottom navigation do not cover focused fields or dialog actions.
- Route changes remain understandable without relying on desktop-only titles.

### Compact mobile — 560px and below

- Use existing compact spacing rules where appropriate.
- Do not introduce a separate navigation architecture.
- Preserve 44px minimum touch targets.

## Mobile behavior

- Bottom navigation uses `position: fixed` at the viewport bottom and the shell accounts for it.
- Include `env(safe-area-inset-bottom)` support where available.
- Active state includes text/icon treatment and `aria-current`; color is not the only cue.
- The drawer opens above the bottom navigation and prevents background interaction.
- Opening and closing the on-screen keyboard must not permanently obscure navigation or focused form fields.
- Route navigation scrolls the new screen to an appropriate starting position unless browser history restoration applies.

## Accessibility requirements

Meet the WCAG 2.2 AA standards in `DESIGN-SYSTEM.md`, including:

- Use semantic links for destinations and buttons for actions such as More/close.
- Provide a skip link to main content.
- Give the main content region a stable focus target.
- Move focus appropriately after route navigation without disrupting ordinary browser expectations.
- Drawer behaves as an accessible modal on tablet/mobile: labelled dialog, focus trap, Escape close, backdrop close, background isolation, and focus restoration.
- Active destination exposes `aria-current="page"`.
- All icon-only controls have accessible names.
- Focus indicators remain visible above fixed navigation.
- Touch targets meet the 44px minimum on touch layouts.
- Reduced-motion preferences disable nonessential drawer/route motion.

## Architecture notes

- Prefer the current React/Vite structure; do not introduce a second application framework.
- Keep route definitions and navigation metadata together or intentionally adjacent.
- Avoid storing derived active-route state in context.
- Do not make presentational navigation components responsible for domain data.
- Use one Shell route layout with an outlet rather than wrapping every route independently.
- Keep child selection behavior unchanged during parity.
- Remove `SCREEN_META` only if equivalent metadata is supplied by the route configuration and all consumers migrate.
- Remove `activeScreen`, `activeProjectId`, and `activeSubjectId` only after repository-wide references are gone.

## Implementation notes and order

1. **Baseline:** verify current build, enumerate all navigation call sites, and record representative desktop/tablet/mobile behavior.
2. **Dependency:** add React Router and mount a browser router at the application entry point.
3. **Configuration:** define the route tree and shared destination metadata.
4. **Shell parity:** convert Shell to a route layout with an outlet and route-derived metadata/layout exceptions.
5. **Existing screens:** register all current collection routes without visual redesign.
6. **Detail routes:** migrate Project and Subject details to parameters with invalid-ID recovery.
7. **Navigation surfaces:** migrate sidebar, drawer, bottom navigation, and in-screen navigation call sites.
8. **Responsive shell:** fix bottom navigation, content inset, drawer layering, and breakpoint behavior.
9. **Accessibility:** implement focus, keyboard, dialog, current-route, and reduced-motion requirements.
10. **Cleanup:** remove obsolete routing context/state/configuration only after searches confirm no consumers.
11. **Hosting:** preserve the API redirect and add the ordered SPA fallback in Netlify configuration.
12. **Validation:** run build and the complete checklist below, including deployed nested-route checks.
13. **Documentation:** update current architecture, roadmap status, and this feature record.

Keep commits narrow enough that router parity, detail migration, and responsive/accessibility corrections can be reviewed independently if practical.

## Success criteria

- Every existing screen has a stable URL and survives refresh/direct load.
- Browser back and forward work across screens and details.
- Unknown URLs render the recovery state and can return to Today.
- Active-child selection survives route navigation and refresh.
- Existing screen behavior and visual identity remain intact.
- Sidebar, drawer, and bottom navigation use one configuration.
- Project and Subject details are linkable and recover safely from invalid IDs.
- Desktop, tablet, and mobile shell behavior matches the Design System.
- Mobile bottom navigation is fixed without covering content.
- No Assignment functionality is introduced.

## Validation checklist

### Automated and static

- [x] Production build passes.
- [x] No unresolved imports or console errors occur on initial route load.
- [x] Search confirms `setActiveScreen` is removed from navigation paths.
- [x] Search confirms obsolete detail-routing context is removed or has documented remaining consumers.
- [x] One navigation configuration supplies sidebar, drawer, and mobile destinations.
- [x] Netlify configuration preserves `/api/*` before the catch-all SPA fallback.
- [x] Deployed Netlify direct-load and refresh validation passes for representative nested routes.

### Route behavior

- [x] `/` redirects to `/parent/today` without an extra back-stack trap.
- [x] Every collection route renders the same screen content as before migration.
- [x] Project detail URL opens the correct project and Back returns to Projects.
- [x] Subject detail URL opens the correct subject and Back returns to Subjects.
- [x] Invalid project/subject IDs recover without blank or crashing UI.
- [x] Browser back/forward preserves expected navigation.
- [x] Active navigation remains correct on detail routes.
- [x] Unknown routes render the not-found recovery state.
- [x] Active-child selection survives route navigation and refresh.

### Responsive and visual

- [x] Desktop at 1100px+ shows persistent sidebar and no bottom navigation.
- [x] Tablet at 768–1099px shows hamburger/drawer, no sidebar, and no bottom navigation.
- [x] Mobile below 768px shows drawer access and fixed bottom navigation.
- [x] Mobile content is not hidden under the fixed navigation or safe area.
- [x] No horizontal shell overflow at representative widths.
- [x] Existing screen layout and styles have no material regression.

### Accessibility

- [x] Keyboard users can reach every destination.
- [x] Skip link reaches main content.
- [x] Active links expose `aria-current`.
- [x] Drawer traps focus, closes on Escape, isolates background, and restores focus.
- [x] Focus remains visible and is not covered by fixed UI.
- [x] Icon-only actions have accessible names.
- [x] Reduced-motion preference is honored.

### Hosting validation record

- Local Netlify Dev validation on 2026-08-06 returned the Daybook application with HTTP 200 for direct loads of `/parent/projects/shark-research` and `/parent/subjects/algebra`.
- A missing `/api/*` function returned Netlify's function 404 rather than `index.html`, confirming the API redirect takes precedence over the SPA fallback locally.
- Corrective local browser validation on 2026-08-08 confirmed that unknown top-level routes render the recovery state and that Eli remained the active child through Projects navigation, a detail-route reload, and subsequent Subjects navigation.
- Netlify Deploy Preview validation on 2026-08-08 passed at `https://deploy-preview-1--daybook-companion.netlify.app`: the unknown route rendered recovery in place, direct nested Project loading and refresh succeeded, Eli remained selected through Projects and subsequent Subjects navigation, and no browser console warnings or errors were reported.

### Deferred prototype observations

- Several legacy screens have substantial mobile layout issues. They are preserved prototype behavior and should be addressed when those domains are actively stabilized, not through Router & Responsive Shell scope.
- The retired conversational input bar still renders on Planner, Subjects, Attendance, and Portfolio through route metadata. Removing or redesigning it is deferred because it does not block routing or shell correctness.

## Definition of done

This feature is done only when:

- All scoped routing, navigation, responsive, and accessibility behavior is implemented.
- Existing screen and child-selection behavior remains functionally equivalent.
- All validation checklist items pass or an explicitly accepted limitation is documented.
- No Assignment, authentication, or backend work has entered scope.
- `CURRENT-ARCHITECTURE.md` reflects the implemented router and shell.
- This document and `features/index.md` show Complete status.
- Deployed Netlify validation confirms direct loading and refreshing representative nested routes, including Project and Subject details.
- Relevant implementation changes are committed on the feature branch and ready for review.
