// The Moon at someone's birth: sign, nakshatra, life period and how it looked
// in the sky. Birth times are Indian time (IST).
import { DASHA_LORDS, NAKSHATRAS } from '../constants/nakshatras.js'
import { grahaPosition, moonPhase, tithiAt } from './jyotish.js'

const HOUR = 3600000
const YEAR = 365.25 * 24 * HOUR
const NAKSHATRA = 360 / 27
const signAt = (ms) => Math.floor(grahaPosition('chandra', new Date(ms)) / 30)

// The moment the Moon left the sign it was in at `from`.
function signChange(from, to) {
  const first = signAt(from)
  let [lo, hi] = [from, to]
  while (hi - lo > 30000) {
    const mid = (lo + hi) / 2
    if (signAt(mid) === first) lo = mid
    else hi = mid
  }
  return new Date(hi)
}

/** Vimshottari mahadasha running at `now`. The Moon's place in its nakshatra
    says how much of the first period was already over at birth. */
export function mahadasha(longitude, birth, now = new Date()) {
  const place = longitude / NAKSHATRA
  let i = Math.floor(place) % 9
  let ends = birth.getTime() + (1 - (place % 1)) * DASHA_LORDS[i][1] * YEAR
  while (ends <= now.getTime()) {
    i = (i + 1) % 9
    ends += DASHA_LORDS[i][1] * YEAR
  }
  return { lord: DASHA_LORDS[i][0], ends: new Date(ends) }
}

/** `minutes` after midnight. */
export function birthMoon({ year, month, day, minutes }) {
  const ms = Date.UTC(year, month - 1, day) - 5.5 * HOUR + minutes * 60000
  const date = new Date(ms)
  const phase = moonPhase(date)
  const longitude = grahaPosition('chandra', date)
  const sign = signAt(ms)
  const star = Math.floor(longitude / NAKSHATRA)
  const [before, after] = [signAt(ms - HOUR), signAt(ms + HOUR)]
  return {
    date,
    phase,
    lit: Math.round(((1 - Math.cos((phase * Math.PI) / 180)) / 2) * 100),
    longitude,
    sign,
    star,
    nakshatra: NAKSHATRAS[star],
    pada: Math.floor((longitude % NAKSHATRA) / (NAKSHATRA / 4)) + 1,
    tithi: tithiAt(date).name,
    dasha: mahadasha(longitude, date),
    // Within an hour of a sign change a small error in the birth time matters
    near: before !== after ? { sign: before === sign ? after : before, at: signChange(ms - HOUR, ms + HOUR) } : null,
  }
}
