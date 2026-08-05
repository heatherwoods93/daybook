# Daybook — Current System State

> **Status note (2026-08-03):** This snapshot predates the Foundation Phase and
> overstates several connected runtime capabilities. Use
> `../CURRENT-ARCHITECTURE.md` for the authoritative current-state description.
> Preserve this file as historical context until it is intentionally replaced.

This file describes the current operational state of Daybook.
It is not historical and does not explain why decisions were made.

---

## Core System Status

Daybook is an AI-assisted homeschool record system designed to reduce administrative overhead for parents while preserving full manual control over all data.

The system currently supports:

- Conversational input for logging learning activity
- Structured intent parsing via Daybook AI (Netlify functions)
- Learning log generation with AI enrichment
- Attendance tracking
- Journal-style learning capture
- Portfolio preparation (basic structure in place)
- Manual editing of all AI-generated data

---

## AI Systems in Use

### 1. Intent System (`intent.js`)
- Converts natural language into structured actions
- Handles:
  - navigation
  - attendance updates
  - subject completion (only on explicit language)
  - learning log creation

- Uses strict JSON output format
- No UI logic beyond action instructions

---

### 2. Learning Interpretation (`find-learning.js`)
- Converts narrative descriptions into:
  - learning logs
  - subjects
  - portfolio-ready summaries
- Focused on educational meaning extraction
- Returns structured JSON only

---

## Current Product State

### Working Features
- Core UI scaffold (screens + navigation)
- AI-powered conversational logging
- Basic journal and learning log system
- Attendance tracking
- Subject tracking (manual + AI-assisted)

### In Progress / Emerging
- Persistent conversational input bar (AI interface layer)
- Portfolio system refinement
- Project-based learning structure (early design stage)
- Backfill / catch-up flows (partially supported conceptually)

---

## Key Architectural Direction

The system is evolving toward:

- project-based learning representation
- multi-granularity logs (daily, weekly, unit-based)
- AI-assisted but user-controlled record building
- undo-based correction instead of confirmation prompts

---

## Known Constraints

- AI outputs are always editable
- No AI-generated data is considered authoritative
- Backfilling must avoid hallucinated detail
- System prioritizes flexibility over strict structure

---

## Current Design Philosophy (live)

- Zero pressure UI
- No guilt language
- No behavioral nudging
- AI acts as interpreter, not authority
- User retains final control over all records

---

## Notes for Developers

This system is still evolving. When making changes:

- Preserve manual editability of all AI outputs
- Do not introduce irreversible AI actions
- Maintain separation between logs, projects, and portfolio concepts (in progress)
