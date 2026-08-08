# Daybook Design System

**Last Updated:** 2026-08-03  
**Status:** Foundation standard; required for new work  
**Purpose:** Define how Daybook should look, feel, and behave across student and parent experiences.  
**Related Documents:** [CODEX-IMPLEMENTATION-HANDBOOK.md](./CODEX-IMPLEMENTATION-HANDBOOK.md), [CURRENT-ARCHITECTURE.md](./CURRENT-ARCHITECTURE.md), [FOUNDATION-PHASE.md](./FOUNDATION-PHASE.md), [DECISIONS.md](./DECISIONS.md), [vision/PRODUCT.md](./vision/PRODUCT.md), [vision/UI-VOICE.md](./vision/UI-VOICE.md)

## Philosophy

Daybook is a calm homeschool companion. It should feel warm, capable, and approachable without becoming decorative, childish, clinical, or productivity-driven. Its interface should help a student understand what to do and help a parent plan or document learning with as little administrative weight as possible.

The design goals are:

- **Calm:** avoid urgency, guilt, visual alarms, and unnecessary motion.
- **Warm:** use an earthy palette, generous space, and humane language.
- **Approachable:** controls should look understandable and behave predictably.
- **Student-first:** student tasks should be immediately visible and easy to complete.
- **Parent-friendly:** planning and recordkeeping should minimize repeated decisions.
- **Low cognitive load:** show the information and actions needed for the current task.
- **Content over decoration:** visual treatment supports comprehension rather than competing with it.
- **Consistency over cleverness:** familiar patterns are more valuable than novel interactions.

## Design Principles

1. **One primary action per screen or focused workflow.** Secondary actions must be visually quieter.
2. **Use progressive disclosure.** Show essential information first; reveal detail and administration when requested.
3. **Maintain a consistent hierarchy.** Page title, context, primary content, and actions should appear in a predictable order.
4. **Use a calm visual language.** Completion is reassuring, not celebratory or competitive. Unfinished work is neutral, not alarming.
5. **Minimize decision fatigue.** Prefer sensible defaults and preserve the user's most relevant context.
6. **Favor whitespace over density.** Do not compress content merely to fit more on screen.
7. **Keep direct manipulation available.** AI may accelerate a workflow but must not be the only way to complete it.
8. **Make state visible.** Selected, completed, disabled, loading, and error states must be distinguishable without relying on color alone.
9. **Preserve user trust.** Destructive actions require clear intent and a recovery path where practical.
10. **Design for real family interruptions.** Workflows should tolerate partial completion, returning later, and changed plans.

## Foundations

### Colors

`src/styles/tokens.css` is the source of truth for implemented color values. New CSS must reference semantic tokens such as `--surface-card`, `--text-primary`, `--border-subtle`, `--action-primary`, and `--state-done`; it must not introduce raw color values in components.

The palette has five functional layers:

- **Warm neutral surfaces:** app background, cards, inputs, and quiet panels.
- **Mocha text and navigation:** primary text and deep navigation surfaces.
- **Coral/terracotta actions:** primary actions, active dates, and intentional emphasis.
- **Sage completion:** completed and settled states.
- **Subject and tag accents:** categorical distinction, never the only carrier of meaning.

Red-like hues are part of the brand palette and must not automatically imply error or failure. Error styling must combine text, iconography, and accessible semantics.

### Typography

The implemented typography is authoritative:

- **Fraunces (`--font-brand`):** wordmark and rare expressive display uses.
- **Fraunces (`--font-display`):** page titles, section headings, and card titles.
- **DM Sans (`--font-ui`):** body copy, controls, navigation, labels, metadata, and form fields.

Use the tokenized type scale and semantic heading classes. Semantic HTML heading levels describe document structure; visual classes describe appearance. Do not choose a heading element only for its default size.

Older references to Crimson Pro and Mulish describe a previous direction and are not the current standard.

### Spacing

Use the 4px-based scale in `tokens.css`, from `--space-1` through `--space-16`. Adjacent values should communicate relationship:

- 4–8px for tightly related inline elements.
- 12–20px for control and card interiors.
- 24–32px between related sections.
- 40–64px for major page separation.

Avoid one-off spacing values. Add a token only when a repeated need cannot be expressed with the current scale.

### Radii

Use the radius scale according to component size:

- `--radius-sm`: compact controls and small state markers.
- `--radius-base`: buttons, chips, and ordinary controls.
- `--radius-md`: cards and panels.
- `--radius-lg` / `--radius-xl`: prominent containers and dialogs.
- `--radius-full`: avatars and true pills.

