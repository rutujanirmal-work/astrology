// A birth as the visitor picks it: { day, month, year, hour (12h), minute, pm }.
import { birthMoon } from './birthMoon'

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const two = (n) => String(n).padStart(2, '0')
export const daysIn = (b) => new Date(b.year, b.month, 0).getDate()

/** One field changed; 31 April becomes 30 April. */
export function changeBirth(birth, key, value) {
  const next = { ...birth, [key]: value }
  return { ...next, day: Math.min(next.day, daysIn(next)) }
}

export const moonOf = ({ year, month, day, hour, minute, pm }) => birthMoon({ year, month, day, minutes: ((hour % 12) + pm * 12) * 60 + minute })

export const birthText = (b) => `${b.day} ${MONTHS[b.month - 1]} ${b.year}, ${b.hour}:${two(b.minute)} ${b.pm ? 'pm' : 'am'}`
