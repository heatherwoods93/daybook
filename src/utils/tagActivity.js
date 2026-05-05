const ACTION_PATTERNS = [
  ['watched', /\b(watched|viewed|saw)\b/],
  ['read', /\b(read|reading)\b/],
  ['wrote', /\b(wrote|written|writing|drafted)\b/],
  ['built', /\b(built|building|made|created|constructed)\b/],
  ['played', /\b(played|playing)\b/],
  ['discussed', /\b(discussed|talked|conversation|conversation about)\b/],
]

export const LEARNING_CONTEXT = [
  'read', 'reading',
  'watched', 'watching',
  'documentary',
  'studied', 'study',
  'learned',
  'observed',
  'researched',
  'experiment',
  'habitat',
  'ecosystem',
]

export const DOMAIN_KEYWORDS = {
  math: [
    'math', 'algebra', 'pre-algebra', 'geometry',
    'multiplication', 'division', 'add', 'subtract',
    'fraction', 'fractions', 'decimal', 'percent',
    'equation', 'formula', 'problem', 'worksheet',
    'measure', 'measured', 'measuring', 'length', 'width',
    'height', 'distance', 'inches', 'feet',
    'time', 'clock', 'money', 'budget',
    'cost', 'price', 'estimate', 'count',
  ],

  science: [
    'science', 'experiment', 'lab', 'test',
    'observe', 'observation',
    'nature', 'outdoor', 'wildlife',
    'zoo', 'zoology',
    'garden', 'gardening',
    'plant', 'plants', 'tree', 'trees',
    'flower', 'flowers', 'leaf', 'leaves', 'seed', 'seeds',
    'roots', 'stem', 'stems', 'photosynthesis',
    'animal', 'animals', 'pet', 'pets',
    'insect', 'insects', 'bug', 'bugs',
    'butterfly', 'butterflies', 'bee', 'bees',
    'ant', 'ants', 'ladybug', 'ladybugs',
    'caterpillar', 'caterpillars',
    'bird', 'birds', 'penguin', 'penguins',
    'fish', 'ocean animals', 'marine animals',
    'whale', 'whales', 'dolphin', 'dolphins',
    'octopus', 'jellyfish', 'sea turtle', 'sea turtles',
    'frog', 'frogs', 'amphibian', 'amphibians',
    'shark', 'sharks',
    'snake', 'snakes', 'lizard', 'lizards',
    'bearded dragon', 'bearded dragons',
    'reptile', 'reptiles',
    'mammal', 'mammals', 'capybara', 'capybaras',
    'dinosaur', 'dinosaurs', 'prehistoric',
    'prehistoric animals', 'fossil', 'fossils',
    'habitat', 'habitats', 'ecosystem', 'ecosystems',
    'food chain', 'food web',
    'weather', 'rain', 'storm', 'storms',
    'cloud', 'clouds', 'wind', 'tornado', 'tornadoes',
    'hurricane', 'hurricanes', 'climate',
    'space', 'planet', 'planets', 'moon', 'star', 'stars',
    'solar system', 'sun', 'mars', 'jupiter', 'saturn',
    'earth', 'orbit', 'astronomy',
    'geology', 'volcano', 'volcanoes', 'lava',
    'rock', 'rocks', 'mineral', 'minerals',
    'crystal', 'crystals', 'earthquake', 'earthquakes',
    'body', 'health', 'human body',
    'heart', 'lungs', 'brain', 'skeleton', 'bones',
    'muscles', 'digestion', 'nutrition', 'immune system',
    'simple machine', 'simple machines',
    'lever', 'pulley', 'wheel and axle', 'inclined plane',
    'magnet', 'magnets', 'magnetism',
    'electricity', 'circuit', 'circuits',
    'chemical', 'chemistry', 'reaction', 'reactions',
    'materials', 'density', 'matter',
    'solid', 'liquid', 'gas', 'states of matter',
  ],

  language: [
    'read', 'reading', 'book', 'novel',
    'chapter', 'story', 'writing', 'write',
    'journal', 'essay', 'paper',
    'research', 'report',
    'spelling', 'grammar', 'vocabulary',
    'summary', 'summarize',
    'speech', 'speaking', 'presentation',
    'debate', 'discussion',
    'character', 'plot', 'scene',
    'outline', 'worldbuilding',
  ],

  history: [
    'history', 'historical', 'timeline',
    'ancient', 'medieval', 'middle ages',
    'civilization', 'civilizations',
    'war', 'battle', 'revolution', 'rebellion',
    'civil war', 'world war', 'wwi', 'wwii',
    'government', 'politics', 'president', 'presidents',
    'constitution', 'law', 'laws',
    'geography', 'map', 'maps', 'country', 'countries',
    'continent', 'continents',
    'culture', 'cultures', 'tradition', 'traditions',
    'mythology', 'archaeology', 'artifact', 'artifacts',
    'museum',
    'community', 'society',
  ],

  art: [
    'draw', 'drew', 'drawing', 'sketch',
    'paint', 'painted', 'painting', 'picture',
    'watercolor', 'acrylic', 'oil pastel', 'oil pastels',
    'color', 'coloring',
    'craft', 'crafting',
    'sculpt', 'sculpture', 'clay',
    'collage', 'animation',
    'design', 'illustration',
    'diorama',
    'photography', 'photo',
    'photoshop', 'procreate', 'blender', 'canva',
  ],

  music: [
    'music', 'song', 'sing', 'singing',
    'piano', 'guitar', 'drums',
    'instrument', 'practice',
    'rhythm', 'beat',
    'compose', 'composition',
    'listen', 'listening',
  ],

  coding: [
    'code', 'coding', 'program', 'programming',
    'python', 'javascript', 'html', 'css',
    'computer', 'typing',
    'scratch', 'robot', 'robotics',
    'ai', 'machine learning',
    'software', 'app', 'apps', 'game design',
    'technology', 'tech', 'website', 'webpage',
  ],

  life: [
    'cook', 'cooking', 'bake', 'baking',
    'recipe', 'recipes', 'meal', 'meals',
    'clean', 'cleaning', 'laundry',
    'dishes', 'organize',
    'shopping', 'grocery',
    'budget', 'budgeting', 'money', 'tax', 'taxes',
    'bank', 'banking',
    'job', 'work', 'resume',
    'drive', 'driving',
    'garden', 'gardening',
    'sew', 'sewing',
    'repair', 'fix', 'build',
    'tools', 'hammer', 'hammering', 'sanding', 'cut',
    'saw', 'drill', 'drilling',
    'wood', 'woodworking', '2x4', '2x4s',
  ],

  physical: [
    'sport', 'sports', 'soccer', 'basketball',
    'baseball', 'football',
    'run', 'running', 'walk', 'walking',
    'bike', 'biking', 'skateboard',
    'swim', 'swimming',
    'dance', 'exercise',
    'practice', 'training',
  ],

  social: [
    'friend', 'friends', 'group',
    'team', 'teamwork',
    'community', 'youth',
    'help', 'helped', 'volunteer',
    'discussion', 'conversation',
    'talked', 'shared',
    'cooperate',
    'dnd', 'game night',
  ],

  theater: [
    'act', 'acting', 'play',
    'script', 'performance',
    'stage', 'rehearsal',
    'recite', 'presentation',
  ],

  creative: [
    'build', 'building', 'made',
    'create', 'creating',
    'project', 'design',
    'invent', 'imagine',
    'game', 'world', 'story',
  ],
}

