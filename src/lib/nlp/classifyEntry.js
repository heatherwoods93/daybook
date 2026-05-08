import { CHILDREN } from '../../data/children.js'
import { ACTIVITY_SIGNALS, LEARNING_DOMAINS } from './domains.js'
import { its, readEntryDoc, titleCase, uniqueValues } from './index.js'

const TITLE_VERBS = {
  build: 'Build',
  construct: 'Build',
  assemble: 'Build',
  create: 'Project',
  make: 'Project',
  design: 'Design',
  draw: 'Drawing',
  write: 'Writing',
  research: 'Research',
  study: 'Study',
  practice: 'Practice',
  rehearse: 'Practice',
  read: 'Reading',
  watch: 'Watching',
  visit: 'Visit',
  tour: 'Tour',
  bake: 'Project',
}

const TITLE_CONTEXT_PREPOSITIONS = new Set(['with', 'from', 'using', 'at', 'for', 'because', 'in', 'on', 'out', 'about', 'through', 'to'])
const TITLE_FILLER = new Set(['a', 'an', 'the', 'their', 'his', 'her', 'our', 'my', 'today'])

function normalize(text) {
  return String(text ?? '').trim().toLowerCase()
}

function makeTokenData(doc) {
  return doc.tokens().out().map((value, index) => {
    const token = doc.tokens().itemAt(index)
    return {
      value,
      normal: token.out(its.normal),
      lemma: token.out(its.lemma),
      stem: token.out(its.stem),
      pos: token.out(its.pos),
      type: token.out(its.type),
      isNegated: Boolean(token.out(its.negationFlag)),
    }
  })
}

function makeEvidenceSet({ rawText, lemmas }) {
  return new Set([
    normalize(rawText),
    ...lemmas.map(normalize),
  ])
}

function evidenceMatches(evidence, evidenceSet) {
  const normalized = normalize(evidence)
  if (!normalized) return false
  if (normalized.includes(' ')) {
    return evidenceSet.has(normalized) || [...evidenceSet].some(item => item.includes(normalized))
  }
  return evidenceSet.has(normalized)
}

function scoreDomains(evidenceSet) {
  return LEARNING_DOMAINS
    .map(domain => {
      const matches = domain.directEvidence.filter(evidence =>
        evidenceMatches(evidence, evidenceSet)
      )

      return {
        ...domain,
        score: matches.length,
        matchedEvidence: matches,
      }
    })
    .filter(domain => domain.score > 0)
}

function applySuppression(scoredDomains) {
  const suppressed = new Set(scoredDomains.flatMap(domain => domain.suppresses ?? []))

  return scoredDomains
    .filter(domain => !suppressed.has(domain.id))
    .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label))
}

function detectDomains(evidenceSet) {
  return applySuppression(scoreDomains(evidenceSet))
}

function detectActivities(evidenceSet) {
  return Object.entries(ACTIVITY_SIGNALS)
    .map(([id, signals]) => ({
      id,
      label: titleCase(id),
      matchedEvidence: signals.filter(signal => evidenceMatches(signal, evidenceSet)),
    }))
    .filter(activity => activity.matchedEvidence.length > 0)
}

function detectChildren(rawText) {
  const lower = normalize(rawText)

  return CHILDREN
    .filter(child => lower.includes(child.name.toLowerCase()))
    .map(child => child.name)
}

function getTitleVerb(tokens) {
  return tokens.find(token => TITLE_VERBS[token.lemma])?.lemma ?? ''
}

function getTitleObject(tokens, verbLemma) {
  const verbIndex = tokens.findIndex(token => token.lemma === verbLemma)
  if (verbIndex === -1) return ''

  const objectTokens = []
  for (const token of tokens.slice(verbIndex + 1)) {
    if (TITLE_CONTEXT_PREPOSITIONS.has(token.lemma)) break
    if (token.type !== 'word') continue
    if (TITLE_FILLER.has(token.lemma)) continue
    if (['NOUN', 'PROPN', 'ADJ', 'NUM'].includes(token.pos)) {
      objectTokens.push(token.normal)
    }
  }

  return objectTokens.join(' ')
}

function getNounAnchor(nouns) {
  return nouns
    .filter(noun => !CHILDREN.some(child => child.name.toLowerCase() === noun))
    .slice(0, 3)
    .join(' ')
}

