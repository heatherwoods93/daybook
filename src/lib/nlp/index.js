import winkNLP from 'wink-nlp'
import model from 'wink-eng-lite-web-model'

export const nlp = winkNLP(model)
export const its = nlp.its
export const as = nlp.as

export function readEntryDoc(text) {
  return nlp.readDoc(String(text ?? ''))
}

export function uniqueValues(values) {
  return Array.from(
    new Set(
      values
        .map(value => String(value ?? '').trim().toLowerCase())
        .filter(Boolean)
    )
  )
}

export function titleCase(text) {
  const smallWords = new Set(['a', 'an', 'and', 'at', 'for', 'in', 'of', 'on', 'the', 'to', 'with'])

  return String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase()
      if (index > 0 && smallWords.has(lower)) return lower
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join(' ')
}
