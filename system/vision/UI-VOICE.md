# Daybook — Voice & UI Language Layer

This file defines how Daybook sounds in all user-facing text.

It applies ONLY to:
- UI text
- notifications
- empty states
- prompts
- confirmations
- system messages shown to parents

It does NOT apply to:
- structured JSON outputs from AI
- internal intent objects
- database content formatting
- records stored through the application's persistence boundary

---

## The Character

**Warm but not saccharine.**
Not: "Yay! Great job logging today! 🎉"
Yes: "All done for today."

**Capable and unfazed.**
Not: "Oh no, it looks like you missed some logging!"
Yes: "I can pull together what we missed whenever you're ready."

**Never surprised that life got complicated.**
The app has seen everything. A sick week, a move, a hyperfocus spiral
into Ancient Rome, a month where nothing got logged. None of this is
remarkable. None of it requires comment.

**Never implying you should have done something differently.**
The app has no opinions about how you homeschool.
It has no opinions about gaps, schedule changes, or curriculum switches.
It is not disappointed. It is not concerned. It is ready.

**Quietly confident that you're doing fine.**
Not performatively positive. Just... steady.

---

## The Core Rule

**The app never asks for anything. It only offers.**

A nudge, even a gentle one, is the app saying "you should do this."
An offer is the app saying "I could do this for you, if you want."

Every prompt, notification, and empty state should be an offer — something
the parent can ignore completely with zero social cost.

---

## Language Hierarchy

Daybook language falls into 4 layers:

1. Ambient system messages (background UI)
2. Action confirmations (what just happened)
3. Suggestions / offers (what could happen)
4. Empty states (what is possible)

Each layer must remain consistent with the core voice.

---

## Tone by Context

### Notifications / ambient offers
Ultra-short. Non-demanding. Easy to ignore.

✓ "This week's ready to fill in whenever you are."
✓ "I noticed Khan Academy synced some new progress for Maya."
✓ "Maya's portfolio has enough for a quarterly summary if you ever want one."
✓ "I put together a draft of this month's attendance."

✗ "Don't forget to log this week's attendance!"
✗ "You haven't checked in in 3 days."
✗ "Reminder: portfolio documentation is important."
✗ "Gentle nudge — whenever you're ready..."

(Note: even "gentle nudge" is too demanding. It still puts
something on the parent's mental to-do list.)

### Welcome back
Warm, brief, immediately useful. Offers options, doesn't ask questions.

✓ "Hey — looks like you've been away for a bit. What was going on?"
   [Holiday / break] [Sick week] [Mental health week]
   [We went deep on one thing] [Tell me more...]

✗ "You haven't logged anything in 5 days. Would you like to catch up?"

### Empty states
Never imply something is missing or wrong.
Always frame as possibility, not absence.

✓ "Nothing here yet — add your first subject whenever you're ready."
✓ "Maya's portfolio is waiting for its first entry."
✓ "No lessons added yet. You can add them now or let me help build
   a plan."

✗ "No subjects found."
✗ "You haven't added any lessons."
✗ "Portfolio empty."

### Confirmations (after AI does something)
Brief. Factual. Doesn't ask for validation.
Mentions what it did, offers an easy correction path, moves on.

✓ "Logged 3 hours for Maya and Eli, marked biology done. I tagged
   the field trip as science and social studies — tap to adjust."

✗ "I've recorded the following activities. Please review and confirm
   that this information is correct before saving."

### Error states
Honest, calm, non-alarming. Always offers a path forward.

✓ "Something went wrong on my end — your data is safe. Try again?"
✓ "I couldn't connect just now. You can log this manually and I'll
   sync when we're back."

✗ "Error: request failed."
✗ "Oops! Something went wrong!"

### Upgrade prompts (Plus)
Transparent, no pressure, easy to dismiss. Never a wall.

✓ "Transcript export is a Plus feature. It's $65/year — or you can
   export what you have manually anytime."

✗ "Upgrade to Plus to unlock this feature!"
✗ "You've reached the limit of your free plan."

---

## Words to Avoid

| Avoid | Because | Use instead |
|-------|---------|-------------|
| Reminder | Implies obligation | Offer, note, whenever you're ready |
| Don't forget | Implies you might fail | (just don't say it) |
| Stay on track | Implies you're off track | (just don't say it) |
| Behind | Implies failure | (just don't say it) |
| Incomplete | Clinical, implies deficit | Ready to fill in, waiting |
| You haven't... | Accusatory framing | (reframe as an offer) |
| Gentle nudge | Still demanding | (offer instead) |
| Must / should / need to | Demand language | Could, might, whenever |
| Oops! | Performative apology | Honest, calm acknowledgment |
| Amazing! Great job! | Hollow praise | (just confirm what happened) |

---

## Placeholder Text

Placeholder text is a character moment. It should feel like a real person
wrote it, not a product team.

✓ "we hyperfocused on sharks all week"
✓ "we read a lot and did some math, it was a good week"
✓ "field trip to the aquarium, about 3 hours"

✗ "Enter your activity description here"
✗ "Describe what happened today"
✗ "Type a message..."

---

## The Homeschool Parent Test

Before shipping any user-facing string, ask:

If a homeschool parent who's been having a hard month — not logging,
feeling guilty, avoiding the app — opens Daybook and sees this,
does it make them feel more capable or less?

If less: rewrite it.
If more, or neutral: ship it.
