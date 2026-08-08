# Daybook System Index

## Foundation Documents

Read these before implementation work:

- `DECISIONS.md` — active architectural decisions and migration plans
- `DESIGN-SYSTEM.md` — visual, responsive, component, and accessibility standards
- `CODEX-IMPLEMENTATION-HANDBOOK.md` — contributor workflow and checklist
- `CURRENT-ARCHITECTURE.md` — how the application works today
- `FOUNDATION-PHASE.md` — current scope and next phase

The single authority order for resolving conflicts appears in the Rules of
Authority section below.

This file is the entry point for understanding how Daybook is structured.

If you're a developer (or Claude Code) making changes, read this first.

It defines:
- what each system layer is responsible for
- where to find the source of truth for different decisions
- how to avoid conflicting assumptions across the codebase

---

# 🧠 System Philosophy (Read First)

Daybook is a homeschool record assistant powered by AI.

Its core principles:
- zero-pressure UX
- no guilt or performance language
- AI as interpreter, not authority
- manual editability of all data
- backfilling is normal, not exceptional

These principles are enforced across ALL layers of the system.

---

# 🧱 System Layers

Daybook is organized into 6 conceptual layers:

---

## 1. Vision Layer (WHAT the product is)

📍 `/system/vision/`

Defines:
- product identity
- UX philosophy
- language tone
- what Daybook is and is not

Key files:
- product.md → core product philosophy
- voice.md → UI language + tone rules

---

## 2. Behavior Layer (HOW AI behaves)

📍 `/system/behavior/`

Defines:
- AI constraints
- intent interpretation rules
- interaction logic (suggestion vs execution vs clarification)

Key files:
- ai-behavior.md
- interaction-rules.md

---

## 3. Architecture Layer (HOW the system is built)

📍 `/system/architecture/`

Defines:
- frontend structure
- styling system
- routing approach
- AI integration patterns
- structural UI decisions

Key files:
- system-architecture.md

---

## 4. Data Layer (WHAT exists in the system)

📍 `/system/data/`

Defines:
- data models
- schemas
- intent structure
- relationships between entities

Key files:
- data-model.md
- intent.schema.json

---

## 5. Product Layer (HOW the product is monetized)

📍 `/system/product/`

Defines:
- free vs paid feature boundaries
- pricing logic
- feature gating rules

Key files:
- pricing-decisions.md

---

## 6. Context Layer (WHAT is currently true)

📍 `/system/context/`

Defines:
- current system state
- historical decisions
- live assumptions about implementation

Key files:
- system-snapshot.md
- decisions-log.md

⚠️ This layer is informational only. It does NOT define rules.

---

# ⚖️ Rules of Authority

When conflicts appear, use this priority order:

1. **Product vision and voice** — `vision/PRODUCT.md`, `vision/UI-VOICE.md`, and applicable product constraints define what Daybook is and how it communicates.
2. **Active architectural decisions** — `DECISIONS.md` records accepted structural choices and supersedes conflicting prototype-era architecture decisions.
3. **Design system** — `DESIGN-SYSTEM.md` defines required visual, responsive, component, and accessibility standards.
4. **Implementation handbook** — `CODEX-IMPLEMENTATION-HANDBOOK.md` defines the required contribution and implementation workflow.
5. **Current architecture** — `CURRENT-ARCHITECTURE.md` describes how the repository works now; it is descriptive and does not override higher-level standards.
6. **Current phase** — `FOUNDATION-PHASE.md` defines the work currently in and out of scope.
7. **Behavior and data specifications** — files under `behavior/` and `data/` govern their respective domains unless superseded by a higher-authority active decision.
8. **Historical context** — files under `context/` and explicitly superseded architecture documents explain prior state and reasoning but do not define current implementation rules.

Task-specific user instructions determine the requested work. This authority
order resolves conflicts among repository documents; it does not expand or
replace the scope of a task.

---

# 🧠 Key Mental Model

Think of the system like this:

- Vision = what we believe
- Behavior = how the AI must act
- Architecture = how the app is built
- Data = what the system knows
- Product = how it is packaged
- Context = what is currently happening

---

# 🚫 Common Mistakes to Avoid

- Do NOT mix pricing rules into AI behavior
- Do NOT use context as a source of truth
- Do NOT define UX philosophy inside architecture files
- Do NOT let voice rules influence system logic
- Do NOT treat any single file as “global truth”

---

# 🧭 For Claude Code / Developers

Before making changes, ask:

1. Which layer does this belong to?
2. What file defines the authoritative rule?
3. Am I changing behavior, structure, or philosophy?

If unclear, default to:
- preserve existing behavior
- avoid cross-layer changes
- isolate impact to one layer only

---

# 🧩 System Summary

Daybook is intentionally layered so that:

- product philosophy stays stable
- AI behavior is predictable
- architecture can evolve without breaking UX
- data model can change without affecting tone
- monetization does not leak into behavior logic
