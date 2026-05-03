// src/data/subjects.js
// Seed data for subjects, keyed by child id.
// Each subject has a stable color token key that maps to
// --subject-* variables in tokens.css.

export const SUBJECTS_BY_CHILD = {
  maya: [
    {
      id: 'algebra',
      name: 'Algebra I',
      emoji: '🔢',
      colorVar: '--subject-math',       // maps to CSS variable
      curriculum: 'Khan Academy',
      currentLesson: 'Lesson 47 — Solving Systems of Equations',
      completedLessons: 47,
      totalLessons: 120,
      done: true,
    },
    {
      id: 'literature',
      name: 'Literature',
      emoji: '📖',
      colorVar: '--subject-lit',
      curriculum: 'The Count of Monte Cristo — Custom',
      currentLesson: 'Ch. 12–14 reading + narration',
      completedLessons: 12,
      totalLessons: 40,
      unit: 'weeks',
      done: true,
    },
    {
      id: 'biology',
      name: 'Biology',
      emoji: '🧬',
      colorVar: '--subject-sci',
      curriculum: 'Apologia',
      currentLesson: 'Unit 4, Lesson 3 — Cell Division & Mitosis',
      completedLessons: 32,
      totalLessons: 90,
      done: false,
    },
    {
      id: 'writing',
      name: 'Writing',
      emoji: '✍️',
      colorVar: '--subject-writing',
      curriculum: 'IEW',
      currentLesson: 'Essay draft — compare/contrast historical fiction',
      completedLessons: null,
      totalLessons: null,
      progressLabel: 'Portfolio-based',
      done: false,
    },
    {
      id: 'history',
      name: 'World History',
      emoji: '🌍',
      colorVar: '--subject-history',
      curriculum: 'Custom unit studies',
      currentLesson: 'Napoleonic Era — video + timeline activity',
      completedLessons: 18,
      totalLessons: 60,
      done: false,
    },
  ],
  eli: [],   // placeholder — populated when Eli's data is built
  nora: [],  // placeholder
}

// ── Lessons for subject detail view ────────────────────────────
export const LESSONS_BY_SUBJECT = {
  literature: [
    { id: 'l1', num: 1, name: 'Introduction — Historical Context & Napoleonic France', complete: true },
    { id: 'l2', num: 2, name: 'Chapters 1–3 reading + narration', complete: true },
    { id: 'l3', num: 3, name: 'Character map — Dantès, Mercédès, Fernand, Danglars', complete: true },
    { id: 'l4', num: 4, name: 'Chapters 4–8 reading + discussion questions', link: 'Resource', complete: false },
    { id: 'l5', num: 5, name: "The Château d'If — research the real prison", link: 'Wikipedia', complete: false },
    { id: 'l6', num: 6, name: 'Chapters 9–14 reading', complete: false },
    { id: 'l7', num: 7, name: 'Essay — themes of justice and revenge', complete: false },
  ],
}
