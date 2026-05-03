# Daybook — Decision Log

Architectural and product decisions with the reasoning behind them.
Before changing anything documented here, read the reasoning first.
Some of these will seem obvious in hindsight. They weren't always.

---

## Design System

### Decision: Plain CSS with custom properties, no Tailwind or CSS-in-JS
**Date:** Project start
**Why:** Tailwind's utility classes would create the exact problem we're
trying to avoid — changes propagating inconsistently, border radius on
15 different things. CSS custom properties give us a single source of
truth in tokens.css. Any developer (including future-Heather with more
experience) can open tokens.css, change --radius-base, and know it
updated everywhere. No abstraction layer required.

### Decision: Three-font stack (Fraunces / Crimson Pro / Mulish)
**Date:** Design phase
**Why:** Each font has a specific job with no overlap.
- Fraunces (BlackItalic): brand identity only — logo and large display numbers
- Crimson Pro: warm editorial headings — page titles, card names
- Mulish: all UI text — approachable, readable at small sizes, rounded
Combining all three in one component is a mistake. If you find yourself
using Fraunces for body text or Mulish for the logo, stop.

### Decision: Semantic class names over component-specific names
**Date:** Scaffold phase
**Why:** `.button--primary` instead of `.journal-submit-button`.
`.card--done` instead of `.subject-card-complete`. When you change how
done cards look, you change it in one place. When you add a new kind of
done card, the style is already there.

### Decision: No streak counters, ever
**Date:** Philosophy phase
**Why:** See PRODUCT.md. Streaks punish gaps. Gaps are normal in
homeschooling — illness, travel, hyperfocus weeks, mental health.
A feature that makes the app feel punishing when life happens is
anti-Daybook. If someone proposes a streak feature, the answer is no.

---

## Architecture

### Decision: AppContext for screen routing, not React Router
**Date:** Scaffold phase
**Why:** At this stage, Daybook is a single-page app with screen-level
navigation. React Router adds complexity (URL management, history,
params) that we don't need yet. AppContext's setActiveScreen is simpler
and sufficient. Migrate to React Router when deep linking (e.g., direct
link to a specific child's transcript) becomes a real requirement.

### Decision: AI calls happen server-side via Netlify Functions, not client-side
**Date:** Architecture phase
**Why:** Client-side API calls expose the Anthropic API key to anyone
who opens browser DevTools. The current prototype makes client-side
calls for local development only. Before any public release, all AI
calls must route through /api/* Netlify Functions that read the key
from environment variables. This is non-negotiable.

### Decision: Data layer is flat JS files now, Supabase later
**Date:** Scaffold phase
**Why:** The right data model is more valuable than the right database.
Starting with flat JS files lets us iterate on the shape of subjects,
lessons, entries, and children without migration overhead. When the
shape stabilizes, migrating to Supabase is straightforward. Don't add
a database until the data model is settled.

### Decision: Persistent conversational input is a layout component, not a screen feature
**Date:** Architecture phase
**Why:** The AI input bar lives at the bottom of every screen. It
belongs in Shell.jsx alongside Sidebar and TopBar, not inside
individual screen components. This way it's always accessible regardless
of which screen is active, and it maintains conversation state as the
parent navigates between screens.

---

## Product

### Decision: Unlimited children on free tier, always
**Date:** Business model phase
**Why:** Limiting by family size punishes larger families who are
least likely to afford a subscription. The homeschool community is
full of large families. Making them feel excluded by the free tier is
exactly wrong. The cost difference between 2 children and 6 children
is minimal (slightly more data storage). The goodwill difference is large.

### Decision: Community Resources is always free
**Date:** Business model phase
**Why:** A resource library gets more valuable the more people contribute
to it. Locking it behind a paywall kills the contribution incentive.
Free users contribute. Contributing free users tell other people about
Daybook. The resource library is marketing infrastructure.

### Decision: The free AI tier is genuinely capable, not crippled
**Date:** Business model phase
**Why:** The AI conversation layer is Daybook's core differentiator.
Putting the thing that makes Daybook different behind a paywall would
mean: "try our zero-pressure app — but the part that makes it
zero-pressure costs $8/month." That's a contradiction. The free tier AI
handles daily use. Plus unlocks the output layer (transcripts, exports,
storage, integrations) — the accumulated value over time.

### Decision: No notification defaults — opt-in only
**Date:** Philosophy phase
**Why:** The target audience includes a high proportion of neurodivergent
parents and parents of neurodivergent kids. Unsolicited notifications,
even friendly ones, can trigger avoidance in people with PDA and ADHD.
Daybook asks during onboarding whether the parent wants optional offers
(never called notifications). Default is off. Even when on, offers are
worded as offers — never reminders, never demands.

### Decision: Military discount is 40% off Plus, always
**Date:** Business model phase
**Why:** Military families are a core audience — frequent moves, complex
compliance across multiple states, often one income, often one parent
handling everything. The discount is both the right thing and a
marketing decision. Military spouse communities are tight-knit and
highly networked. Being known as the app that respects military families
is worth more than the revenue difference.

---

## How to Use This Document

When you're about to change something that feels like a "why did we do
it that way" situation — check here first. If it's documented, read the
reasoning. If the reasoning no longer applies, update this document when
you make the change, noting what changed and why.

If it's not documented and you make a significant decision, add it here.
Future-you will thank current-you.
