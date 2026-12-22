// Matches planet positions to GOCHAR_PHAL. No astronomy library here, so the
// page can use it without loading the heavy maths up front.
import { GOCHAR_PHAL, SHANI_PERIODS } from '../constants/gocharPhal.js'

const DAY = 86400000
const IST = 5.5 * 3600000

/** Indian day number, so daily text changes at midnight IST. */
export const istDay = (date) => Math.floor((date.getTime() + IST) / DAY)

/** House (1-12) of a sign index counted from another sign index. */
export const houseOf = (rashi, sign) => ((((sign - rashi) % 12) + 12) % 12) + 1

/** House (1-12) of a longitude counted from a sign index (0-11). */
export const houseFrom = (rashi, longitude) => houseOf(rashi, Math.floor(longitude / 30))

/** The entry for a planet in a house: { graha, house, tone, meaning, line }. */
export function phalAt(graha, house, date) {
  const { lines, ...entry } = GOCHAR_PHAL[graha][house - 1]
  return { graha, house, ...entry, line: lines[istDay(date) % lines.length] }
}

export const phalFor = (graha, rashi, sky) => phalAt(graha, houseFrom(rashi, sky.grahas[graha]), sky.date)

/** Sade Sati or Dhaiya for a Moon sign, or null. */
export const shaniPeriod = (rashi, sky) => SHANI_PERIODS[houseFrom(rashi, sky.grahas.shani)] ?? null

export const MONTH_GRAHAS = ['surya', 'mangal', 'budh', 'shukra']
export const YEAR_GRAHAS = ['guru', 'shani', 'rahu', 'ketu']
