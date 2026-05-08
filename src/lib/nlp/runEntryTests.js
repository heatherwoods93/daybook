import { classifyEntry } from './classifyEntry.js'
import { entryTestCases } from './entryTestCases.js'

globalThis.DAYBOOK_NLP_SILENT = true

function compareCase(testCase) {
  const result = classifyEntry(testCase.input)
  const titlePass = result.titleCandidate === testCase.expectedTitle
  const expectedDomains = testCase.expectedDomains ?? []
  const expectedActivities = testCase.expectedActivities ?? []
  const expectedTags = testCase.expectedTags ?? [...expectedDomains, ...expectedActivities]
  const missingDomains = expectedDomains.filter(domain => !result.detectedDomains.includes(domain))
  const missingActivities = expectedActivities.filter(activity => !result.detectedActivities.includes(activity))
  const missingTags = expectedTags.filter(tag => !result.tags.includes(tag))
  const pass = titlePass && missingDomains.length === 0 && missingActivities.length === 0 && missingTags.length === 0

  return {
    pass,
    titlePass,
    missingDomains,
    missingActivities,
    missingTags,
    testCase,
    result,
  }
}

function printResult(comparison) {
  const { pass, titlePass, missingDomains, missingActivities, missingTags, testCase, result } = comparison
  const marker = pass ? 'PASS' : 'FAIL'

  console.log(`\n[${marker}] ${testCase.category}: ${testCase.input}`)
  console.log(`  title:    "${result.titleCandidate}"`)
  console.log(`  expected: "${testCase.expectedTitle}"${titlePass ? '' : '  <-- mismatch'}`)
  console.log(`  domains:  ${JSON.stringify(result.detectedDomains)}`)
  console.log(`  expected: ${JSON.stringify(testCase.expectedDomains ?? [])}${missingDomains.length ? `  <-- missing ${JSON.stringify(missingDomains)}` : ''}`)
  console.log(`  acts:     ${JSON.stringify(result.detectedActivities)}`)
  console.log(`  expected: ${JSON.stringify(testCase.expectedActivities ?? [])}${missingActivities.length ? `  <-- missing ${JSON.stringify(missingActivities)}` : ''}`)
  console.log(`  tags:     ${JSON.stringify(result.tags)}${missingTags.length ? `  <-- missing ${JSON.stringify(missingTags)}` : ''}`)
  console.log(`  conf:     ${result.confidence}`)
}

export function runEntryClassificationTests({ verbose = false } = {}) {
  const comparisons = entryTestCases.map(compareCase)
  const failures = comparisons.filter(comparison => !comparison.pass)
  const byCategory = comparisons.reduce((summary, comparison) => {
    const category = comparison.testCase.category
    summary[category] ??= { total: 0, passed: 0 }
    summary[category].total += 1
    if (comparison.pass) summary[category].passed += 1
    return summary
  }, {})

  console.log('\nEntry NLP classification tests')
  console.log('================================')
  Object.entries(byCategory).forEach(([category, summary]) => {
    console.log(`${category.padEnd(18)} ${summary.passed}/${summary.total}`)
  })
  console.log('--------------------------------')
  console.log(`Total: ${comparisons.length - failures.length}/${comparisons.length}`)

  if (verbose) {
    comparisons.forEach(printResult)
  } else if (failures.length > 0) {
    failures.forEach(printResult)
  }

  return {
    total: comparisons.length,
    passed: comparisons.length - failures.length,
    failed: failures.length,
    failures,
    comparisons,
    byCategory,
  }
}

const isDirectRun = process.argv[1]?.replace(/\\/g, '/').endsWith('/src/lib/nlp/runEntryTests.js')

if (isDirectRun) {
  const verbose = process.argv.includes('--verbose')
  const result = runEntryClassificationTests({ verbose })
  process.exitCode = result.failed > 0 ? 1 : 0
}
