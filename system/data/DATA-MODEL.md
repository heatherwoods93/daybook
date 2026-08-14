# Daybook Data Model

**Last Updated:** 2026-08-14

## Core Entities

---

## 1. Learning Log

Represents a learning event or aggregation of events.

### Fields
- id
- title
- description
- date_range (optional)
- granularity: daily | weekly | unit
- subject
- tags[]
- project_id (optional)
- evidence_level: direct | aggregated | inferred
- confidence: 0–1
- raw_input (original user text)
- ai_generated: boolean
- parent_edited: boolean

---

## 2. Project

Represents a long-running learning thread.

Examples:
- Book writing
- Fractions mastery
- Ocean unit study

### Fields
- id
- title
- status: active | paused | completed
- description
- start_date
- end_date (optional)
- related_logs[]
- summary (AI generated + editable)
- tags[]

---

## 3. Portfolio Entry

Represents curated presentation layer.

### Fields
- id
- project_id
- title
- summary
- highlights[]
- media_links[]
- generated_from_logs: boolean

---

## 4. Attendance Record

### Fields
- date
- status: school | sick | holiday | field_trip | mental_health | partial
- notes (optional)

---

## 5. Subject

Represents one child's active or archived area of study. Subject identity is independent of its display name, so different children may use the same name without sharing a record.

### Fields

- `id`: globally unique opaque identifier
- `childId`: required configured child identifier
- `name`: required display name
- `emoji`: optional compact visual identity
- `colorKey`: token-backed Subject color key
- `usualDays[]`: zero or more lowercase weekday identifiers used only as a planning guide
- `archivedAt`: ISO timestamp when archived; `null` while active
- `legacySlug`: optional migration alias for prototype routes

Usual days do not create dated plans or populate Today. Archived Subjects are retained but excluded from active overview/detail selectors. Dated planning belongs to the future Assignment domain.

---

## Relationships

- Logs → optionally belong to Projects
- Projects → generate Portfolio Entries
- Logs → may contribute to Portfolio indirectly
- Subjects → belong to one Child