export const FORMAT_KEYWORDS = {
  book: ['book', 'novel', 'chapter'],
  video: ['video', 'youtube', 'documentary'],
  experiment: ['experiment', 'lab'],
  game: ['game', 'minecraft'],
  project: ['project', 'build'],
  handsOn: ['built', 'made', 'assembled', 'sanded', 'hammered', 'cut'],
  fieldTrip: ['trip', 'museum', 'zoo', 'park'],
  conversation: ['talked', 'discussed'],
  practice: ['practice', 'rehearsal'],
}

const TAG_LABELS = {
  handsOn: 'hands-on',
  fieldTrip: 'field trip',
  life: 'life skills',
  language: 'language arts',
  coding: 'coding/tech',
  creative: 'creative work',
}

const ART_CONTEXT = [
  'painted', 'paint', 'painting',
  'drew', 'draw', 'drawing',
  'picture', 'sketch', 'craft', 'diorama',
]

const ANIMAL_NATURE_CONTEXT = [
  'nature', 'wildlife',
  'animal', 'animals', 'pet', 'pets',
  'insect', 'insects', 'bug', 'bugs',
  'bird', 'birds', 'fish',
  'frog', 'frogs', 'shark', 'sharks',
  'snake', 'lizard', 'mammal',
  'dinosaur', 'dinosaurs', 'prehistoric',
  'fossil', 'fossils',
  'plant', 'plants', 'tree', 'trees',
]

const RECIPE_CONTEXT = [
  'cook', 'cooking', 'bake', 'baking',
  'recipe', 'recipes', 'cake',
]

const RECIPE_MATH_CONTEXT = [
  'double', 'doubled', 'half', 'halved',
  'measure', 'measuring',
  'cup', 'cups', 'teaspoon', 'teaspoons',
  'tablespoon', 'tablespoons',
]

const MINECRAFT_CREATIVE_CONTEXT = [
  'minecraft', 'built', 'build', 'building',
  'village', 'hotel', 'world',
]

