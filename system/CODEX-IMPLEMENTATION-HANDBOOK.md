# Codex Implementation Handbook

**Last Updated:** 2026-08-03  
**Status:** Required implementation guidance  
**Purpose:** Define how Codex and other contributors should plan, implement, verify, and document changes to Daybook.  
**Related Documents:** [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), [CURRENT-ARCHITECTURE.md](./CURRENT-ARCHITECTURE.md), [FOUNDATION-PHASE.md](./FOUNDATION-PHASE.md), [DECISIONS.md](./DECISIONS.md), [vision/PRODUCT.md](./vision/PRODUCT.md), [behavior/AI-BEHAVIOR.md](./behavior/AI-BEHAVIOR.md)

## Core Philosophy

- Preserve existing work unless the task explicitly replaces it.
- Reuse before creating.
- Favor composition over large, multipurpose components.
- Maintain one source of truth for each domain concept.
- Keep features small and independently verifiable.
- Avoid speculative architecture and abstractions without a current consumer.
- Distinguish prototypes, working behavior, and future intent in code and documentation.
- Prefer reversible migrations and narrow changes.
- Keep AI optional; direct manipulation must remain available.
- Optimize for a usable family workflow, not architectural novelty.

## Required Workflow

Before implementing any feature:

1. Read `system/CURRENT-ARCHITECTURE.md`.
2. Read `system/DESIGN-SYSTEM.md`.
3. Read `system/FOUNDATION-PHASE.md`.
4. Inspect the existing implementation and current working tree.
5. Reuse existing components, tokens, models, and utilities where practical.
6. Identify the source of truth and persistence boundary for the feature.
7. Confirm the smallest vertical slice and acceptance criteria.
8. Only then begin implementation.

If the feature changes a recorded architectural decision, update `DECISIONS.md` before or with the implementation.

## Architecture Rules

### Components

- A component should have one clear responsibility.
- Screens compose features and layout; they should not become persistence or API modules.
- Extract a component when it is reused, independently testable, or when separation materially improves comprehension.
- Do not extract tiny wrappers solely to reduce line count.
- Prefer props and composition for local relationships; use context for genuinely app-wide state.
- Preserve semantic HTML and keyboard behavior when making a visual surface interactive.

### State

- Keep transient UI state closest to the component that owns it.
- Keep shared domain state in a focused provider/store, not a general-purpose app context.
- Derive counts, progress, filters, and grouped views from canonical records instead of storing duplicates.
- Avoid mirrored state between imported seed data, context, and component state.
- State transitions should be explicit operations such as `createAssignment`, `completeAssignment`, or `reorderAssignments`.

### Routing

- New route-based work follows the route plan in `DECISIONS.md`.
- Route state belongs in URLs when it represents a navigable location.
- Ephemeral state such as an open menu or draft field remains local.
- Do not add new destinations to the current screen-map system if React Router migration is part of the same approved phase.
- Navigation metadata should have one source shared by sidebar, drawer, and bottom navigation.

### Persistence

- UI components must not directly depend on a future backend SDK.
- Place persistence behind a narrow domain repository interface.
- Define serialization and failure behavior before writing data.
- Preserve user input across recoverable failures.
- Use ISO dates/timestamps for storage and format them only for display.
- Include a lightweight schema version for durable local records.

### Providers

- `AppContext` remains the current global shell context until intentionally migrated.
- Do not add unrelated domain state to it by default.
- Create a focused provider only when multiple branches of the active feature require shared state.
- Providers expose domain operations and selectors, not storage implementation details.
- Avoid deeply nested providers without a demonstrated need.

### Local storage

- `localStorage` is appropriate for small structured records and preferences during local-first phases.
- IndexedDB is appropriate for blobs and larger local artifacts.
- Keys use a stable `daybook:<domain>:<scope>` namespace.
- Reads must tolerate missing, malformed, or older data.
- Writes must surface meaningful failure states when data loss is possible.
- Do not store secrets, access tokens, or sensitive backend credentials in browser storage.

### Future backend abstraction

Each persistent domain should expose a replaceable interface, for example:

```js
listAssignments({ studentId, date })
createAssignment(input)
updateAssignment(id, changes)
deleteAssignment(id)
reorderAssignments({ studentId, date, orderedIds })
```

The local implementation and future Firebase implementation should satisfy the same behavioral contract. Do not prebuild a generic data framework; create the interface around the first real domain.

### API boundaries

- Secrets and model credentials remain server-side.
- Browser code calls application endpoints, never third-party model endpoints with private credentials.
- Validate request and response shapes at the boundary.
- Provide deterministic or manual fallback for nonessential AI enrichment.
- Make loading, offline, error, and retry behavior explicit.
- AI output is editable and cannot silently become authoritative data.

## Styling Rules

