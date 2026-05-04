const ACTION_PATTERNS = [
  ['watched', /\b(watched|viewed|saw)\b/],
  ['read', /\b(read|reading)\b/],
  ['wrote', /\b(wrote|written|writing|drafted)\b/],
  ['built', /\b(built|building|made|created|constructed)\b/],
  ['played', /\b(played|playing)\b/],
  ['discussed', /\b(discussed|talked|conversation|conversation about)\b/],
]

const DOMAIN_PATTERNS = [
  ['science', /\b(science|biology|chemistry|physics|nature|animal|animals|shark|sharks|space|weather|experiment)\b/],
  ['math', /\b(math|algebra|geometry|fractions?|multiplication|division|khan academy)\b/],
  ['reading', /\b(read|reading|book|chapter|novel|story|language arts|grammar|spelling|writing|essay)\b/],
  ['history', /\b(history|ancient|civil war|government|geography|map|maps)\b/],
  ['art', /\b(art|drawing|painted|painting|sketch|music|craft)\b/],
  ['life skills', /\b(cooking|baking|laundry|budget|money|garden|shopping|cleaning)\b/],
]

const FORMAT_PATTERNS = [
  ['video', /\b(video|documentary|youtube|movie|film)\b/],
  ['book', /\b(book|chapter|novel|read aloud|audiobook)\b/],
  ['experiment', /\b(experiment|lab|tested|observed)\b/],
  ['game', /\b(game|minecraft|roblox|board game|chess)\b/],
  ['project', /\b(project|build|built|model|presentation)\b/],
  ['conversation', /\b(discussed|talked|conversation)\b/],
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

function toTag(label, type) {
  return {
    id: `${type}:${label.replace(/\s+/g, '-')}`,
    label,
    type,
  }
}

export function tagActivity(text) {
  const normalized = normalizeText(text)
  if (!normalized) return []

  const matches = [
    ['action', firstMatch(ACTION_PATTERNS, normalized)],
    ['domain', firstMatch(DOMAIN_PATTERNS, normalized)],
    ['format', firstMatch(FORMAT_PATTERNS, normalized)],
  ]

  return matches
    .filter(([, label]) => Boolean(label))
    .map(([type, label]) => toTag(label, type))
}

export { normalizeText }
