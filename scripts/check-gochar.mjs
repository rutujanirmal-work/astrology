// Checks the 108 gochar entries, then prints today's match for all 12 rashis.
import { GOCHAR_PHAL } from '../src/components/common/constants/gocharPhal.js'
import { RASHIS } from '../src/components/common/constants/rashis.js'
import { MONTH_GRAHAS, YEAR_GRAHAS, phalFor, shaniPeriod } from '../src/components/common/utils/gochar.js'
import { skyAt } from '../src/components/common/utils/jyotish.js'

// Good houses as listed in Phaladeepika 26, verses 2-8 and 24 (Ketu = Surya).
const GOOD = {
  surya: [3, 6, 10, 11], chandra: [1, 3, 6, 7, 10, 11], mangal: [3, 6, 11], budh: [2, 4, 6, 8, 10, 11],
  guru: [2, 5, 7, 9, 11], shukra: [1, 2, 3, 4, 5, 8, 9, 11, 12], shani: [3, 6, 11], rahu: [3, 6, 10, 11], ketu: [3, 6, 10, 11],
}
const BANNED = /\b(death|die|dead|disease|sick\w*|illness|blood|kill\w*|violen\w*|enem\w+|accident\w*|divorce|ruin\w*|suffer\w*|guarantee\w*|100%|90%)\b/i

const problems = []
let count = 0
const seen = new Set()
for (const [graha, good] of Object.entries(GOOD)) {
  const list = GOCHAR_PHAL[graha]
  if (list.length !== 12) problems.push(`${graha}: ${list.length} houses`)
  list.forEach((e, i) => {
    count++
    const at = `${graha} ${i + 1}`
    if (e.tone !== 'mixed' && (e.tone === 'good') !== good.includes(i + 1)) problems.push(`${at}: tone ${e.tone} does not match the text`)
    if (!e.meaning || e.lines.length !== (graha === 'chandra' ? 3 : 1)) problems.push(`${at}: incomplete`)
    for (const line of e.lines) {
      if (BANNED.test(line)) problems.push(`${at}: harsh word in "${line}"`)
      if (seen.has(line)) problems.push(`${at}: repeated line`)
      seen.add(line)
    }
  })
}

const sky = skyAt()
RASHIS.forEach((r, i) => {
  const p = shaniPeriod(i, sky)
  console.log(`\n${r.name}${p ? `  [${p.name}${p.phase ? ` ${p.phase}/3` : ''}]` : ''}`)
  for (const id of ['chandra', ...MONTH_GRAHAS, ...YEAR_GRAHAS]) {
    const e = phalFor(id, i, sky)
    console.log(`  ${id.padEnd(8)} house ${String(e.house).padEnd(2)} ${e.tone.padEnd(8)} ${e.line}`)
  }
})
console.log(`\n${count} entries, ${seen.size} lines, ${problems.length} problems`)
problems.forEach((p) => console.log('FAIL', p))
process.exit(problems.length || count !== 108 ? 1 : 0)
