// Calendar maths for the Rashifal section: other days' skies, the days of a
// month, and the date each graha leaves the rashi it is in now.
import { grahaPosition, moonPhase, skyAt, tithiAt } from './jyotish.js'
import { istDay } from './gochar.js'

const DAY = 86400000
const IST = 5.5 * 3600000

const noon = (day) => new Date(day * DAY - IST + DAY / 2)
const moonAt = (day) => ({ date: noon(day), grahas: { chandra: grahaPosition('chandra', noon(day)) } })

// A calendar day is named after its tithi at sunrise. A short tithi can start
// and end between two sunrises (kshaya); then the day carries both names.
function dayTithi(sunrise) {
  const first = tithiAt(sunrise)
  const second = tithiAt(new Date(first.ends.getTime() + 60000))
  const skipped = second.ends.getTime() < sunrise.getTime() + DAY
  return { ...first, name: skipped ? `${first.name}, ${second.name}` : first.name, skipped }
}

/** One day in full. Today keeps the live sky; other days use noon. */
export function dayDetail(sky, day) {
  const full = day === istDay(sky.date) ? sky : skyAt(noon(day))
  return { ...full, tithi: dayTithi(full.sunrise) }
}

/** Place of a day in its week: 0 = Monday ... 6 = Sunday. */
export const weekPlace = (day) => (day + 3) % 7

/** All of today's month, stretched to reach at least `before` days back and
    `after` days ahead, in whole Monday to Sunday weeks: [{ day, date, number, phase, inMonth, grahas }]. */
export function dayStrip(sky, before, after) {
  const today = istDay(sky.date)
  const local = new Date(today * DAY)
  const first = today - local.getUTCDate() + 1
  const last = first - 1 + new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + 1, 0)).getUTCDate()
  const start = Math.min(first, today - before)
  const end = Math.max(last, today + after)
  const from = start - weekPlace(start)
  const to = end + 6 - weekPlace(end)
  return Array.from({ length: to - from + 1 }, (_, i) => {
    const day = from + i
    const at = day === today ? sky : moonAt(day)
    return { ...at, day, number: new Date(day * DAY).getUTCDate(), phase: moonPhase(at.date), inMonth: day >= first && day <= last }
  })
}

const signOn = (id, day) => Math.floor(grahaPosition(id, noon(day)) / 30)

/** Signs each planet passes through over the next `span` days (retrograde
    returns included): { id: [{ sign, from, to }] }. `to` is the first day in
    the next sign; the last stretch may run past the span. */
export function signStretches(sky, ids, span, step = 3) {
  const start = istDay(sky.date)
  const limit = start + 1100
  return Object.fromEntries(
    ids.map((id) => {
      const list = []
      let from = start
      let sign = Math.floor(sky.grahas[id] / 30)
      while (from < start + span) {
        let to = from + step
        while (to < limit && signOn(id, to) === sign) to += step
        while (to - 1 > from && signOn(id, to - 1) !== sign) to--
        list.push({ sign, from: from === start ? sky.date : noon(from), to: noon(to) })
        from = to
        sign = signOn(id, to)
      }
      return [id, list]
    }),
  )
}