Rounded corners should feel friendly without obscuring component boundaries.

### Shadows

Use shadows sparingly. Borders and surface contrast are the default separation mechanism.

- `--shadow-sm`: hover or low elevation.
- `--shadow-md`: floating panels and menus.
- `--shadow-lg`: dialogs and rare high-elevation surfaces.

Do not use shadows as decoration on every card.

### Motion

Use `--transition-fast`, `--transition-base`, and `--transition-slow`. Motion should explain state change, not reward behavior or delay work.

- Keep hover/focus feedback fast.
- Use base timing for expanding local content.
- Reserve slow timing for drawers and dialogs.
- Respect `prefers-reduced-motion` and remove nonessential animation when requested.
- Never require animation to understand state.

### Touch targets

Interactive targets should be at least 44 by 44 CSS pixels on touch layouts. Compact desktop controls may look smaller, but their interactive area should remain comfortable. Place sufficient space between destructive and common actions.

### Breakpoints

Use these global viewport ranges for new work:

- **Desktop:** 1100px and above. Persistent sidebar.
- **Tablet:** 768px–1099px. Sidebar removed; hamburger and drawer navigation.
- **Mobile:** below 768px. Drawer plus fixed bottom navigation for primary destinations.
- **Compact mobile adjustment:** 560px and below when a component genuinely needs tighter spacing or stacking.

Avoid adding screen-specific breakpoint systems. Component-level adaptations may use these same thresholds.

### Content widths

The app shell may span the viewport, but readable content should not become arbitrarily wide.

- Forms and long prose should use a readable measure, generally 60–75 characters.
- Operational dashboards may use the available width with consistent outer gutters.
- Detail pages may use a centered wide container when multiple regions need alignment.
- Content-width tokens should be introduced before repeating raw maximum widths.

## Layout System

### App shell

The shell owns global navigation and the active route outlet. Screen components own their page content, not global chrome.

### Desktop

- Persistent sidebar consumes a fixed, tokenized width.
- Main content fills the remaining width and must use `min-width: 0` to prevent overflow.
- Screen content receives consistent horizontal gutters.
- The sidebar remains available while content scrolls.

### Tablet

- The sidebar is removed from layout entirely.
- A hamburger button opens a slide-out drawer.
- No invisible sidebar width or offset may remain.
- Primary content receives tablet-appropriate gutters.

### Mobile

- The sidebar never consumes layout width.
- A hamburger button opens the drawer for the full destination set.
- A fixed bottom navigation exposes only primary destinations.
- Content must include safe space for the fixed bottom navigation.
- Critical student information and the day's progress should appear before secondary content.

### Sidebar

Use on desktop only. It contains identity, primary navigation, child context, and low-frequency account actions. It must not become a repository for screen-specific controls.

### Drawer

Use on tablet and mobile for complete navigation. It must trap focus while open, close on Escape, restore focus to its trigger, and prevent background interaction. Its navigation source should be shared with the sidebar.

### Bottom navigation

Use on mobile for three to five primary destinations. It is fixed to the viewport bottom, includes icon and text labels, exposes the active destination, and never duplicates every drawer destination.

### Screen containers

Every screen uses a consistent outer container with responsive gutters. Screens should not independently compensate for sidebar width. Prefer a standard screen container over repeated padding rules.

### Headers

A screen header contains:

1. Page title.
2. Optional one-line context or explanation.
3. At most one visually primary action.
4. Secondary actions grouped separately.

On mobile, actions may stack below the title or move into an overflow menu.

### Card grids

- Use grids for peer items and stacks for sequences.
- Cards in a grid should share purpose, not merely visual size.
- Collapse columns using the standard breakpoints.
- Avoid squeezing complex cards below their readable minimum width.

### Forms

- Labels remain visible; placeholders are examples or hints, not labels.
- Group related fields and reveal advanced fields progressively.
- Place validation near the affected field and summarize blocking errors when needed.
- Preserve entered values after recoverable errors.
- On mobile, default to a single column and full-width primary action.

## Component Library

The following components are the intended reusable vocabulary. Existing classes may be used while component APIs evolve; new variants must be added to the shared system rather than recreated per screen.

### Button

Variants: primary, secondary/ghost, quiet/text, destructive, icon-only; small, default, and large sizes.

Use primary for the single main action. Use ghost or quiet styles for reversible supporting actions. Icon-only buttons require an accessible name and should be reserved for universally understood actions.

### Card

Variants: default, interactive, selected, completed, emphasized/dark, and dashed invitation.

