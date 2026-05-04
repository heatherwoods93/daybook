# Product / Business Decisions

This file contains monetization, pricing, and product-tier decisions.

It is separate from system architecture decisions.
It does NOT define AI behavior or system logic.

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
