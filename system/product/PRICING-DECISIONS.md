# Product / Business Decisions

This file contains monetization, pricing, and product-tier decisions.

It is separate from system architecture decisions.
It does NOT define AI behavior or system logic.

---

## AI Cost & Usage Strategy

### Decision: AI is not required for core functionality
Daybook must remain fully usable without AI.

Logging, subjects, projects, and planning must work with zero API usage.

AI enhances the experience — it does not enable it.

---

### Decision: AI is used for interpretation, not capture
AI is not used when logging activities.

Instead, AI is used to:
- summarize activity over time
- identify patterns
- generate journal entries
- assist with portfolio creation

This ensures:
- faster interactions
- lower cost
- more accurate context

---

### Decision: AI runs in batches, not constantly
AI is triggered:
- on demand (e.g., "Find the learning")
- or periodically (weekly reflection)

AI is not called on every user action.

---

### Decision: Model usage is tiered

**Haiku (default)**
- simple summaries
- short journal entries
- low-cost transformations

**Sonnet (premium / Plus)**
- weekly/monthly reflections
- unschooling interpretation
- cross-domain insights
- portfolio-ready writing

---

### Decision: Paid features justify AI cost

Free tier includes:
- full activity logging
- subjects and planning
- manual journal use

Paid tier includes:
- AI-powered reflection
- "Find the learning"
- portfolio generation
- deeper insights

The free tier must stand on its own. AI is an enhancement, not a gate.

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