Use cards to group one coherent unit. Do not make a card interactive unless the entire surface has one predictable destination or action.

### Badge

Compact, noninteractive status or metadata. Examples: current week, draft, or count. Badges must not look tappable.

### Chip

Compact interactive selection, filter, or removable value. Chips require selected/focus/disabled states. Use a badge instead when the value is informational only.

### Input

Includes text input, textarea, select, checkbox, radio, and date controls. Every input needs a programmatic label, visible focus, error/help relationship, and disabled state.

### Progress

Variants: linear bar and concise completed/total summary. Use for bounded progress such as today's assignments. Do not use streaks, competitive scoring, or alarming treatment for unfinished work.

### Empty State

Contains a neutral description of what is possible and, when useful, one action. It must not imply failure or pressure. Follow `vision/UI-VOICE.md`.

### Dialog

Use for short, focused tasks or consequential confirmation. It must have a title, focus management, Escape behavior, labelled close control, and a clear primary action. Prefer a full page or drawer for long forms.

### Drawer

Use for navigation or contextual workflows on constrained screens. It follows the same accessibility requirements as a modal dialog.

### Section Panel

Use to group a titled section with optional description and action. Preserve a consistent header/content relationship. The existing `SectionPanel` is the starting implementation.

### Avatar / Child Indicator

Use as supporting identity, not the only indication of the selected child. Always pair initials/color with a readable child name where context could be ambiguous.

## Responsive Rules

These rules apply globally:

1. Remove the desktop sidebar at tablet and mobile widths; never merely hide its contents.
2. Preserve information order when layout changes.
3. Stack forms and action groups before shrinking controls below usable sizes.
4. Allow intentional horizontal scrolling only for naturally horizontal information, with a visible cue.
5. Tables must become scrollable, card-based, or selectively condensed; they may not overflow the viewport.
6. Fixed navigation must not cover content, dialogs, or focused fields.
7. Images and files remain within their container.
8. Truncation is acceptable only when the complete value remains available.
9. Test at representative mobile, tablet, laptop, and wide desktop widths.

## Student vs Parent Experience

### Student mode

Student mode is focused and immediate:

- Opens to today's assignments for one student.
- Prioritizes assignment title, subject, resources, completion, and daily progress.
- Uses larger touch targets and fewer visible decisions.
- Hides planning, deletion, reporting, AI administration, and family configuration.
- Uses encouraging neutrality rather than gamification or pressure.

### Parent mode

Parent mode is broader and administrative:

- Supports creating, editing, deleting, dating, assigning, and reordering work.
- Exposes week planning, Journal, Projects, Attendance, Subjects, Portfolio, and AI-assisted capture.
- Makes the active child and date explicit.
- Uses progressive disclosure to keep routine planning fast.

The modes may share components and data, but they should not share an identical information hierarchy. Role switching, authorization, and route protection are implementation decisions for a later phase.

## Accessibility Standards

New and touched UI must meet WCAG 2.2 AA as the minimum target.

- Use semantic HTML before ARIA.
- All functionality must be keyboard operable.
- Focus must be visible and never obscured by fixed UI.
- Text and meaningful controls must meet AA contrast requirements.
- Do not communicate state through color alone.
- Inputs require labels; errors require programmatic associations.
- Icon-only controls require accessible names.
- Dynamic status updates should use appropriate live regions without excessive announcements.
- Dialogs and drawers require focus management and background isolation.
- Respect reduced motion, text zoom, and browser scaling.
- Maintain logical heading order and landmark regions.
- Touch targets should meet the 44px standard.
- Test screen-reader names for navigation, completion controls, progress, and resources.

## CSS Organization

Daybook intentionally uses plain CSS with custom properties and a small number of global stylesheets.

The intended global structure is:

```text
src/styles/
  tokens.css       # visual and layout tokens
  base.css         # reset, document defaults, typography, base elements
  components.css   # shared component classes and variants
  utilities.css    # small, intentional layout and accessibility helpers
```

Screen-specific CSS remains colocated with the screen or substantial component it serves.

### Migration policy

- New code follows the intended structure.
- Existing `reset.css`, `typography.css`, and `layout.css` migrate into `base.css` or appropriate shared files only when touched by feature work.
- Existing screen CSS is not reorganized solely for consistency.
- Shared patterns discovered in three or more places should move to `components.css` when the affected code is actively changed.
- Do not create a global stylesheet for a single component, and do not split stable CSS into dozens of tiny files.
- CSS custom properties are the only source for reusable visual values. Inline styles are limited to genuinely dynamic values passed from data and must prefer custom properties.