function generateTitle({ rawText, tokens, nouns, properNouns }) {
  const verb = getTitleVerb(tokens)
  const object = verb ? getTitleObject(tokens, verb) : ''
  const lower = normalize(rawText)

  if (lower.includes('baked') && nouns.includes('recipe')) return 'Recipe Project'

  if (object && verb) {
    const suffix = TITLE_VERBS[verb]
    if (suffix === 'Reading') return `${titleCase(object)} Reading`
    if (suffix === 'Practice') return `${titleCase(object)} Practice`
    if (suffix === 'Visit' || suffix === 'Tour') return `${titleCase(object)} ${suffix}`
    if (suffix === 'Research') return `${titleCase(object)} Research`
    if (suffix === 'Design') return `${titleCase(object)} Design`
    if (suffix === 'Drawing') return `${titleCase(object)} Drawing`
    if (suffix === 'Writing') return `${titleCase(object)} Writing`
    return `${titleCase(object)} ${suffix}`
  }

  const anchor = properNouns.find(noun =>
    !CHILDREN.some(child => child.name.toLowerCase() === noun)
  ) ?? getNounAnchor(nouns)
  if (anchor) return titleCase(anchor)

  const words = rawText
    .split(/\s+/)
    .filter(word => word && !TITLE_FILLER.has(word.toLowerCase()))
    .slice(0, 4)
    .join(' ')

  return words ? titleCase(words) : 'Journal Note'
}

function scoreConfidence({ titleCandidate, detectedDomains, detectedActivities }) {
  let score = 0
  if (titleCandidate && titleCandidate !== 'Journal Note') score += 0.35
  if (detectedDomains.length > 0) score += 0.35
  if (detectedActivities.length > 0) score += 0.2
  if (detectedDomains.length > 1) score += 0.1

  return Number(Math.min(score, 1).toFixed(2))
}

export function classifyEntry(text) {
  const rawText = String(text ?? '').trim()
  const doc = readEntryDoc(rawText)
  const sentences = doc.sentences().out()
  const tokens = makeTokenData(doc)
  const wordTokens = tokens.filter(token => token.type === 'word')
  const nouns = uniqueValues(tokens.filter(token => token.pos === 'NOUN').map(token => token.normal))
  const properNouns = uniqueValues(tokens.filter(token => token.pos === 'PROPN').map(token => token.normal))
  const verbs = uniqueValues(tokens.filter(token => token.pos === 'VERB').map(token => token.lemma))
  const lemmas = uniqueValues(wordTokens.map(token => token.lemma))
  const entities = uniqueValues(doc.entities().out())
  const negations = tokens
    .filter(token => token.isNegated)
    .map(token => ({
      value: token.value,
      lemma: token.lemma,
      pos: token.pos,
    }))
  const evidenceSet = makeEvidenceSet({ rawText, lemmas })
  const domainMatches = detectDomains(evidenceSet)
  const activityMatches = detectActivities(evidenceSet)
  const detectedDomains = domainMatches.map(domain => domain.id)
  const detectedDomainLabels = domainMatches.map(domain => domain.label)
  const detectedActivities = activityMatches.map(activity => activity.id)
  const detectedActivityLabels = activityMatches.map(activity => activity.label)
  const visibleTags = [...detectedDomains, ...detectedActivities]
  const visibleTagLabels = [...detectedDomainLabels, ...detectedActivityLabels]
  const detectedChildren = uniqueValues(detectChildren(rawText))
  const titleCandidate = generateTitle({ rawText, tokens, nouns, properNouns })
  const confidence = scoreConfidence({
    titleCandidate,
    detectedDomains,
    detectedActivities,
  })

  const result = {
    rawText,
    sentences,
    tokens,
    nouns,
    properNouns,
    verbs,
    lemmas,
    entities,
    negations,
    detectedChildren,
    detectedDomains,
    detectedDomainLabels,
    detectedActivities,
    detectedActivityLabels,
    domainMatches,
    activityMatches,
    titleCandidate,
    tags: visibleTags,
    tagLabels: visibleTagLabels,
    confidence,

    // Compatibility aliases used by the current journal/activity pipeline.
    keywords: lemmas,
    likelySubjects: visibleTags,
    detectedSubjects: detectedDomains,
    detectedProjects: [],
    activityType: detectedActivities[0] ?? '',
  }

  if (!globalThis.DAYBOOK_NLP_SILENT) {
    console.info('[entry NLP]', {
      title: result.titleCandidate,
      domains: result.detectedDomains,
      activities: result.detectedActivities,
      confidence: result.confidence,
      evidence: {
        nouns: result.nouns,
        verbs: result.verbs,
        lemmas: result.lemmas,
      },
    })
  }

  return result
}
