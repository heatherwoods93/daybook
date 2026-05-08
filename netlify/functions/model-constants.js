// netlify/functions/model-constants.js
// Central model defaults for Daybook AI.
//
// ENTRY_MODEL is for lightweight entry structuring only:
// concise title, gentle cleanup, obvious tags/subjects, and obvious child/area inference.
// Defaulting to Claude 3 Haiku keeps the free/basic entry flow broadly available.
//
// INSIGHT_MODEL is reserved for future/premium deeper work:
// Find the Learning, weekly synthesis, portfolio reflections, and pattern recognition.
//
// Override in Netlify with DAYBOOK_ENTRY_MODEL or DAYBOOK_INSIGHT_MODEL if needed.

export const ENTRY_MODEL = process.env.DAYBOOK_ENTRY_MODEL || 'claude-3-haiku-20240307'
export const INSIGHT_MODEL = process.env.DAYBOOK_INSIGHT_MODEL || 'claude-sonnet-4-20250514'
