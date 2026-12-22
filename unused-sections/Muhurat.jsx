import { useMemo, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { clock, dayMonth, longDate, shortMonth, dayNumber, weekday } from '../../common/utils/formatDate'
import { nextMuhurats } from '../../common/utils/muhurat'
import { SHELL } from '../constants/layout'
import { WORKS } from '../constants/muhuratContent'
import MuhuratScene from './MuhuratScene'

const MINUTE = 60000
const STARS = Array.from({ length: 46 }, (_, i) => [70 + ((i * 18.541) % 30), (i * i * 5.77) % 72, 0.7 + ((i * 37) % 10) / 10])

const endClock = (day) => (day.to >= day.midnight ? 'midnight' : clock(day.to))
const rahuInside = (day) => day.rahuKaal[0] < day.to && day.rahuKaal[1] > day.from

// Opens at a good moment: the middle of the good time, after Rahu Kaal if needed.
function startAt(day) {
  const middle = (day.from.getTime() + Math.min(day.to, day.sunset)) / 2
  const [from, to] = day.rahuKaal.map(Number)
  if (middle < from || middle > to) return middle
  return to + 10 * MINUTE < day.to ? to + 10 * MINUTE : from - 10 * MINUTE
}

function Muhurat() {
  const [work, setWork] = useState(WORKS[0])
  const [pick, setPick] = useState(0)
  const [moved, setMoved] = useState(null) // the time the visitor dragged to
  const [dragging, setDragging] = useState(false)
  const [now] = useState(() => new Date())

  const days = useMemo(() => nextMuhurats(work.id, now), [work, now])
  const day = days[pick]

  const show = (nextWork, nextPick) => {
    setWork(nextWork)
    setPick(nextPick)
    setMoved(null)
  }

  const rise = day.sunrise.getTime()
  const span = day.midnight - rise
  const along = (time) => (time - rise) / span // 0 at sunrise, 1 at midnight
  const percent = (time) => `${along(time) * 100}%`

  const at = moved ?? startAt(day)
  const inRahu = at >= day.rahuKaal[0] && at < day.rahuKaal[1]
  const inGood = at >= day.from && at <= day.to
  const status = inGood && !inRahu ? 'Good time' : inRahu ? 'Rahu Kaal' : 'Not the good time'
  const daylight = (at - rise) / (day.sunset - rise)
  const height = Math.sin(Math.PI * Math.min(daylight, 1))

  const marks = [
    ['Sunrise', clock(day.sunrise), 0, ''],
    ['Sunset', clock(day.sunset), along(day.sunset), ''],
    ['Midnight', '', 1, '-translate-x-full text-right'],
  ]

  return (
    <section
      id={SECTION_IDS.muhurat}
      data-nav="night"
      className={`muhurat relative flex flex-col overflow-hidden lg:h-svh lg:max-h-[940px] lg:min-h-[590px] ${dragging ? 'is-dragging' : ''}`}
      style={{ '--set': along(day.sunset) }}
    >
      {/* The day */}
      <div className="relative flex min-h-[30rem] flex-1 flex-col overflow-hidden lg:min-h-0">
        <div aria-hidden="true" className="day-sky absolute inset-0" />
        <svg aria-hidden="true" className="absolute inset-0 size-full" fill="#fbe9bf">
          {STARS.map(([x, y, r], i) => <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} opacity={0.35 + (i % 4) * 0.15} />)}
        </svg>
        <div aria-hidden="true" className={`${SHELL} pointer-events-none absolute inset-0`}>
          <div className="relative h-full">
            <div className="good-light absolute inset-y-0" style={{ left: percent(day.from), width: `${along(day.to) * 100 - along(day.from) * 100}%` }} />
            <div
              className="day-move absolute size-14 -translate-x-1/2 -translate-y-1/2 lg:size-[min(5.5rem,11.5svh)]"
              style={{ left: percent(at), top: `calc(100% - ${height} * var(--arc))`, opacity: daylight > 1.02 ? 0 : 1 }}
            >
              <div className="day-sun size-full rounded-full" />
            </div>
            <MuhuratScene work={work.id} className="absolute -bottom-px right-0 h-[34%] w-[62%] lg:h-[min(47%,18rem)] lg:w-[34%]" />
          </div>
        </div>

        <div className={`${SHELL} relative flex flex-col gap-x-10 gap-y-4 pt-[6.25rem] lg:flex-row lg:items-baseline lg:justify-between lg:pt-[calc(4.5rem+min(2rem,3.6svh))]`}>
          <h2 className="font-display text-[2.4rem] leading-[1.06] lg:text-[clamp(2.1rem,3.1vw,3.2rem)]">Find your good day</h2>
          <div role="group" aria-label="What is the day for?" className="grid grid-cols-2 gap-x-6 sm:flex sm:gap-x-8">
            {WORKS.map((w) => (
              <button
                key={w.id}
                type="button"
                aria-pressed={w === work}
                onClick={() => show(w, 0)}
                className={`min-h-11 cursor-pointer text-left text-[1.25rem] font-semibold underline-offset-[8px] transition-colors lg:text-[1.35rem] ${w === work ? 'text-gold-300 underline decoration-gold-500 decoration-[3px]' : 'text-ivory-50 hover:text-gold-300'}`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* The horizon: drag along the day */}
      <div className={`${SHELL} relative z-10`}>
        <div className="relative h-[4.1rem]">
          <div aria-hidden="true" className="absolute -inset-x-[50vw] top-0 h-px bg-gold-500/45" />
          <div aria-hidden="true" className="foil good-line absolute -top-[2px] h-[5px] rounded-full" style={{ left: percent(day.from), width: `${along(day.to) * 100 - along(day.from) * 100}%` }} />
          {rahuInside(day) && (
            <div aria-hidden="true" className="absolute -top-[2px] h-[5px] bg-night-950" style={{ left: percent(day.rahuKaal[0]), width: `${(along(day.rahuKaal[1]) - along(day.rahuKaal[0])) * 100}%` }}>
              <span className="absolute left-1/2 top-4 hidden -translate-x-1/2 whitespace-nowrap text-center text-[0.95rem] leading-tight text-mist-200 lg:block">Rahu Kaal</span>
            </div>
          )}
          {marks.map(([name, time, x, align]) => (
            <p key={name} className={`absolute top-4 whitespace-nowrap text-[0.95rem] leading-tight text-mist-200 ${align}`} style={{ left: `${x * 100}%` }}>
              {name}<br />{time}
            </p>
          ))}
          <output
            className="day-move pointer-events-none absolute -top-[3.4rem] whitespace-nowrap rounded-lg bg-night-950/85 px-3 py-1 text-[1rem] font-semibold"
            style={{ left: percent(at), transform: `translateX(${-12 - along(at) * 76}%)` }}
          >
            {clock(new Date(at))} <span className={inGood && !inRahu ? 'text-gold-300' : 'font-medium text-mist-200'}>{status}</span>
          </output>
          <input
            type="range"
            aria-label="Time of day"
            aria-valuetext={`${clock(new Date(at))}, ${status}`}
            min={rise}
            max={day.midnight.getTime()}
            step={5 * MINUTE}
            value={at}
            onChange={(e) => setMoved(Number(e.target.value))}
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            className="day-range absolute -left-[22px] -top-[22px] h-11 w-[calc(100%+44px)]"
          />
        </div>
      </div>

      {/* The answer */}
      <div className={`${SHELL} grid gap-x-12 gap-y-7 pb-12 pt-2 lg:grid-cols-[1fr_auto] lg:items-end lg:pb-[min(2.5rem,4.6svh)] lg:pt-[min(1rem,1.4svh)]`}>
        <div aria-live="polite">
          <p key={`${work.id}${day.day}`} className="reading foil-text font-display text-[clamp(3.4rem,16.5vw,5.5rem)] -mb-[0.14em] pb-[0.14em] leading-[0.98] lg:whitespace-nowrap lg:text-[clamp(4.5rem,min(9vw,17svh),9.5rem)]">{dayMonth(day.from)}</p>
          <p className="mt-2 text-[1.35rem] font-semibold leading-snug lg:text-[1.5rem]">{weekday(day.from)}, {clock(day.from)} to {endClock(day)}</p>
          <p className="mt-1 text-[1.05rem] leading-snug text-mist-200">
            {day.nakshatra} nakshatra, {day.tithi}.{rahuInside(day) && ` Skip Rahu Kaal, ${clock(day.rahuKaal[0])} to ${clock(day.rahuKaal[1])}.`}
          </p>
        </div>

        <div className="lg:w-[23rem]">
          <p className="text-[1.05rem] font-semibold text-gold-300">Next good days</p>
          <div role="group" aria-label="Next good days" className="mt-1 flex justify-between">
            {days.map((d, i) => (
              <button
                key={d.day}
                type="button"
                aria-pressed={i === pick}
                aria-label={longDate(d.from)}
                onClick={() => show(work, i)}
                className={`min-h-11 cursor-pointer text-[1.2rem] font-semibold underline-offset-[7px] transition-colors ${i === pick ? 'text-gold-300 underline decoration-gold-500 decoration-[3px]' : 'hover:text-gold-300'}`}
              >
                {dayNumber(d.from)} {shortMonth(d.from)}
              </button>
            ))}
          </div>
          <a
            href={whatsappLink(`Namaste ${SITE.name}, I am looking for a good day for ${work.ask}. Is ${longDate(day.from)} right for us? Please check it with ${work.check}.`)}
            target="_blank"
            rel="noreferrer"
            className="foil cta mt-3 flex min-h-[3.25rem] items-center justify-center rounded-xl px-7 text-[1.15rem] font-bold"
          >
            Ask about {dayMonth(day.from)}
          </a>
          <p className="mt-2.5 text-[0.98rem] leading-snug text-mist-200">Panchang days for {SITE.city}. An astrologer checks {work.check} before you fix the date.</p>
        </div>
      </div>
    </section>
  )
}

export default Muhurat
