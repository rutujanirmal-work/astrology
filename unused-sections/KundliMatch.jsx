import { useMemo, useState } from 'react'
import { RASHI_CHITRA } from '../../common/constants/rashiChitra'
import { RASHIS } from '../../common/constants/rashis'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { useSize } from '../../common/hooks/useSize'
import { useTween } from '../../common/hooks/useTween'
import { birthText, moonOf } from '../../common/utils/birthDetails'
import { gunMilan } from '../../common/utils/gunMilan'
import { SHELL } from '../constants/layout'
import { GUNAS, verdict } from '../constants/matchContent'
import BirthFields from './BirthFields'
import GunMala from './GunMala'
import Orb from './Orb'

function Person({ title, birth, moon, onChange, className }) {
  const sign = RASHIS[moon.sign]
  return (
    <div className={className}>
      <h3 className="text-[1.25rem] font-semibold">{title}</h3>
      <BirthFields whose={title} birth={birth} onChange={onChange} className="mt-2 lg:w-[19rem] lg:max-xl:w-[16.5rem] lg:max-xl:text-[1rem] lg:max-xl:[&_span]:gap-1.5 lg:max-xl:[&_span]:px-1" />
      <p className="mt-3 flex items-center gap-3 text-[1.1rem] leading-tight">
        <svg aria-hidden="true" viewBox="0 0 512 512" className="size-9 shrink-0 fill-gold-300"><path fillRule="evenodd" d={RASHI_CHITRA[sign.local]} /></svg>
        <span><strong className="font-semibold text-gold-300">{sign.name}</strong> ({sign.local}), {moon.nakshatra}</span>
      </p>
    </div>
  )
}

// Two birth Moons drawn together by their score, with the 36 points below as
// the beads of a mala.
function KundliMatch() {
  const [bride, setBride] = useState({ day: 12, month: 3, year: 1997, hour: 9, minute: 15, pm: 0 })
  const [groom, setGroom] = useState({ day: 14, month: 8, year: 1995, hour: 8, minute: 30, pm: 1 })
  const [entered, setEntered] = useState({}) // sample dates never go into the WhatsApp message
  const [stage, size] = useSize()

  const her = useMemo(() => moonOf(bride), [bride])
  const him = useMemo(() => moonOf(groom), [groom])
  const { points, total } = useMemo(() => gunMilan(her, him), [her, him])
  const herPhase = useTween(her.phase, 900, { wrap: 360 })
  const hisPhase = useTween(him.phase, 900, { wrap: 360 })
  const shown = useTween(total, 900)

  // The weakest check with the most points at stake is the one worth talking about
  const weakest = GUNAS.reduce((a, g) => (g.max - points[g.id] >= a.max - points[a.id] ? g : a))
  const orb = size && Math.min(size.H, size.W * 0.29)
  // Full marks bring the Moons close to the number; low marks leave them apart
  const near = size && Math.min(80, size.W * 0.15) + orb / 2
  const offset = size && near + Math.max(0, size.W / 2 - orb / 2 - near) * (1 - shown / 36)
  const place = (side) => ({ left: size.W / 2 + side * offset - orb / 2, top: (size.H - orb) / 2 })

  const change = (who, set) => (birth) => {
    set(birth)
    setEntered((e) => ({ ...e, [who]: true }))
  }
  const message = entered.bride && entered.groom
    ? `Bride born: ${birthText(bride)}. Groom born: ${birthText(groom)}. Our score is ${total} out of 36. Birth places: `
    : 'Birth date, time and place of both: '

  return (
    <section id={SECTION_IDS.match} data-nav="night" className="match relative overflow-hidden lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <div className={`${SHELL} flex h-full flex-col pb-14 pt-[6.5rem] lg:justify-evenly lg:pb-[min(1.5rem,2.5svh)] lg:pt-[calc(4.5rem+min(1.5rem,2.2svh))]`}>
        <div className="lg:text-center">
          <h2 className="text-balance font-display text-[2.3rem] leading-[1.08] lg:text-[clamp(1.9rem,2.75vw,2.9rem)]">How well do your stars match?</h2>
          <p className="mt-2 text-[1.1rem] lg:mt-1">Enter both birth dates and times, if you were born in India</p>
        </div>

        <div className="mt-6 grid gap-x-4 gap-y-7 lg:mt-0 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <Person title="Bride" birth={bride} moon={her} onChange={change('bride', setBride)} />
          <div ref={stage} className="relative order-last h-[8.5rem] lg:order-none lg:h-[clamp(11rem,31svh,17rem)]">
            {size && (
              <>
                <div aria-hidden="true" className="absolute" style={place(-1)}><Orb id="chandra" phase={herPhase} size={orb} /></div>
                <div aria-hidden="true" className="absolute" style={place(1)}><Orb id="chandra" phase={hisPhase} size={orb} /></div>
              </>
            )}
            <p aria-live="polite" className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
              <span className="foil-text font-display text-[clamp(2.7rem,5.4vw,5.2rem)]">{shown === total ? total : Math.round(shown)}</span>
              <span className="mt-1 text-[1.05rem] font-semibold">out of 36</span>
            </p>
          </div>
          <Person title="Groom" birth={groom} moon={him} onChange={change('groom', setGroom)} />
        </div>

        <GunMala points={points} className="mt-7 lg:mt-0" />

        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 lg:mt-0">
          <div className="max-w-[56rem] text-[1.1rem] leading-snug">
            <p>
              <strong className="font-display text-[1.45rem] font-normal text-gold-300">{verdict(total)}.</strong>{' '}
              {total < 36 && points[weakest.id] < weakest.max && <><strong className="font-semibold">{weakest.name}:</strong> {weakest.low}</>}
            </p>
            <p className="mt-1 text-[0.95rem] text-mist-200">Most families look for 18 or more. Almanacs can differ by a point or two. An astrologer also reads both full charts.</p>
          </div>
          <a
            href={whatsappLink(`Namaste ${SITE.name}, please match two kundlis for marriage. ${message}`)}
            target="_blank"
            rel="noreferrer"
            className="foil cta inline-flex min-h-[3.25rem] items-center rounded-xl px-7 text-[1.15rem] font-bold"
          >
            Ask about this match
          </a>
        </div>
      </div>
    </section>
  )
}

export default KundliMatch
