# Daybook — Design Decisions Log

This file captures historical reasoning behind architectural and product decisions.

It is NOT used for runtime behavior. It exists to preserve intent over time.

---

## 1. AI as Primary Interface

### Decision
Daybook uses conversational AI as the primary way to log learning activity.

### Reasoning
Homeschool parents often operate in fragmented, high-interruption environments. Structured UI forms create friction. Conversational input reduces cognitive load and increases consistency of logging.

---

## 2. Intent System Architecture

### Decision
Natural language is parsed into structured intents via `/intent.js`.

### Reasoning
We need a deterministic layer between free-form input and database mutations to ensure:
- consistency
- safety
- predictable UI behavior

---

## 3. No Confirmation for Strong Intent

### Decision
Explicit phrases like “finished”, “completed”, “done” trigger immediate actions.

### Reasoning
These are unambiguous signals. Confirmation adds unnecessary friction and reduces flow, especially in voice-based input scenarios.

---

## 4. Undo Instead of Confirmation

### Decision
All AI-triggered mutations are reversible via undo.

### Reasoning
Maintains speed while preserving safety. Reduces cognitive burden compared to confirmation prompts.

---

## 5. Separation of Learning Logs and Portfolio

### Decision
Learning logs represent raw activity; portfolio represents curated presentation.

### Reasoning
Combining them creates confusion between “what happened” and “what matters.” Separation allows both accurate logging and meaningful presentation.

---

## 6. Introduction of Project-Based Learning (emerging)

### Decision
Projects will become first-class entities representing long-running learning threads.

### Reasoning
Homeschool learning is often thematic and multi-day/week. Projects better represent reality than isolated daily logs.

---

## 7. Backfill as First-Class Behavior

### Decision
Users can log past learning in aggregated form (weekly/unit-level).

### Reasoning
Parents often forget to log daily activity. Forcing day-level reconstruction leads to hallucination and frustration.

---

## 8. Zero-Pressure Language System

### Decision
All UI language must avoid guilt, urgency, or performance framing.

### Reasoning
Homeschooling is emotionally sensitive. Language shapes perceived competence. The system must never imply failure or delay.

---

## 9. AI Non-Authority Principle

### Decision
AI-generated data is always editable and never treated as final truth.

### Reasoning
Ensures trust, correctness, and alignment with legal/educational record needs.

---

## 10. Multi-Granularity Learning Representation (in progress)

### Decision
Learning will support daily, weekly, and project-level representation.

### Reasoning
Real-world homeschooling is not strictly daily. Aggregation reflects lived reality more accurately.

---

## Current Open Questions

- Exact structure of project-to-log relationships
- Portfolio generation rules (automatic vs manual curation)
- Degree of AI auto-grouping for learning logs