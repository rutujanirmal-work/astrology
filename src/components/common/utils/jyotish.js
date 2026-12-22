// Vedic (sidereal) sky maths. No API and no AI: planet positions come from the
// astronomy-engine library, converted to the Lahiri zodiac used by Indian
// panchangs. Checked against published values in scripts/check-jyotish.mjs.
import { NAKSHATRAS } from '../constants/nakshatras.js'
import {
  Body,
  Ecliptic,
  GeoVector,
  MakeTime,
  Observer,
  SearchMoonPhase,
  SearchRiseSet,
} from 'astronomy-engine'

const DAY = 86400000
const IST = 5.5 * 3600000
const PUNE = new Observer(18.5204, 73.8567, 560)

const mod = (n, m) => ((n % m) + m) % m

// Lahiri ayanamsa: 23°51'11" at J2000, growing with precession.
const ayanamsa = (time) => 23.85306 + (time.tt / 365.25) * 0.0139689

const tropical = (body, time) => Ecliptic(GeoVector(body, time, true)).elon
const sidereal = (body, time) => mod(tropical(body, time) - ayanamsa(time), 360)

// Mean lunar node. Rahu always moves backwards; Ketu sits opposite.
const rahu = (time) => mod(125.04452 - 1934.136261 * (time.tt / 36525) - ayanamsa(time), 360)

const BODIES = [
  ['surya', Body.Sun],
  ['chandra', Body.Moon],
  ['mangal', Body.Mars],
  ['budh', Body.Mercury],
  ['guru', Body.Jupiter],
  ['shukra', Body.Venus],
  ['shani', Body.Saturn],
]


const TITHIS = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami',
  'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi',
]

// Which eighth of the daylight is Rahu Kaal, Sunday first.
const RAHU_PART = [8, 2, 7, 5, 6, 4, 3]

const BODY_OF = Object.fromEntries(BODIES)

/** Sidereal longitude (0-360) of one graha. */
export function grahaPosition(id, date) {
  const time = MakeTime(date)
  if (id === 'rahu') return rahu(time)
  if (id === 'ketu') return mod(rahu(time) + 180, 360)
  return sidereal(BODY_OF[id], time)
}

/** Sidereal longitude of all nine grahas. */
export const grahaPositions = (date) =>
  Object.fromEntries([...Object.keys(BODY_OF), 'rahu', 'ketu'].map((id) => [id, grahaPosition(id, date)]))

export function tithiAt(date) {
  const time = MakeTime(date)
  const n = Math.floor(mod(tropical(Body.Moon, time) - tropical(Body.Sun, time), 360) / 12) // 0-29
  const paksha = n < 15 ? 'Shukla' : 'Krishna'
  const name = n === 14 ? 'Purnima' : n === 29 ? 'Amavasya' : `${paksha} ${TITHIS[n % 15]}`
  return { name, day: (n % 15) + 1, waxing: n < 15, ends: SearchMoonPhase(((n + 1) * 12) % 360, time, 3).date }
}

/** Sun to Moon angle: 0 new moon, 180 full moon. */
export const moonPhase = (date) => mod(tropical(Body.Moon, MakeTime(date)) - tropical(Body.Sun, MakeTime(date)), 360)

export function nakshatraAt(date) {
  const width = 360 / 27
  const indexAt = (ms) => Math.floor(sidereal(Body.Moon, MakeTime(new Date(ms))) / width)
  const now = date.getTime()
  const n = indexAt(now)
  // The Moon spends about 20-27 hours in one nakshatra: bisect for the exit.
  let lo = now
  let hi = now + 1.3 * DAY
  while (hi - lo > 15000) {
    const mid = (lo + hi) / 2
    if (indexAt(mid) === n) lo = mid
    else hi = mid
  }
  return { name: NAKSHATRAS[n], ends: new Date(hi) }
}

/** Sunrise, sunset and Rahu Kaal for the Indian calendar day of `date`, in Pune
    unless another place is given. */
export function sunTimes(date, place = PUNE) {
  const istMidnight = Math.floor((date.getTime() + IST) / DAY) * DAY - IST
  const start = MakeTime(new Date(istMidnight))
  const sunrise = SearchRiseSet(Body.Sun, place, 1, start, 1).date
  const sunset = SearchRiseSet(Body.Sun, place, -1, start, 1).date
  const weekday = new Date(istMidnight + IST).getUTCDay()
  const part = (sunset - sunrise) / 8
  const from = sunrise.getTime() + (RAHU_PART[weekday] - 1) * part
  return { sunrise, sunset, rahuKaal: [new Date(from), new Date(from + part)] }
}

/** Everything the page shows about the sky right now. */
export function skyAt(date = new Date()) {
  return {
    date,
    grahas: grahaPositions(date),
    tithi: tithiAt(date),
    nakshatra: nakshatraAt(date),
    ...sunTimes(date),
  }
}
