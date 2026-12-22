import { useMemo, useState } from 'react'
import { GRAHAS, RASHIS } from '../../common/constants/rashis'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { useSeen } from '../../common/hooks/useSeen'
import { useSize } from '../../common/hooks/useSize'
import { clock, dayMonth, longDate, monthName, monthYear, weekday } from '../../common/utils/formatDate'
import { houseOf, istDay, MONTH_GRAHAS, phalAt, phalFor, shaniPeriod, YEAR_GRAHAS } from '../../common/utils/gochar'
import { dayDetail, dayStrip, signStretches, weekPlace } from '../../common/utils/skyCalendar'
import { ORDINALS } from '../constants/heroContent'
import { SHELL } from '../constants/layout'
import { SOURCE_NOTE, TONE, VIEWS } from '../constants/rashifalContent'
import MoonPath from './MoonPath'
import Orb from './Orb'
import SignPicker from './SignPicker'
import YearDome from './YearDome'

const SPAN = 365
const NAME = Object.fromEntries(GRAHAS.map((g) => [g.id, g.name]))

// Fixed scatter of faint stars, in percent of the section.
const STARS = Array.from({ length: 70 }, (_, i) => ({ x: (i * 61.803) % 100, y: (i * i * 7.31 + i * 13.7) % 78, r: 0.6 + ((i * 7) % 5) * 0.22, o: 0.18 + ((i * 11) % 7) * 0.07 }))

function Fact({ label, children }) {
  return (
    <div>
      <dt className="text-[0.95rem] text-mist-200/80">{label}</dt>
      <dd className="font-semibold">{children}</dd>
    </div>
  )
}

