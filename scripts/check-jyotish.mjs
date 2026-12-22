import { Observer } from 'astronomy-engine'
import { goodTimes } from '../src/components/common/utils/muhurat.js'
// Compares our sky maths with values published elsewhere.
import { ANIMAL_POINTS, gunMilan } from '../src/components/common/utils/gunMilan.js'
import { birthMoon, mahadasha } from '../src/components/common/utils/birthMoon.js'
import { houseFrom } from '../src/components/common/utils/gochar.js'
import { grahaPositions, nakshatraAt, skyAt, sunTimes, tithiAt } from '../src/components/common/utils/jyotish.js'
import { dayDetail, signStretches } from '../src/components/common/utils/skyCalendar.js'
import { istDay } from '../src/components/common/utils/gochar.js'

const ist = (s) => new Date(`${s}+05:30`)
let failed = 0
const check = (label, ok, got) => {
  if (!ok) failed++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} → ${got}`)
}
const near = (a, b, minutes) => Math.abs(a - b) <= minutes * 60000
const show = (d) => d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })

// AstroSage panchang for Monday 21 Dec 2026
const t = tithiAt(ist('2026-12-21T07:00:00'))
check('tithi name', t.name === 'Shukla Dwadashi', t.name)
check('tithi ends 17:38:32', near(t.ends, ist('2026-12-21T17:38:32'), 3), show(t.ends))
const n = nakshatraAt(ist('2026-12-21T07:00:00'))
check('nakshatra name', n.name === 'Bharani', n.name)
check('nakshatra ends 13:09:44', near(n.ends, ist('2026-12-21T13:09:44'), 3), show(n.ends))

// Sankranti: the Sun enters sidereal Makar on 14 Jan (2025: about 09:03 IST)
const before = grahaPositions(ist('2025-01-14T08:45:00')).surya
const after = grahaPositions(ist('2025-01-14T09:20:00')).surya
check('Makar Sankranti 2025', before < 270 && after >= 270, `${before.toFixed(3)} / ${after.toFixed(3)}`)
// Saturn entered Meen on 29 Mar 2025; Rahu (mean) entered Kumbh on 18 May 2025
check('Shani in Meen', Math.floor(grahaPositions(ist('2025-03-30T12:00:00')).shani / 30) === 11, 'after 29 Mar 2025')
check('Shani in Kumbh', Math.floor(grahaPositions(ist('2025-03-28T12:00:00')).shani / 30) === 10, 'before 29 Mar 2025')
check('Rahu in Kumbh', Math.floor(grahaPositions(ist('2025-05-20T12:00:00')).rahu / 30) === 10, 'after 18 May 2025')
check('Rahu in Meen', Math.floor(grahaPositions(ist('2025-05-16T12:00:00')).rahu / 30) === 11, 'before 18 May 2025')
check('house count', houseFrom(11, 5) === 2 && houseFrom(0, 5) === 1 && houseFrom(1, 5) === 12, 'wraps')

// Calendar: Purnima on 23 Dec 2026 ends before the next sunrise, and Shani leaves
// Meen in June 2027 (published as 3 June 2027)
const sky = skyAt(ist('2026-12-22T12:00:00'))
const names = [0, 1, 2].map((i) => dayDetail(sky, istDay(sky.date) + i).tithi.name).join(' / ')
check('calendar tithis', names === 'Shukla Trayodashi / Shukla Chaturdashi, Purnima / Krishna Pratipada', names)
const t0 = performance.now()
const stretches = signStretches(sky, ['guru', 'shani', 'rahu', 'ketu'], 365)
console.log('     year timeline took', Math.round(performance.now() - t0), 'ms:', Object.entries(stretches).map(([k, l]) => `${k} ${l.map((x) => `${x.sign + 1} to ${x.to.toISOString().slice(0, 10)}`).join(', ')}`).join(' | '))
check('Shani leaves Meen', stretches.shani[0].to.toISOString().startsWith('2027-06-03'), show(stretches.shani[0].to))

// Birth charts published in many places
for (const [who, when, sign, star] of [
  ['India, 15 Aug 1947 00:01', { year: 1947, month: 8, day: 15, minutes: 1 }, 3, 'Pushya'],
  ['N. Modi, 17 Sep 1950 11:00', { year: 1950, month: 9, day: 17, minutes: 660 }, 7, 'Anuradha'],
  ['S. Tendulkar, 24 Apr 1973 13:00', { year: 1973, month: 4, day: 24, minutes: 780 }, 8, 'Purva Ashadha'],
]) {
  const m = birthMoon(when)
  check(who, m.sign === sign && m.nakshatra === star, `${m.sign + 1} ${m.nakshatra} ${m.lit}%`)
}
// Mahadashas published for two of those charts
const dashaOf = (birth, on) => {
  const m = birthMoon(birth)
  const d = mahadasha(grahaPositions(m.date).chandra, m.date, ist(on))
  return `${d.lord} until ${d.ends.toISOString().slice(0, 7)}`
}
const india = dashaOf({ year: 1947, month: 8, day: 15, minutes: 0 }, '2020-01-01T00:00:00')
check('India: Moon period 2015 to 2025', india.startsWith('chandra until 2025-0'), india)
const modi = dashaOf({ year: 1950, month: 9, day: 17, minutes: 660 }, '2024-01-01T00:00:00')
check('N. Modi: Mars period 2021 to 2028', modi.startsWith('mangal until 2028'), modi)
for (const [who, when, tithi] of [
  ['India tithi', { year: 1947, month: 8, day: 15, minutes: 1 }, 'Krishna Chaturdashi'],
  ['N. Modi tithi', { year: 1950, month: 9, day: 17, minutes: 660 }, 'Shukla Shashthi'],
]) check(who, birthMoon(when).tithi === tithi, birthMoon(when).tithi)
let edge = 0
for (let h = 0; h < 24 * 28; h++) {
  const m = birthMoon({ year: 1995, month: 2, day: 1 + Math.floor(h / 24), minutes: (h % 24) * 60 + 7 })
  if (m.near && (Math.abs(m.near.at - m.date) > 3600000 || m.near.sign === m.sign)) edge = -999
  if (m.near) edge++
}
check('close to a sign change, hours in a month', edge >= 22 && edge <= 28, edge)

// Known full and new Moons
check('full Moon 23 Dec 2026', birthMoon({ year: 2026, month: 12, day: 24, minutes: 420 }).lit >= 99, 'lit')
console.log('     default example', JSON.stringify(birthMoon({ year: 1995, month: 8, day: 15, minutes: 390 })))

// Gun Milan. The worked example is on hindutone.com: bride Rohini, groom Pushya
const moonIn = (star, sign, part = 5) => ({ star, sign, longitude: sign * 30 + part })
const pair = gunMilan(moonIn(3, 1), moonIn(7, 3)).points
check('match: published example', [pair.tara, pair.bhakoot, pair.nadi, pair.varna, pair.maitri].join() === '1.5,7,8,1,0.5', JSON.stringify(pair))
const MAX = { varna: 1, vashya: 2, tara: 3, yoni: 4, maitri: 5, gana: 6, bhakoot: 7, nadi: 8 }
check('animal grid is even both ways', ANIMAL_POINTS.length === 14 && ANIMAL_POINTS.every((r, i) => r.length === 14 && r[i] === 4 && r.every((p, j) => p === ANIMAL_POINTS[j][i])), '14 x 14')
check('seven sworn pairs score 0', ANIMAL_POINTS.flat().filter((p) => p === 0).length === 14, 'pairs')
let [bad, best, sum, n36] = [0, 0, 0, 0]
const places = Array.from({ length: 108 }, (_, q) => ({ star: Math.floor(q / 4), sign: Math.floor(q / 9), longitude: (q + 0.5) * (10 / 3) }))
for (const b of places) for (const g of places) {
  const r = gunMilan(b, g)
  if (Object.entries(MAX).some(([k, max]) => !(r.points[k] >= 0 && r.points[k] <= max))) bad++
  best = Math.max(best, r.total); sum += r.total; n36++
}
check('match: all 11,664 pairs in range', bad === 0 && best <= 36, `best ${best}, average ${(sum / n36).toFixed(1)}`)
check('friendship points', [[4, 3, 5], [3, 1, 0.5], [2, 3, 1], [0, 0, 5], [4, 9, 0], [9, 8, 3], [0, 1, 3], [4, 2, 4]].every(([b, g, p]) => gunMilan(moonIn(0, b), moonIn(0, g)).points.maitri === p), 'eight pairs')
for (const y of [1993, 1994, 1995, 1996, 1997]) {
  const row = []
  for (const [m, d] of [[3, 12], [5, 21], [7, 8], [11, 4]]) row.push(gunMilan(birthMoon({ year: y + 2, month: m, day: d, minutes: 555 }), birthMoon({ year: y, month: 8, day: 14, minutes: 1230 })).total)
  console.log('     samples', y, row.join(' '))
}

// Muhurat: windows published by drikpanchang.com for New Delhi, 2027, and days it leaves out
const DELHI = new Observer(28.6139, 77.209, 216)
const PUBLISHED = {
  wedding: { '01-15': '07:15-14:13', '01-24': '10:20-21:29', '02-03': '07:08-12:26', '03-09': '09:58-06:37', '05-09': '05:35-19:42', '06-21': '05:24-23:50', '11-24': '06:51-18:53', '01-10': '', '03-20': '', '08-20': '', '10-20': '' },
  home: { '11-01': '06:33-09:57', '02-27': '11:39-21:54', '05-21': '05:27-14:51', '06-14': '05:23-17:28', '05-31': '05:24-05:24', '01-01': '', '01-20': '', '04-19': '', '10-15': '' },
  vehicle: { '01-20': '07:14-16:17', '02-18': '14:27-06:56', '04-04': '06:08-16:33', '06-07': '05:23-15:25', '08-18': '05:52-15:15', '12-09': '07:02-17:27', '01-02': '', '09-20': '' },
  property: { '01-15': '07:15-23:51', '03-11': '06:36-11:19', '08-05': '05:45-09:19', '11-04': '06:35-15:25', '12-17': '07:07-07:08', '01-28': '', '02-10': '' },
}
const closeTo = (a, b) => { const gap = Math.abs(a - b) % 1440; return Math.min(gap, 1440 - gap) <= 5 }
const minutes = (t) => t.slice(0, 2) * 60 + +t.slice(3)
for (const [work, days] of Object.entries(PUBLISHED)) {
  const wrong = Object.entries(days).filter(([d, want]) => {
    const got = goodTimes(work, Date.parse(`2027-${d}`) / 86400000, DELHI).filter(([a, b]) => b - a > 7200000)
    if (!want) return got.length > 0
    return !got.some((w) => w.every((ms, i) => closeTo(((ms + 19800000) % 86400000) / 60000, minutes(want.split('-')[i]))))
  })
  check(`muhurat: ${work}, ${Object.keys(days).length} published days`, !wrong.length, wrong.join(' ') || 'same to 5 minutes')
}

const s = sunTimes(ist('2026-12-22T00:10:00'))
console.log('Pune 22 Dec 2026:', show(s.sunrise), '|', show(s.sunset), '| Rahu Kaal', s.rahuKaal.map(show).join(' – '))
console.log(grahaPositions(new Date()))
process.exit(failed ? 1 : 0)
