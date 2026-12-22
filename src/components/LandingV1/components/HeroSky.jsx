import { RASHIS } from '../../common/constants/rashis'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { clock, longDate } from '../../common/utils/formatDate'
import { istDay, phalFor, shaniPeriod } from '../../common/utils/gochar'
import { DAY_TONE, ORDINALS } from '../constants/heroContent'
import { SHELL } from '../constants/layout'
import Horizon from './Horizon'
import RashiWheel from './RashiWheel'

// "until 2:24 pm", plus "tomorrow" when it ends after midnight IST.
const until = (now, end) => `until ${clock(end)}${istDay(end) > istDay(now) ? ' tomorrow' : ''}`

function Panchang({ sky }) {
  const items = [
    ['Tithi', sky && sky.tithi.name, sky && until(sky.date, sky.tithi.ends)],
    ['Nakshatra', sky && sky.nakshatra.name, sky && until(sky.date, sky.nakshatra.ends)],
    ['Rahu Kaal', sky && `${clock(sky.rahuKaal[0])} to ${clock(sky.rahuKaal[1])}`, 'Avoid starting new work'],
    ['Sunrise', sky && clock(sky.sunrise), sky && `Sunset ${clock(sky.sunset)}`],
  ]
  return (
    <div data-nav="night" className="relative bg-night-950 text-ivory-50">
      <dl className={`${SHELL} grid grid-cols-2 gap-x-6 gap-y-4 pb-5 pt-3 lg:grid-cols-[auto_repeat(4,1fr)] lg:pb-4 lg:pt-2`}>
        <div className="col-span-2 self-center text-[0.95rem] leading-snug text-mist-200 lg:col-span-1 lg:pr-6">
          <span className="font-semibold text-gold-300">Today’s panchang</span>
          <br />
          {SITE.city}
          {sky && `, ${longDate(sky.date)}`}
        </div>
        {items.map(([label, value, note]) => (
          <div key={label} className="min-h-[4.1rem]">
            <dt className="text-sm text-mist-200">{label}</dt>
            <dd className="text-[1.05rem] font-semibold leading-tight">{value ?? '...'}</dd>
            <dd className="text-sm text-mist-200">{note}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function HeroSky({ sky, rashi, onChoose }) {
  const chosen = RASHIS[rashi]

  const reading = sky && phalFor('chandra', rashi, sky)
  const saturn = sky && shaniPeriod(rashi, sky)

  return (
    <section id="top" className="hero-sky flex flex-col lg:h-svh lg:max-h-[1000px] lg:min-h-[600px]">
      <div className="relative flex min-h-0 flex-1 flex-col pt-[4.5rem]">
        <Horizon />
        <div className={`${SHELL} relative grid min-h-0 flex-1 grid-cols-1 items-center gap-x-12 pb-14 pt-5 lg:grid-cols-[1.02fr_1fr] lg:pb-8 lg:pt-0`}>
          <div className="min-w-0">
            <h1 className="max-w-[13em] text-balance font-display text-[2.6rem] leading-[1.06] sm:text-[3.4rem] lg:text-[clamp(2.8rem,min(4.4vw,7.8svh),4.9rem)]">
              What do today’s planets say <span className="foil-text">about you?</span>
            </h1>

            {/* Phones: swipe strip. Larger screens choose on the wheel. */}
            <div className="-mx-4 mt-5 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:hidden">
              {RASHIS.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  aria-pressed={i === rashi}
                  onClick={() => onChoose(i)}
                  className={`min-h-11 shrink-0 snap-start rounded-lg px-4 text-[1.05rem] font-semibold transition-colors ${i === rashi ? 'foil' : 'bg-night-950/55 text-ivory-50'}`}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="mt-5 min-h-[10.4rem] max-w-[33rem] lg:mt-[min(2rem,3.5svh)] lg:min-h-[8.9rem]">
              <p className="text-[1.05rem] font-semibold text-gold-300">
                {chosen.name} ({chosen.local}) today{reading && `: ${DAY_TONE[reading.tone]}`}
                <a href={`#${SECTION_IDS.birth}`} className="ml-4 inline-block font-medium text-ivory-50 underline decoration-gold-500 underline-offset-4 hover:text-gold-300">Find my sign</a>
              </p>
              {/* key: replays the entrance when the rashi changes */}
              <p key={rashi} className="reading mt-1 text-pretty text-[1.4rem] font-medium leading-[1.28] lg:text-[1.55rem]">
                {reading ? reading.line : 'Choose your Moon sign and read your day.'}
              </p>
              <p className="mt-2 text-[0.98rem] leading-snug text-mist-200">
                {reading && `The Moon is in the ${ORDINALS[reading.house - 1]} house from your sign.`}
                {saturn && (
                  <>
                    <br />
                    You are in <strong className="font-semibold text-ivory-50">{saturn.name}{saturn.phase && `, phase ${saturn.phase} of 3`}</strong>.
                  </>
                )}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`#${SECTION_IDS.book}`}
                className="cta inline-flex min-h-13 items-center rounded-xl foil px-7 text-[1.1rem] font-bold"
              >
                Book a consultation
              </a>
              <a
                href={whatsappLink(`Namaste ${SITE.name}, I want to get my kundli made.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-[1.05rem] font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px] hover:text-gold-300"
              >
                Get your kundli
              </a>
            </div>
          </div>

          <div className="mx-auto mt-8 aspect-square w-full max-w-[30rem] lg:mt-0 lg:w-[min(100%,calc(min(100svh,1000px)-11.5rem))] lg:max-w-none">
            <RashiWheel rashi={rashi} onChoose={onChoose} grahas={sky?.grahas} />
          </div>
        </div>
      </div>
      <Panchang sky={sky} />
    </section>
  )
}

export default HeroSky