function WeekButton({ back, onClick, disabled }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={`group flex min-h-12 shrink-0 items-center gap-3 text-[1.05rem] font-medium transition-colors hover:text-gold-300 disabled:pointer-events-none disabled:opacity-30 lg:w-44 ${back ? '' : 'flex-row-reverse'}`}>
      <span className="grid size-11 place-items-center rounded-full border border-mist-200/40 transition-colors group-hover:border-gold-300">
        <svg aria-hidden="true" viewBox="0 0 20 20" className={`size-5 ${back ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
      </span>
      {back ? 'Previous week' : 'Next week'}
    </button>
  )
}

function Rashifal({ rashi, onChoose, sky }) {
  const [view, setView] = useState('week')
  const [pickedDay, setPickedDay] = useState(null)
  const [monthPlanet, setMonthPlanet] = useState(null)
  const [yearPick, setYearPick] = useState({ id: 'guru', i: 0 })
  const [stage, size] = useSize()
  const seen = useSeen(stage)
  const sign = RASHIS[rashi]

  const data = useMemo(() => sky && { days: dayStrip(sky, 7, 14), month: signStretches(sky, MONTH_GRAHAS, 1, 1), year: signStretches(sky, YEAR_GRAHAS, SPAN) }, [sky])
  const today = sky && istDay(sky.date)
  const day = pickedDay ?? today
  const detail = useMemo(() => sky && dayDetail(sky, day), [sky, day])

  const pickDay = (d) => {
    setPickedDay(d)
    setMonthPlanet(null)
  }
  const onTabKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = VIEWS[(VIEWS.findIndex((v) => v.id === view) + step + VIEWS.length) % VIEWS.length].id
    setView(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  const moonTone = (d) => phalFor('chandra', rashi, d).tone
  const yearPhal = (id, s) => phalAt(id, houseOf(rashi, s.sign), s.from)

  // Whatever is chosen above, one reading is shown: { title, tone, line }.
  let reading
  let facts
  if (sky) {
    const moon = phalFor('chandra', rashi, detail)
    reading = { title: `${day === today ? 'Today, ' : ''}${weekday(detail.date)} ${dayMonth(detail.date)}`, ...moon }
    if (view === 'month' && monthPlanet) {
      reading = { title: `${NAME[monthPlanet]}, until ${dayMonth(data.month[monthPlanet][0].to)}`, ...phalFor(monthPlanet, rashi, sky) }
    } else if (view === 'month' && pickedDay === null) {
      const good = data.days.filter((d) => d.inMonth && moonTone(d) === 'good').length
      reading = { title: monthYear(sky.date), line: `${good} good days for you in ${monthName(sky.date)}. Look for the golden moons.` }
    } else if (view === 'year') {
      const s = data.year[yearPick.id][yearPick.i]
      reading = { title: `${NAME[yearPick.id]}, ${yearPick.i ? longDate(s.from) : 'now'} to ${longDate(s.to)}`, ...yearPhal(yearPick.id, s) }
    }
    facts = { tithi: detail.tithi.name, house: moon.house, rahu: `${clock(detail.rahuKaal[0])} to ${clock(detail.rahuKaal[1])}` }
  }

  const period = sky && shaniPeriod(rashi, sky)
  const canStep = (weeks) => data.days.some((d) => d.day === day + weeks * 7)
  // The same weekday a week away; the current week always opens on today.
  const stepWeek = (weeks) => {
    if (!canStep(weeks)) return
    const next = day + weeks * 7
    pickDay(next - weekPlace(next) === today - weekPlace(today) ? today : next)
  }

  return (
    <section id={SECTION_IDS.rashifal} data-nav="night" className="night relative overflow-hidden lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        {STARS.map((s, i) => <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#fdf6e6" opacity={s.o} />)}
      </svg>

      <div className="relative flex h-full flex-col pb-6 pt-24 lg:pb-4 lg:pt-[5.25rem]">
        <div className={`${SHELL} relative z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:pointer-events-none lg:h-12 lg:*:pointer-events-auto`}>
          <h2 className="font-display text-[2rem] leading-tight lg:text-[1.9rem]">
            The sky for <SignPicker rashi={rashi} onChoose={onChoose} />
          </h2>
          <div role="tablist" aria-label="Horoscope period" onKeyDown={onTabKey} className="flex gap-6">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                id={`tab-${v.id}`}
                type="button"
                role="tab"
                aria-selected={v.id === view}
                aria-controls="rashifal-stage"
                tabIndex={v.id === view ? 0 : -1}
                onClick={() => setView(v.id)}
                className={`min-h-11 text-[1.25rem] transition-colors ${v.id === view ? 'font-bold text-gold-300' : 'font-medium text-mist-200/80 hover:text-white'}`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div id="rashifal-stage" role="tabpanel" aria-labelledby={`tab-${view}`} className="relative z-10 flex min-h-0 flex-1 flex-col">
          <div ref={stage} className="relative mt-5 h-[19rem] shrink-0 lg:-mt-10 lg:h-auto lg:min-h-0 lg:flex-1">
            {data && size && (
              <>
                {view !== 'year' && <MoonPath view={view} days={data.days} today={today} picked={day} onPick={pickDay} onWeekStep={stepWeek} toneOf={moonTone} size={size} awake={seen} />}
                {view === 'year' && (
                  <YearDome
                    start={sky.date}
                    span={SPAN}
                    stretches={data.year}
                    picked={yearPick}
                    onPick={setYearPick}
                    toneOf={(id, s) => yearPhal(id, s).tone}
                    size={size}
                    period={
                      <>
                        <span className="text-[1.15rem] font-bold leading-tight sm:text-[1.6rem]">{period ? period.name : 'No Sade Sati'}</span>
                        <span className="text-[0.95rem] text-mist-200/85 sm:text-[1.05rem]">{period?.phase ? `phase ${period.phase} of 3` : period ? `until ${monthYear(data.year.shani[0].to)}` : 'right now'}</span>
                      </>
                    }
                  />
                )}
              </>
            )}
          </div>

          <div className={`${SHELL} mt-5 flex flex-wrap items-center justify-between gap-x-6 lg:mt-3 lg:flex-nowrap`}>
            {view === 'week' && data ? <WeekButton back disabled={!canStep(-1)} onClick={() => stepWeek(-1)} /> : <span className="hidden w-44 lg:block" />}
            <div aria-live="polite" className="order-last mt-3 flex min-h-[10.5rem] w-full flex-col items-center text-center lg:order-none lg:mt-0 lg:min-h-[clamp(7.4rem,20svh,10rem)] lg:w-auto lg:flex-1">
              {reading ? (
                <div key={reading.title + rashi} className="reading">
                  <p className="flex flex-wrap items-baseline justify-center gap-x-3 text-[1.1rem] text-mist-200">
                    {reading.title}
                    {reading.tone && <span className={`font-bold ${reading.tone === 'good' ? 'text-gold-300' : 'text-white'}`}>{TONE[reading.tone]}</span>}
                  </p>
                  <p className="mx-auto mt-1.5 max-w-[25em] text-balance font-display text-[1.75rem] leading-[1.18] lg:text-[clamp(1.95rem,min(3vw,5.4svh),3.1rem)]">{reading.line}</p>
                </div>
              ) : (
                <p className="text-mist-200">Finding today’s planet positions...</p>
              )}
            </div>
            {view === 'week' && data ? <WeekButton disabled={!canStep(1)} onClick={() => stepWeek(1)} /> : <span className="hidden w-44 lg:block" />}
          </div>

          <div className={`${SHELL} mt-3 flex min-h-[4rem] items-center justify-center`}>
            {facts && view === 'week' && (
              <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-3 text-center leading-snug sm:flex sm:justify-center sm:gap-x-16">
                <Fact label="Tithi">{facts.tithi}</Fact>
                <Fact label="Moon from your sign">{ORDINALS[facts.house - 1]} house</Fact>
                <div className="max-sm:col-span-2"><Fact label="Avoid new work (Rahu Kaal)">{facts.rahu}</Fact></div>
              </dl>
            )}
            {data && view === 'month' && (
              <div role="group" aria-label="Planets this month" className="grid w-full grid-cols-2 sm:flex sm:justify-center sm:gap-x-8">
                {MONTH_GRAHAS.map((id) => {
                  const tone = phalFor(id, rashi, sky).tone
                  const on = monthPlanet === id
                  return (
                    <button key={id} type="button" aria-pressed={on} onClick={() => setMonthPlanet(on ? null : id)} className="group flex items-center gap-1.5 text-left leading-tight">
                      <Orb id={id} size={64} className={`transition-transform duration-300 group-hover:scale-110 ${on ? 'scale-115' : ''}`} />
                      <span>
                        <span className={`block text-[1.1rem] font-semibold ${on ? 'underline decoration-gold-300 decoration-2 underline-offset-4' : ''}`}>{NAME[id]}</span>
                        <span className={`text-[0.95rem] ${tone === 'good' ? 'text-[#f4d58d]' : 'text-mist-200/80'}`}>{TONE[tone]}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
            {data && view === 'year' && (
              <p className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-[1.02rem] text-mist-200">
                <span className="flex items-center gap-2.5"><span aria-hidden="true" className="h-3 w-9 rounded-full bg-gold-300" />Good time</span>
                <span className="flex items-center gap-2.5"><span aria-hidden="true" className="h-[3px] w-9 rounded-full bg-[#8fc4c4]" />Go gently</span>
                <span>Tap any orbit to read it</span>
              </p>
            )}
          </div>
        </div>

        <div className={`${SHELL} mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 lg:mt-1`}>
          <p className="max-w-[46rem] text-[0.92rem] leading-snug text-mist-200/75">{SOURCE_NOTE}</p>
          <a href={whatsappLink(`Namaste ${SITE.name}, my Moon sign is ${sign.name}. I want to understand my horoscope in detail.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[1.05rem] font-semibold underline decoration-gold-300 decoration-2 underline-offset-[6px] hover:text-gold-300">
            Ask an astrologer about this
          </a>
        </div>
      </div>
    </section>
  )
}

export default Rashifal
