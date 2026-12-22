import { useMemo, useState } from 'react'
import { RASHI_CHITRA } from '../../common/constants/rashiChitra'
import { GRAHAS, RASHIS } from '../../common/constants/rashis'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { useSize } from '../../common/hooks/useSize'
import { useTween } from '../../common/hooks/useTween'
import { birthText, moonOf } from '../../common/utils/birthDetails'
import { clock, shortMonth, year } from '../../common/utils/formatDate'
import { shaniPeriod } from '../../common/utils/gochar'
import { grahaPosition } from '../../common/utils/jyotish'
import { moonWords, SIGN_FACTS } from '../constants/birthContent'
import { SHELL } from '../constants/layout'
import BirthFields from './BirthFields'
import Orb from './Orb'

// Same star field every time: a simple repeatable scatter
const STARS = Array.from({ length: 90 }, (_, i) => [(i * 61.8034) % 100, (i * i * 7.31) % 100, 0.6 + ((i * 37) % 10) / 9])

const planet = (id) => GRAHAS.find((g) => g.id === id).name

// What a birth chart reader would tell first.
function birthFacts(moon) {
  const { lord, day } = SIGN_FACTS[moon.sign]
  const saturn = shaniPeriod(moon.sign, { grahas: { shani: grahaPosition('shani', new Date()) } })
  return [
    ['Nakshatra', `${moon.nakshatra}, part ${moon.pada}`],
    ['Mahadasha now', `${planet(moon.dasha.lord)}, until ${shortMonth(moon.dasha.ends)} ${year(moon.dasha.ends)}`],
    ['Sade Sati now', !saturn ? 'No' : saturn.phase ? `Yes, phase ${saturn.phase} of 3` : 'No, Shani Dhaiya'],
    ['Birth tithi', moon.tithi],
    ['Ruling planet', planet(lord)],
    ['Good day', day],
  ]
}

// The visitor's birth date and time bring up the real Moon of that moment,
// with the Moon sign and nakshatra it stood in.
function BirthMoon({ onChoose }) {
  const [birth, setBirth] = useState({ day: 15, month: 8, year: 1995, hour: 6, minute: 30, pm: 0 })
  const [entered, setEntered] = useState(false) // until then the date is only a sample, so WhatsApp leaves it out
  const [stage, size] = useSize()

  const change = (next) => {
    setEntered(true)
    setBirth(next)
  }

  const moon = useMemo(() => moonOf(birth), [birth])
  const facts = useMemo(() => birthFacts(moon), [moon])
  const phase = useTween(moon.phase, 900, { wrap: 360 })
  const sign = RASHIS[moon.sign]
  const when = birthText(birth)
  const orb = size && Math.min(size.W, size.H)

  return (
    <section id={SECTION_IDS.birth} data-nav="ruby" className="birth relative overflow-hidden lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <svg aria-hidden="true" className="absolute inset-0 size-full" fill="#fbe9bf">
        {STARS.map(([x, y, r], i) => <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} opacity={(0.2 + (i % 5) * 0.13) * (x < 55 ? 0.4 : 1)} />)}
      </svg>

      <div className={`${SHELL} relative grid h-full gap-x-12 pb-14 pt-[6.5rem] lg:grid-cols-[1.08fr_1fr] lg:pb-[min(2.5rem,4.5svh)] lg:pt-[calc(4.5rem+min(2.25rem,4svh))]`}>
        <div className="flex flex-col lg:justify-center">
          <div>
            <h2 className="text-balance font-display text-[2.3rem] leading-[1.08] lg:whitespace-nowrap lg:text-[clamp(1.9rem,2.75vw,2.9rem)]">See the Moon you were born under</h2>
            <p className="mt-4 text-[1.15rem] font-semibold lg:mt-[min(1.25rem,1.8svh)]">Enter your birth date and time, if you were born in India</p>
            <BirthFields birth={birth} onChange={change} className="mt-2.5" />
          </div>

          <div className="mt-4 lg:mt-3">
            <div aria-live="polite" className="min-h-[21rem] lg:min-h-0">
              <p className="text-[1.1rem] font-semibold text-gold-300">Your Moon sign is {sign.local} rashi</p>
              <div className="mt-1 flex items-center gap-4">
                <svg aria-hidden="true" viewBox="0 0 512 512" className="size-14 shrink-0 fill-gold-300 lg:size-[min(5rem,9.6svh)]"><path fillRule="evenodd" d={RASHI_CHITRA[sign.local]} /></svg>
                <p className="foil-text font-display text-[2.7rem] leading-[1.05] lg:text-[clamp(2.7rem,min(4.6vw,8.8svh),5rem)]">{sign.name}</p>
              </div>
              <p className="mt-1.5 max-w-[35rem] text-pretty text-[1.1rem] leading-snug">
                {moon.near ? (
                  <>The Moon changed sign at {clock(moon.near.at)}, close to your birth. If your birth time is a little off, you may be {RASHIS[moon.near.sign].name}.</>
                ) : (
                  SIGN_FACTS[moon.sign].nature
                )}
              </p>
              <dl className="mt-5 grid max-w-[37rem] grid-cols-2 gap-x-5 gap-y-3 lg:mt-[min(1.5rem,2svh)] lg:grid-cols-[1.3fr_1.35fr_1fr] lg:gap-y-[clamp(0.35rem,1.6svh,1.1rem)]">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[0.95rem] leading-tight text-gold-300">{label}</dt>
                    <dd className="text-[1.05rem] font-semibold leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-[min(1.5rem,2.2svh)]">
              <a
                href={whatsappLink(`Namaste ${SITE.name}, I want my full kundli. ${entered ? `Born: ${when}. Moon sign: ${sign.name}. Birth place: ` : 'My birth date, time and place: '}`)}
                target="_blank"
                rel="noreferrer"
                className="foil cta inline-flex min-h-[3.25rem] items-center rounded-xl px-7 text-[1.15rem] font-bold"
              >
                Get my full kundli
              </a>
              <a href={`#${SECTION_IDS.rashifal}`} onClick={() => onChoose(moon.sign)} className="inline-flex min-h-11 items-center text-[1.1rem] font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px] hover:text-gold-300">
                Read today for {sign.name}
              </a>
            </div>
          </div>
        </div>

        <figure className="row-start-2 mt-8 flex min-h-0 flex-col items-center lg:col-start-2 lg:row-start-1 lg:mt-0">
          <div ref={stage} className="relative flex aspect-square w-full max-w-[24rem] items-center justify-center lg:aspect-auto lg:min-h-0 lg:max-w-none lg:flex-1">
            {orb && (
              <>
                <div aria-hidden="true" className="moon-halo absolute rounded-full" style={{ width: orb * 1.5, height: orb * 1.5 }} />
                <Orb id="chandra" phase={phase} size={orb} className="relative" />
              </>
            )}
          </div>
          <figcaption className="relative mt-3 text-center text-[1.1rem]">
            <strong className="font-semibold text-gold-300">{moonWords(moon.phase)}, {moon.lit}% lit</strong>
            <span className="block">{when}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default BirthMoon
