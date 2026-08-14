// Minimal Subject seeds used only when no local Subject store exists yet.
// IDs are globally unique and intentionally independent from display names.

export const SUBJECT_COLOR_OPTIONS = [
  { key: 'math', label: 'Sage', cssVar: '--subject-math' },
  { key: 'literature', label: 'Tangerine', cssVar: '--subject-lit' },
  { key: 'science', label: 'Coral', cssVar: '--subject-sci' },
  { key: 'writing', label: 'Violet', cssVar: '--subject-writing' },
  { key: 'history', label: 'Terracotta', cssVar: '--subject-history' },
  { key: 'art', label: 'Ochre', cssVar: '--subject-art' },
]

export const SUBJECT_SEEDS = [
  { id: 'subject_6d4f27a8', childId: 'maya', name: 'Algebra I', emoji: '🔢', colorKey: 'math', usualDays: ['monday', 'tuesday', 'wednesday', 'thursday'], archivedAt: null, legacySlug: 'algebra' },
  { id: 'subject_b97c31e2', childId: 'maya', name: 'Literature', emoji: '📖', colorKey: 'literature', usualDays: ['monday', 'wednesday', 'friday'], archivedAt: null, legacySlug: 'literature' },
  { id: 'subject_14ac8f63', childId: 'maya', name: 'Biology', emoji: '🧬', colorKey: 'science', usualDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'], archivedAt: null, legacySlug: 'biology' },
  { id: 'subject_e2037bd1', childId: 'maya', name: 'Writing', emoji: '✍️', colorKey: 'writing', usualDays: ['tuesday', 'thursday'], archivedAt: null, legacySlug: 'writing' },
  { id: 'subject_8fa45c09', childId: 'maya', name: 'World History', emoji: '🌍', colorKey: 'history', usualDays: ['monday', 'wednesday', 'friday'], archivedAt: null, legacySlug: 'history' },
]

export function getSubjectColorVar(colorKey) {
  return SUBJECT_COLOR_OPTIONS.find(option => option.key === colorKey)?.cssVar
    ?? SUBJECT_COLOR_OPTIONS[0].cssVar
}
