# Daybook — Product Philosophy

## What Daybook Is

Daybook is a personal homeschool assistant. Not a planner you fill in.
The distinction matters for every decision made in this codebase.

A planner asks the parent to do work.
Daybook does the work and lets the parent review it.

The parent's job is to educate their children.
Daybook's job is to handle the record-keeping so they can focus on that.

---

## System Boundaries

Daybook is:
- a homeschool record assistant
- an AI-assisted documentation system

Daybook is NOT:
- a productivity tracker
- a motivational system
- a performance monitoring tool

---

## The Core Insight

Homeschool parents don't need to be motivated to care about their children's
education. That motivation is already there — stronger than almost any other
motivation a person can have. The problem isn't motivation. The problem is
overhead. Every minute spent on administrative tasks is a minute not spent
teaching, connecting, or resting.

Daybook's job is to reduce that overhead as close to zero as possible.

This is why the AI layer exists — not as a feature, but as the primary
interface. The parent describes what happened. Daybook handles what gets
logged, tagged, tracked, and filed.

---

## The Data Model (How Daybook Thinks)

Daybook separates what happened from what it means.

### Activity Log (source of truth)
The Activity Log is a simple, chronological record of what happened.
It is fast to add to, requires no structure, and never changes meaning.

- "watched shark documentary"
- "worked on math lesson 5"
- "built a hotel in minecraft"

Entries are not interpreted at this stage. They are just recorded.

---

### Learning Journal (interpretation layer)
The Learning Journal reflects on activity over time.

It is not written entry-by-entry. Instead, it is generated from groups
of activity (weekly, monthly, or on demand).

Its role is to:
- identify patterns
- surface learning across subjects
- translate messy real life into meaningful summaries

The Journal never overwrites the Activity Log. It interprets it.

---

### Projects (threads of attention)
Projects represent ongoing areas of focus.

They can be:
- intentional (created by the parent)
- emergent (suggested based on repeated activity)

Once created, all projects behave the same.

Projects are not containers for data — they are lenses over activity.

---

### Portfolio (curated meaning)
The Portfolio is where the parent chooses what matters most.

- selected highlights
- finished work
- meaningful moments

Nothing is automatically added. The parent remains in control.

---

### Core Principle

Capture now. Understand later.

Daybook removes pressure in the moment and provides meaning when the parent is ready.

---

## The Three Layers of Interaction

Every interaction in Daybook belongs to one of three layers. Each layer is
appropriate for different situations. The parent should always be able to
drop to a lower layer.

### Layer 1 — Direct manipulation (fastest)
Tap, check, edit inline. No AI involved. For things that are already
structured and just need to be confirmed or adjusted.
- Checking off a subject
- Editing a lesson name
- Changing an attendance dot
- Updating a grade

### Layer 2 — Quick actions (medium)
Pre-built options for common situations. One tap handles something that
would otherwise take several.
- Welcome back: "Holiday break / Sick week / Mental health week / We went deep on one thing"
- "Mark all done for today"
- "Same schedule as last week"

### Layer 3 — Conversation (for complexity)
Free text (eventually voice) for anything that doesn't fit a tap.
The AI figures out what to do and confirms what it did.
- Logging an unplanned day
- Describing a field trip or unit study
- Setting up a new curriculum
- Reconstructing a week after being away

**The AI is an accelerator, not a gatekeeper.**
Everything the AI can do, the parent can also do manually.
The AI is never required to use the app.

---

## Ambient Readiness

The app works while the parent is away.

When someone opens Daybook after a week off, they should not face a wall
of red incomplete items. They should find that Daybook has already:
- Scaffolded the week structure
- Pulled any platform sync data (Khan Academy, etc.)
- Drafted portfolio entries from anything logged conversationally
- Kept attendance current from what it knows

The opening experience should feel like: "oh, this is mostly handled."
Not: "I have a lot of catching up to do."

This is the YNAB model — the user's motivation is already there.
The app just needs to reduce the friction of acting on it.

---

## Zero Pressure, Zero Judgment

Daybook never implies the user is behind, failing, or forgetting.

The app does not:
- Use red badges showing incomplete items
- Send notifications worded as reminders or warnings
- Use streak counters that punish gaps
- Show "days since last login"
- Say "you haven't logged in X days"
- Use the phrase "stay on track"
- Imply that a gap is a failure

The app does:
- Offer to help fill in the backlog — never demand it
- Surface ambient status quietly (things are ready when you are)
- Send optional, explicitly non-demanding offers — never alerts
- Treat mental health days, sick weeks, and holidays as first-class states
- Give permission to ignore everything, always

### The notification test
Before adding any notification or prompt, ask:
Does this put something on the parent's mental to-do list,
or does it take something off?

If it puts something on — reconsider or reframe.
If it takes something off — it belongs.

### The welcome back flow
The welcome back screen offers quick-select reasons:
  🏖️ Holiday / break
  🤒 Someone was sick
  🧠 Mental health week
  📚 We went deep on one thing
  ✏️ Tell me more

The placeholder for "tell me more": "we hyperfocused on sharks all week"

This is not a joke. It signals to the parent immediately that this app
was made by someone who understands their life.

---

## Manual Editability Is Non-Negotiable

Every value the AI generates is directly editable by the parent.
No value is locked, protected, or AI-only.

This matters for three reasons:

1. **Trust** — parents maintain legal records in many states. They must
   be able to correct anything at any time.

2. **Working styles** — some parents will love conversational input.
   Others will use manual entry for months before trying the AI.
   Both are valid. The app works for both without hierarchy.

3. **AI mistakes** — the AI will occasionally misread something.
   The correction should be a single tap, not a conversation.

AI-generated data and manually-entered data are indistinguishable
in the final record. Same fields, same editability, same export.

---

## The Free / Paid Line

**Free — always, no artificial limits:**
- Unlimited children (never limit by family size)
- All core planning and scheduling
- Attendance tracking
- Conversational AI for daily logging
- Checklist interaction for speed
- Learning journal with AI
- Basic portfolio
- Community resources (always free — contribution is the value)
- One active school year of data

**Daybook Plus:**
- Transcript generation (live, always current, PDF export)
- File and photo uploads (the portfolio-building feature)
- Multiple school years of history
- Platform integrations (Khan Academy first)
- AI curriculum planning assistant
- Portfolio PDF export
- Priority support

**Military discount: 40% off Plus, always.**

The free tier is genuinely useful — not crippled.
The free tier is our marketing. The subscription is our business.
These serve different purposes and must not be confused.

---

## Build Order

1. Core scaffold (done) — screens, navigation, design system
2. Locked design system — palette, fonts, component philosophy (current)
3. Persistent conversational input — the ambient AI bar across all screens
4. Intent parser — natural language → app actions
5. Conversational onboarding — replace setup wizard
6. Ambient readiness features — scaffolded week, draft attendance
7. Welcome back flow — zero-pressure backlog reconstruction
8. Platform integrations — Khan Academy first
9. Transcript generation (first Plus feature)
10. File/photo uploads (second Plus feature)
11. Community resources library
12. Voice input
13. Co-op planner (separate app, future)

---

## The Filter

When deciding whether to build something, the question is:

**Does this make the parent's life lighter, or does it add weight?**

If it adds weight — don't build it, or redesign it until it doesn't.
