// Good days for a wedding, a new home, a vehicle or a property: panchang
// shuddhi, the method Indian panchangs publish. A time is good when the Moon's
// nakshatra, the tithi, the weekday and the season all suit the work.
// Checked against a full published year (2027) in scripts/check-jyotish.mjs.
import { SearchMoonPhase } from 'astronomy-engine'
import { NAKSHATRAS } from '../constants/nakshatras.js'
import { istDay } from './gochar.js'
import { grahaPosition, moonPhase, sunTimes, tithiAt } from './jyotish.js'

const HOUR = 3600000
const DAY = 24 * HOUR
const IST = 5.5 * HOUR
const SHORTEST = 2 * HOUR

const mod = (n, m) => ((n % m) + m) % m
const apart = (a, b) => Math.abs(mod(a - b + 180, 360) - 180)
const stars = (...names) => new Set(names.map((n) => NAKSHATRAS.indexOf(n)))

// Tithis are numbered 1-30 from the day after the new Moon. Weekdays: 0 = Sunday.
export const RULES = {
  wedding: {
    stars: stars('Rohini', 'Mrigashira', 'Magha', 'Uttara Phalguni', 'Hasta', 'Swati', 'Anuradha', 'Mula', 'Uttara Ashadha', 'Uttara Bhadrapada', 'Revati'),
    noQuarters: new Set([36, 72, 107]), // first of Magha and Mula, last of Revati
    noYogas: new Set([0, 5, 8, 9, 12, 14, 16, 18, 26]),
    noVishti: true,
    season: (sky) => new Set([0, 1, 2, 6, 7, 9, 10]).has(sky.sunSign) && !sky.chaturmas && !sky.extraMonth && !sky.hidden,
    evening: true,
  },
  home: {
    stars: stars('Rohini', 'Mrigashira', 'Uttara Phalguni', 'Chitra', 'Anuradha', 'Uttara Ashadha', 'Uttara Bhadrapada', 'Revati'),
    tithis: new Set([2, 3, 5, 7, 10, 11, 13, 16, 17, 18, 20, 22, 25, 26]),
    weekdays: new Set([1, 3, 4, 5, 6]),
    // Many families also wait while the Sun is in Sagittarius or Pisces (Kharmas)
    season: (sky) => new Set([1, 2, 7, 8, 10, 11]).has(sky.month) && sky.sunSign !== 8 && sky.sunSign !== 11 && !sky.extraMonth && !sky.hidden,
  },
  vehicle: {
    stars: stars('Rohini', 'Mrigashira', 'Punarvasu', 'Pushya', 'Hasta', 'Chitra', 'Swati', 'Anuradha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Revati'),
    tithis: new Set([3, 5, 6, 8, 10, 11, 13, 15, 16, 18, 20, 21, 23, 25, 26, 28]),
    weekdays: new Set([0, 1, 3, 4, 5]),
    season: (sky) => !sky.pitruPaksha && !sky.extraMonth,
  },
  property: {
    stars: stars('Mrigashira', 'Punarvasu', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Vishakha', 'Anuradha', 'Mula', 'Purva Ashadha', 'Purva Bhadrapada', 'Revati'),
    noTithis: new Set([30]),
    weekdays: new Set([4, 5]),
    season: (sky) => !sky.extraMonth,
  },
}

/** The season on a day: solar and lunar month, and whether Jupiter or Venus is
    lost in the Sun's light. */
function seasonOn(date) {
  const sun = grahaPosition('surya', date)
  const tithi = Math.floor(moonPhase(date) / 12) + 1
  const lastNew = SearchMoonPhase(0, new Date(date.getTime() - 30 * DAY), 31).date
  const began = date - lastNew > 29.9 * DAY ? SearchMoonPhase(0, new Date(lastNew.getTime() + 28 * DAY), 4).date : lastNew
  const signAt = (d) => Math.floor(grahaPosition('surya', d) / 30)
  const next = SearchMoonPhase(0, new Date(began.getTime() + 28 * DAY), 4).date
  const month = (signAt(began) + 1) % 12 // 0 = Chaitra
  const venus = grahaPosition('shukra', date)
  return {
    sunSign: Math.floor(sun / 30),
    month,
    extraMonth: signAt(next) === signAt(began),
    chaturmas: (month > 3 && month < 7) || (month === 3 && tithi >= 11) || (month === 7 && tithi <= 11),
    pitruPaksha: month === 5 && tithi > 15,
    // Limits that give the same closed weeks as the published 2027 lists
    hidden: apart(grahaPosition('guru', date), sun) < 13.3 || apart(venus, sun) < 8,
  }
}

/** Stretches of steady nakshatra quarter, half tithi and yoga between two times. */
function steadyTimes(from, to) {
  const list = []
  const place = (ms) => [grahaPosition('chandra', new Date(ms)), grahaPosition('surya', new Date(ms))]
  let [moon, sun] = place(from)
  for (let t = from; t < to; ) {
    const end = Math.min(t + 2 * HOUR, to)
    const [moon2, sun2] = place(end)
    const m = mod(moon2 - moon, 360)
    const s = mod(sun2 - sun, 360)
    // Each of these turns over at whole numbers; over two hours it moves evenly
    const counters = [[moon / (10 / 3), m / (10 / 3)], [mod(moon - sun, 360) / 6, (m - s) / 6], [mod(moon + sun, 360) / (40 / 3), (m + s) / (40 / 3)]]
    const cuts = counters.map(([v, d]) => (Math.floor(v + d) > Math.floor(v) ? (Math.ceil(v + 1e-9) - v) / d : 1))
    const stops = [0, ...cuts, 1].sort((a, b) => a - b)
    stops.slice(1).forEach((stop, i) => {
      if (stop - stops[i] < 1e-9) return
      const at = (stop + stops[i]) / 2
      const [quarter, half, yoga] = counters.map(([v, d]) => Math.floor(v + d * at))
      list.push({ from: t + stops[i] * (end - t), to: t + stop * (end - t), quarter: quarter % 108, half: half % 60, yoga: yoga % 27 })
    })
    ;[moon, sun, t] = [moon2, sun2, end]
  }
  return list
}

function suits(rule, { quarter, half, yoga }) {
  if (!rule.stars.has(Math.floor(quarter / 4)) || rule.noQuarters?.has(quarter)) return false
  if (rule.tithis && !rule.tithis.has(Math.floor(half / 2) + 1)) return false
  if (rule.noTithis?.has(Math.floor(half / 2) + 1)) return false
  if (rule.noYogas?.has(yoga)) return false
  // Half tithis: every seventh is Vishti; the four around the new Moon are fixed
  return !rule.noVishti || (half > 0 && half < 57 && half % 7 !== 0)
}

/** Good times for a work on one Indian calendar day (sunrise to next sunrise): [[from, to]]. */
export function goodTimes(work, day, place) {
  const rule = RULES[work]
  if (rule.weekdays && !rule.weekdays.has((day + 4) % 7)) return []
  const noon = new Date(day * DAY - IST + DAY / 2)
  if (!rule.season(seasonOn(noon))) return []
  const rise = sunTimes(noon, place).sunrise.getTime()
  const nextRise = sunTimes(new Date(noon.getTime() + DAY), place).sunrise.getTime()
  const times = []
  for (const part of steadyTimes(rise, nextRise)) {
    if (!suits(rule, part)) continue
    const last = times.at(-1)
    if (last && part.from - last[1] < 1000) last[1] = part.to
    else times.push([part.from, part.to])
  }
  return times
}

/** The next good days from tomorrow. Times run from sunrise to sunset, or to
    midnight for a wedding, and are at least two hours long. */
export function nextMuhurats(work, now, count = 4) {
  const found = []
  for (let day = istDay(now) + 1, last = day + 400; day < last && found.length < count; day++) {
    const midnight = (day + 1) * DAY - IST
    const sun = sunTimes(new Date(midnight - DAY / 2))
    const limit = RULES[work].evening ? midnight : sun.sunset.getTime()
    const best = goodTimes(work, day)
      .map(([a, b]) => [a, Math.min(b, limit)])
      .sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0]
    if (!best || best[1] - best[0] < SHORTEST) continue
    const [from, to] = best.map((ms) => new Date(ms))
    const middle = new Date((from.getTime() + to.getTime()) / 2)
    found.push({
      day, from, to, ...sun,
      midnight: new Date(midnight),
      phase: moonPhase(new Date(midnight)),
      nakshatra: NAKSHATRAS[Math.floor(grahaPosition('chandra', middle) / (40 / 3))],
      tithi: tithiAt(middle).name,
    })
  }
  return found
}
