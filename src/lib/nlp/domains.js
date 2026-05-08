// src/lib/nlp/domains.js
//
// Daybook deterministic learning domains.
//
// Philosophy:
// - Consistency over exhaustiveness
// - Canonical educational concepts only
// - Keep domains simple and predictable
// - Activities handled separately
// - AI enrichment can add nuance later

export const LEARNING_DOMAINS = [
  // ===========================================================================
  // SCIENCE
  // ===========================================================================

  {
    id: 'science',
    label: 'Science',

    directEvidence: [
      'science',
    ],

    suppresses: [],
  },

  {
    id: 'biology',
    label: 'Biology',

    directEvidence: [
      'biology',
      'organism',
      'life science',
    ],

    suppresses: ['science'],
  },

  {
    id: 'zoology',
    label: 'Zoology',

    directEvidence: [
      'zoology',
      'animal science',
      'animal studies',
      'wildlife biology',
      'wildlife',
      'taxonomy',
      'classification',
      'ornithology',
      'herpetology',
      'entomology',
      'ichthyology',
      'primatology',
      'ethology',
      'habitat',
      'ecosystem',
      'food chain',
      'food web',
      'predator',
      'prey',
      'migration',
      'adaptation',
      'camouflage',
      'metamorphosis',
      'symbiosis',
      'biodiversity',
      'endangered',
      'extinct',
    ],

    suppresses: ['biology', 'science'],
  },

  {
    id: 'marine-biology',
    label: 'Marine Biology',

    directEvidence: [
      'marine biology',
      'marine life',
      'aquatic life',
      'ocean ecosystem',
      'reef ecosystem',
    ],

    suppresses: ['zoology', 'biology', 'science'],
  },

  {
    id: 'anatomy',
    label: 'Anatomy',

    directEvidence: [
      'anatomy',
      'skeletal system',
      'digestive system',
      'respiratory system',
      'circulatory system',
      'nervous system',
      'exoskeleton',
      'life cycle',
    ],

    suppresses: ['biology', 'science'],
  },

  {
    id: 'botany',
    label: 'Botany',

    directEvidence: [
      'botany',
      'plant science',
      'photosynthesis',
      'pollination',
      'plant anatomy',
      'seed germination',
    ],

    suppresses: ['biology', 'science'],
  },

  {
    id: 'ecology',
    label: 'Ecology',

    directEvidence: [
      'ecology',
      'ecosystem',
      'biome',
      'wetlands',
      'rainforest',
      'savanna',
      'conservation',
      'biodiversity',
    ],

    suppresses: ['biology', 'science'],
  },

  {
    id: 'chemistry',
    label: 'Chemistry',

    directEvidence: [
      'chemistry',
      'medicinal chemistry',
      'chemical reaction',
      'periodic table',
      'molecule',
      'compound',
      'acid',
      'base',
      'density',
      'solution',
      'mixture',
      'states of matter',
    ],

    suppresses: ['science'],
  },

  {
    id: 'physics',
    label: 'Physics',

    directEvidence: [
      'physics',
      'force',
      'motion',
      'energy',
      'gravity',
      'magnetism',
      'electricity',
      'kinetic energy',
      'potential energy',
      'simple machines',
    ],

    suppresses: ['science'],
  },

  {
    id: 'astronomy',
    label: 'Astronomy',

    directEvidence: [
      'astronomy',
      'solar system',
      'planet',
      'galaxy',
      'space science',
      'black hole',
      'nebula',
    ],

    suppresses: ['science'],
  },

  {
    id: 'earth-science',
    label: 'Earth Science',

    directEvidence: [
      'earth science',
      'geology',
      'meteorology',
      'paleontology',
      'weather',
      'climate',
      'volcano',
      'earthquake',
      'erosion',
      'rock cycle',
      'water cycle',
    ],

    suppresses: ['science'],
  },

  {
    id: 'engineering',
    label: 'Engineering',

    directEvidence: [
      'engineering',
      'engineering challenge',
      'structure',
      'prototype',
      'mechanism',
      'machine',
      'roller coaster',
    ],

    suppresses: ['science'],
  },

  // ===========================================================================
  // MATH
  // ===========================================================================

  {
    id: 'math',
    label: 'Math',

    directEvidence: [
      'math',
      'mathematics',
      'equation',
      'calculation',
    ],

    suppresses: [],
  },

  {
    id: 'geometry',
    label: 'Geometry',

    directEvidence: [
      'geometry',
      'angle',
      'area',
      'perimeter',
      'volume',
      'coordinate plane',
      'geometric shape',
      'symmetry',
    ],

    suppresses: ['math'],
  },

  {
    id: 'measurement',
    label: 'Measurement',

    directEvidence: [
      'measurement',
      'length',
      'width',
      'height',
      'distance',
      'mass',
      'temperature',
      'scale',
      'unit conversion',
    ],

    suppresses: ['math'],
  },

  {
    id: 'statistics',
    label: 'Statistics',

    directEvidence: [
      'statistics',
      'data analysis',
      'average',
      'mean',
      'median',
      'mode',
      'graph',
      'chart',
    ],

    suppresses: ['math'],
  },

  {
    id: 'economics',
    label: 'Economics',

    directEvidence: [
      'economics',
      'profit',
      'income',
      'cost',
      'pricing',
      'supply and demand',
      'resource management',
    ],

    suppresses: ['finance', 'math'],
  },

  {
    id: 'finance',
    label: 'Finance',

    directEvidence: [
      'finance',
      'budget',
      'savings',
      'banking',
      'allowance',
      'financial literacy',
      'spending',
    ],

    suppresses: ['math'],
  },

  {
    id: 'business-management',
    label: 'Business Management',

    directEvidence: [
      'business management',
      'inventory management',
      'cash register',
      'customer service',
      'store management',
      'inventory',
      'stock management',
    ],

    suppresses: ['economics', 'finance', 'math'],
  },

  {
    id: 'systems-thinking',
    label: 'Systems Thinking',

    directEvidence: [
      'systems thinking',
      'workflow',
      'optimization',
      'resource allocation',
    ],

    suppresses: [],
  },

  // ===========================================================================
  // LANGUAGE ARTS
  // ===========================================================================

  {
    id: 'reading',
    label: 'Reading',

    directEvidence: [
      'reading',
      'read aloud',
      'independent reading',
      'novel study',
    ],

    suppresses: ['language-arts'],
  },

  {
    id: 'literature',
    label: 'Literature',

    directEvidence: [
      'literature',
      'literary analysis',
      'poetry',
      'fiction',
      'nonfiction',
      'theme',
      'plot',
      'character development',
    ],

    suppresses: ['reading', 'language-arts'],
  },

  {
    id: 'writing',
    label: 'Writing',

    directEvidence: [
      'writing',
      'essay',
      'paragraph',
      'draft',
      'revision',
      'outline',
      'summary',
    ],

    suppresses: ['language-arts'],
  },

  {
    id: 'creative-writing',
    label: 'Creative Writing',

    directEvidence: [
      'creative writing',
      'storytelling',
      'worldbuilding',
      'dialogue',
      'narrative',
    ],

    suppresses: ['writing', 'language-arts'],
  },

  {
    id: 'grammar',
    label: 'Grammar',

    directEvidence: [
      'grammar',
      'parts of speech',
      'punctuation',
      'capitalization',
      'sentence structure',
    ],

    suppresses: ['language-arts'],
  },

  {
    id: 'vocabulary',
    label: 'Vocabulary',

    directEvidence: [
      'vocabulary',
      'definition',
      'synonym',
      'antonym',
    ],

    suppresses: ['language-arts'],
  },

  {
    id: 'communication',
    label: 'Communication',

    directEvidence: [
      'communication',
      'public speaking',
      'presentation',
      'debate',
      'speech',
    ],

    suppresses: ['language-arts'],
  },

  // ===========================================================================
  // HISTORY / SOCIAL STUDIES
  // ===========================================================================

  {
    id: 'history',
    label: 'History',

    directEvidence: [
      'history',
      'historical',
      'timeline',
      'civilization',
      'artifact',
      'primary source',
      'revolution',
      'war',
    ],

    suppresses: ['social-studies'],
  },

  {
    id: 'geography',
    label: 'Geography',

    directEvidence: [
      'geography',
      'map skills',
      'continent',
      'country',
      'territory',
      'latitude',
      'longitude',
    ],

    suppresses: ['social-studies'],
  },

  {
    id: 'civics',
    label: 'Civics',

    directEvidence: [
      'civics',
      'government',
      'constitution',
      'citizenship',
      'election',
      'civil rights',
    ],

    suppresses: ['social-studies'],
  },

  {
    id: 'military-history',
    label: 'Military History',

    directEvidence: [
      'military history',
      'military aircraft',
      'fighter jet',
      'air force',
      'army',
      'navy',
      'kc-135',
    ],

    suppresses: ['history', 'social-studies'],
  },

  // ===========================================================================
  // ARTS
  // ===========================================================================

  {
    id: 'art',
    label: 'Art',

    directEvidence: [
      'art',
      'drawing',
      'painting',
      'illustration',
      'sketch',
      'watercolor',
      'sculpture',
    ],

    suppresses: ['arts', 'projects-creative'],
  },

  {
    id: 'design',
    label: 'Design',

    directEvidence: [
      'design',
      'graphic design',
      'layout',
      'composition',
      'interface design',
    ],

    suppresses: ['arts', 'projects-creative'],
  },

  {
    id: 'character-design',
    label: 'Character Design',

    directEvidence: [
      'character design',
      'character development',
    ],

    suppresses: [
      'design',
      'art',
      'arts',
      'projects-creative',
    ],
  },

  {
    id: 'music',
    label: 'Music',

    directEvidence: [
      'music',
      'music theory',
      'instrument',
      'rhythm',
      'melody',
      'band practice',
      'choir',
    ],

    suppresses: ['arts'],
  },

  {
    id: 'theater',
    label: 'Theater',

    directEvidence: [
      'theater',
      'musical theater',
      'acting',
      'performance',
      'stage performance',
      'script',
    ],

    suppresses: ['arts'],
  },

  {
    id: 'crafts',
    label: 'Crafts',

    directEvidence: [
      'crafts',
      'crochet',
      'knitting',
      'sewing',
      'fiber arts',
      'origami',
    ],

    suppresses: [
      'arts',
      'projects-creative',
      'hands-on-learning',
    ],
  },

  // ===========================================================================
  // TECHNOLOGY
  // ===========================================================================

  {
    id: 'coding',
    label: 'Coding',

    directEvidence: [
      'coding',
      'programming',
      'computer science',
      'javascript',
      'python',
      'html',
      'css',
    ],

    suppresses: ['technology'],
  },

  {
    id: 'game-design',
    label: 'Game Design',

    directEvidence: [
      'game design',
      'simulator game',
      'level design',
      'game mechanics',
    ],

    suppresses: ['technology'],
  },

  // ===========================================================================
  // LIFE SKILLS
  // ===========================================================================

  {
    id: 'cooking',
    label: 'Cooking',

    directEvidence: [
      'cooking',
      'baking',
      'recipe',
      'meal prep',
    ],

    suppresses: ['life-skills'],
  },

  {
    id: 'home-economics',
    label: 'Home Economics',

    directEvidence: [
      'home economics',
      'laundry',
      'household management',
      'cleaning routine',
      'meal planning',
    ],

    suppresses: ['life-skills'],
  },

  {
    id: 'gardening',
    label: 'Gardening',

    directEvidence: [
      'gardening',
      'compost',
      'planting',
      'garden bed',
    ],

    suppresses: ['life-skills', 'botany'],
  },

  // ===========================================================================
  // WELLNESS
  // ===========================================================================

  {
    id: 'sports',
    label: 'Sports',

    directEvidence: [
      'soccer',
      'basketball',
      'baseball',
      'football',
      'tennis',
      'swimming',
      'martial arts',
    ],

    suppresses: ['physical-education'],
  },

  {
    id: 'health',
    label: 'Health',

    directEvidence: [
      'nutrition',
      'wellness',
      'hydration',
      'healthy habits',
      'mental health',
    ],

    suppresses: [],
  },
]

export const ACTIVITY_SIGNALS = {
  research: [
    'research',
    'study',
    'deep dive',
    'learn',
  ],

  building: [
    'build',
    'construct',
    'assemble',
    'create',
  ],

  practice: [
    'practice',
    'rehearse',
    'drill',
    'repeat',
  ],

  observation: [
    'observe',
    'watch',
    'explore',
    'tour',
    'visit',
  ],

  creative: [
    'draw',
    'paint',
    'design',
    'craft',
    'write',
  ],

  management: [
    'manage',
    'organize',
    'plan',
    'optimize',
  ],
}