- Never hardcode colors in component CSS or JSX; use semantic tokens.
- Use spacing, typography, radius, shadow, motion, z-index, and layout tokens.
- Prefer existing shared component classes and variants.
- Do not create a near-duplicate variant under a screen-specific name.
- Avoid inline styles unless the value is genuinely dynamic. Pass dynamic values through CSS custom properties where possible.
- Follow the breakpoint and layout rules in `DESIGN-SYSTEM.md`.
- New shared styles go into the intentional global stylesheet structure.
- Existing styles migrate only when touched.
- Verify hover, focus-visible, active, disabled, loading, error, selected, and completed states as applicable.

## Component Guidelines

### Naming

- React components and component files: `PascalCase`.
- Hooks: `useCamelCase`.
- Functions and variables: `camelCase`.
- Constants shared as configuration or seed data: `UPPER_SNAKE_CASE`.
- CSS classes: stable kebab-case using block/element/modifier form where helpful, such as `.assignment-card__title` and `.assignment-card--completed`.
- IDs stored in data should be opaque and stable; display labels are not identifiers.

### Folder organization

```text
src/components/common/          shared application components
src/components/layout/          global shell and navigation
src/components/screens/<Name>/  screen and screen-specific components/styles
src/context/                    cross-cutting providers
src/data/                       seed/static data only
src/lib/                        domain-independent libraries
src/utils/                      small utilities
src/styles/                     intentional global CSS
```

When a domain grows beyond a screen, introduce a focused domain folder only when the implementation warrants it. Do not reorganize unrelated features during a feature change.

### Accessibility

- Start with semantic elements.
- Ensure keyboard parity for pointer interactions.
- Give controls visible focus and accessible names.
- Use native button and link behavior; do not simulate them with `div` elements.
- Connect labels, descriptions, and errors to inputs.
- Manage focus for dialogs, drawers, and route changes.
- Follow the WCAG 2.2 AA baseline in `DESIGN-SYSTEM.md`.

### Composition

- Prefer small, domain-meaningful components composed by screens.
- Keep data access outside presentational primitives.
- Use children/slots for layout variation before adding many boolean props.
- Add variants to the shared component only when the behavior and visual role are broadly reusable.
- Do not force distinct product concepts through one component merely because they look similar.

## Documentation Requirements

When a major feature is added or changed, update the relevant records:

- `CURRENT-ARCHITECTURE.md`: current routing, state, persistence, APIs, or data flow changed.
- `FOUNDATION-PHASE.md`: phase scope or acceptance status changed.
- `DESIGN-SYSTEM.md`: a global component, token, layout, accessibility, or responsive rule changed.
- `DECISIONS.md`: an architectural choice, rejected alternative, or migration strategy changed.
- `data/DATA-MODEL.md`: a durable entity or relationship changed.
- `vision/PRODUCT.md`: product boundaries or concept definitions changed.
- `behavior/*`: AI or interaction behavior changed.
- `README.md`: setup, commands, environment, or operational status changed.

Documentation must describe implemented behavior as current and proposals as future. Include dates on status documents.

## Pull Request / Implementation Checklist

### Scope and understanding

- [ ] Read the three required foundation documents.
- [ ] Inspected current code and working-tree changes.
- [ ] Confirmed the feature's source of truth.
- [ ] Defined the smallest vertical slice and acceptance criteria.
- [ ] Preserved unrelated prototype features.
- [ ] Avoided speculative abstractions and unrelated refactors.

### Architecture and data

- [ ] State is placed at the narrowest appropriate scope.
- [ ] Derived values are not stored as duplicate state.
- [ ] Persistence is behind a domain boundary.
- [ ] Stored dates/timestamps use stable machine-readable formats.
- [ ] Loading, empty, error, and retry behavior are defined.
- [ ] No secret or credential is exposed to client code.

### UI and styling

- [ ] Reused existing components and variants where practical.
- [ ] Used semantic design tokens; no unjustified hardcoded visual values.
- [ ] Avoided unjustified inline styles.
- [ ] Verified desktop, tablet, and mobile behavior.
- [ ] Fixed navigation does not cover content.
- [ ] The screen presents one clear primary action.

### Accessibility

- [ ] Semantic elements and landmarks are correct.
- [ ] All actions work with keyboard alone.
- [ ] Focus is visible and managed across navigation/overlays.
- [ ] Controls and icons have accessible names.
- [ ] State is not conveyed by color alone.
- [ ] Labels, help, and errors are programmatically connected.
- [ ] Motion respects reduced-motion preferences.

### Verification

- [ ] Existing relevant tests pass.
- [ ] New domain behavior has proportionate tests.
- [ ] Production build passes.
- [ ] Manual verification covers the core user workflow.
- [ ] Browser persistence survives refresh when required.
- [ ] No unrelated files were changed.

### Documentation

- [ ] Updated all documents affected by the change.
- [ ] Recorded any new architectural decision.
- [ ] Clearly distinguished current behavior from future intent.
- [ ] Added known limitations rather than hiding unfinished behavior.