const WOODWORKING_CONTEXT = [
  'wood', 'woodworking', '2x4',
  'sanding', 'sanded',
  'hammer', 'hammering', 'hammered',
  'tools',
]

const DIMENSION_CONTEXT = [
  'measure', 'measured', 'measuring', 'length', 'width',
  'height', 'distance', 'inches', 'feet', 'boards',
]

function normalizeText(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[^\w\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function firstMatch(patterns, normalized) {
  const match = patterns.find(([, pattern]) => pattern.test(normalized))
  return match?.[0] ?? null
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function keywordMatches(normalized, keyword) {
  const escaped = escapeRegExp(keyword).replace(/\s+/g, '\\s+')
  return new RegExp(`(^|\\s)${escaped}(?=\\s|$)`).test(normalized)
}

function hasLearningContext(normalized) {
  return LEARNING_CONTEXT.some(keyword => keywordMatches(normalized, keyword))
}

function hasAnyKeyword(normalized, keywords) {
  return keywords.some(keyword => keywordMatches(normalized, keyword))
}

function shouldSuppressScience(normalized) {
  const hasAnimalNature = hasAnyKeyword(normalized, ANIMAL_NATURE_CONTEXT)
  const hasArtContext = hasAnyKeyword(normalized, ART_CONTEXT)
  const hasExplicitScienceContext = hasLearningContext(normalized)

  return hasAnimalNature && hasArtContext && !hasExplicitScienceContext
}

function collectDomains(normalized) {
  const inLearningContext = hasLearningContext(normalized)
  const suppressedScience = shouldSuppressScience(normalized)

  const domains = Object.entries(DOMAIN_KEYWORDS)
    .filter(([domain, keywords]) => keywords.some(keyword => {
      if (!keywordMatches(normalized, keyword)) return false
      if (domain === 'math' && keyword === 'division' && keywordMatches(normalized, 'cell division')) return false
      if (domain === 'science' && suppressedScience) return false
      if (domain === 'life' && keywordMatches(normalized, 'minecraft')) {
        return !['build', 'built'].includes(keyword)
      }
      if (domain !== 'science') return true
      return keyword !== 'test' || inLearningContext
    }))
    .map(([domain]) => domain)

  if (hasAnyKeyword(normalized, RECIPE_CONTEXT) && hasAnyKeyword(normalized, RECIPE_MATH_CONTEXT)) {
    domains.push('life', 'math')
  }

  if (hasAnyKeyword(normalized, MINECRAFT_CREATIVE_CONTEXT) && keywordMatches(normalized, 'minecraft')) {
    domains.push('creative')
  }

  if (hasAnyKeyword(normalized, WOODWORKING_CONTEXT)) {
    domains.push('life')
  }

  if (hasAnyKeyword(normalized, WOODWORKING_CONTEXT) && hasAnyKeyword(normalized, DIMENSION_CONTEXT)) {
    domains.push('math')
  }

  return domains
}

function collectFormats(normalized) {
  const hasMinecraft = keywordMatches(normalized, 'minecraft')
  const hasWoodworking = hasAnyKeyword(normalized, WOODWORKING_CONTEXT)

  const formats = Object.entries(FORMAT_KEYWORDS).filter(([format, keywords]) =>
    keywords.some(keyword => {
      if (!keywordMatches(normalized, keyword)) return false
      if (format === 'handsOn' && hasMinecraft && !hasWoodworking) return false
      return true
    })
  ).map(([format]) => format)

  if (keywordMatches(normalized, 'minecraft')) {
    formats.push('game')
  }

  if (hasAnyKeyword(normalized, WOODWORKING_CONTEXT)) {
    formats.push('handsOn')
  }

  return formats
}

function toTag(label, type) {
  const displayLabel = TAG_LABELS[label] ?? label

  return {
    id: `${type}:${displayLabel.replace(/\s+/g, '-')}`,
    label: displayLabel,
    type,
  }
}

function uniqueTags(tags) {
  const seen = new Set()
  return tags.filter(tag => {
    if (seen.has(tag.id)) return false
    seen.add(tag.id)
    return true
  })
}

export function tagActivity(text) {
  const normalized = normalizeText(text)
  if (!normalized) return []

  const matches = [
    ['action', firstMatch(ACTION_PATTERNS, normalized)],
  ]

  const tags = matches
    .filter(([, label]) => Boolean(label))
    .map(([type, label]) => toTag(label, type))

  collectDomains(normalized).forEach(domain => {
    tags.push(toTag(domain, 'domain'))
  })

  collectFormats(normalized).forEach(format => {
    tags.push(toTag(format, 'format'))
  })

  return uniqueTags(tags)
}

export { normalizeText }
