import { useRef, useState } from 'react'
import { RASHI_CHITRA } from '../../common/constants/rashiChitra'
import { GRAHAS, RASHIS } from '../../common/constants/rashis'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { useSeen } from '../../common/hooks/useSeen'
import { houseFrom, phalFor } from '../../common/utils/gochar'
import { ORDINALS } from '../constants/heroContent'
import { HOUSES } from '../constants/housesContent'
import Orb from './Orb'
import SignPicker from './SignPicker'

// North Indian kundli on a 400x400 grid, stretched to fill its box. House 1 is
// the top diamond and the rest run anticlockwise. x, y: where the name sits (%).
const PLACES = [
  { shape: '200,0 100,100 200,200 300,100', x: 50, y: 24, big: true },
  { shape: '0,0 200,0 100,100', x: 25, y: 8 },
  { shape: '0,0 100,100 0,200', x: 8.6, y: 25 },
  { shape: '0,200 100,100 200,200 100,300', x: 25, y: 50, big: true },
  { shape: '0,400 0,200 100,300', x: 8.6, y: 75 },
  { shape: '0,400 100,300 200,400', x: 25, y: 92 },
  { shape: '200,400 100,300 200,200 300,300', x: 50, y: 76, big: true },
  { shape: '200,400 300,300 400,400', x: 75, y: 92 },
  { shape: '400,400 300,300 400,200', x: 91.4, y: 75 },
  { shape: '400,200 300,300 200,200 300,100', x: 75, y: 50, big: true },
  { shape: '400,200 300,100 400,0', x: 91.4, y: 25 },
  { shape: '400,0 300,100 200,0', x: 75, y: 8 },
]

const listNames = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`)

function KundliHouses({ rashi, sky, onChoose }) {
  const [picked, setPicked] = useState(6)
  const chart = useRef(null)
  const seen = useSeen(chart)
  const house = HOUSES[picked]
  const sign = RASHIS[rashi]
  const guests = HOUSES.map((_, i) => (sky ? GRAHAS.filter((g) => houseFrom(rashi, sky.grahas[g.id]) === i + 1) : []))
  const here = guests[picked]
  // With several planets in one house, lead with a favourable one
  const readings = here.map((g) => phalFor(g.id, rashi, sky))
  const reading = readings.find((r) => r.tone === 'good') ?? readings[0]

  return (
    <section id={SECTION_IDS.services} data-nav="ruby" className="kundli relative flex flex-col pb-12 pt-[4.5rem] lg:h-svh lg:max-h-[900px] lg:min-h-[590px] lg:flex-row lg:pb-0">
      <h2 className="mx-4 mt-8 text-balance font-display text-[2.3rem] leading-[1.08] sm:mx-8 lg:hidden">Every worry has a house in your kundli</h2>
      <p className="mx-4 mb-6 mt-3 text-[1.2rem] sm:mx-8 lg:hidden">Kundli for <SignPicker rashi={rashi} onChoose={onChoose} /> ({sign.local})</p>

      <div ref={chart} role="group" aria-label="Choose what is on your mind" className="relative h-[22.5rem] w-full shrink-0 overflow-hidden sm:h-[30rem] lg:h-full lg:w-[59%]">
        {/* Clipped inside, because a clipped element does not count as on screen */}
        <div className={`kundli-chart absolute inset-0 ${seen ? 'is-open' : ''}`}>
          <svg viewBox="0 0 400 400" preserveAspectRatio="none" className="absolute inset-0 size-full">
            <linearGradient id="kundli-foil" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0" stopColor="#f9e6b0" />
              <stop offset="0.42" stopColor="#dda643" />
              <stop offset="0.66" stopColor="#f7dc97" />
              <stop offset="1" stopColor="#cf9434" />
            </linearGradient>
            {PLACES.map((p, i) => (
              <polygon
                key={i}
                points={p.shape}
                role="button"
                tabIndex={0}
                aria-pressed={i === picked}
                aria-label={`${HOUSES[i].topic}, ${ORDINALS[i]} house`}
                onClick={() => setPicked(i)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setPicked(i))}
                className={`house ${p.big ? 'is-big' : ''} ${i === picked ? 'is-on' : ''}`}
              />
            ))}
            <g className="kundli-lines pointer-events-none" fill="none" stroke="#e9bf67" strokeWidth="2.5">
              <path pathLength="1" vectorEffect="non-scaling-stroke" d="M0 0L400 400" />
              <path pathLength="1" vectorEffect="non-scaling-stroke" d="M400 0L0 400" />
              <path pathLength="1" vectorEffect="non-scaling-stroke" d="M200 0L0 200L200 400L400 200Z" />
              <path pathLength="1" vectorEffect="non-scaling-stroke" d="M0 0H400V400H0Z" />
            </g>
          </svg>

          {PLACES.map((p, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={`pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center leading-none transition-colors duration-300 ${i === picked ? 'text-night-950' : 'text-gold-100'} ${p.big ? 'gap-2 font-display text-[1.25rem] sm:text-[1.7rem] lg:text-[clamp(1.6rem,2.3vw,2.3rem)]' : 'gap-1 text-[0.98rem] font-bold sm:text-[1.2rem] lg:text-[clamp(1.1rem,1.35vw,1.4rem)]'}`}
            >
              {/* The first house carries the visitor's own sign */}
              {i === 0 && (
                <svg viewBox="0 0 512 512" className="size-9 sm:size-14" fill="currentColor"><path fillRule="evenodd" d={RASHI_CHITRA[sign.local]} /></svg>
              )}
              {i === 0 ? sign.name : HOUSES[i].topic}
              {guests[i].length > 0 && (
                <span className={`flex flex-wrap justify-center max-sm:scale-[0.78] ${p.big ? '-my-1 max-w-[10.5rem]' : '-my-1.5 max-w-[6rem]'}`}>
                  {guests[i].map((g) => <Orb key={g.id} id={g.id} size={(p.big ? 58 : 42) * (g.id === 'chandra' ? 0.72 : 1)} className={g.id === 'chandra' ? 'my-1.5' : '-mx-1.5'} />)}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-4 pt-7 sm:px-8 lg:justify-between lg:py-[min(2rem,3.4svh)] lg:pl-[4.2%] lg:pr-[7.5vw]">
        <div className="hidden lg:block">
          <h2 className="text-balance font-display text-[clamp(2.1rem,min(3vw,5.6svh),3.3rem)] leading-[1.08]">Every worry has a house in your kundli</h2>
          <p className="mt-2.5 text-[1.2rem]">Kundli for <SignPicker rashi={rashi} onChoose={onChoose} /> ({sign.local})</p>
        </div>

        <div aria-live="polite" className="flex min-h-[21rem] flex-col lg:min-h-0">
          <div key={picked} className="reading">
            <p className="text-[1.1rem] font-semibold text-gold-300">{ORDINALS[picked]} house: {house.topic}</p>
            <p className="mt-1.5 text-balance text-[1.75rem] font-medium leading-[1.14] tracking-[-0.015em] lg:text-[clamp(1.6rem,min(2.2vw,4.6svh),2.3rem)]">“{house.worry}”</p>
            <p className="mt-3 text-pretty lg:mt-[min(0.75rem,1.3svh)] text-[1.1rem] leading-snug">{house.look}</p>
            {sky && (
              <p className="mt-3 text-pretty lg:mt-[min(0.75rem,1.3svh)] text-[1.1rem] leading-snug">
                {here.length ? (
                  <>
                    <strong className="font-bold text-gold-100">{listNames(here.map((g) => g.name))} {here.length > 1 ? 'are' : 'is'} here today</strong> for {sign.name}. {reading.line}
                  </>
                ) : (
                  <><strong className="font-bold text-gold-100">No planet is here today</strong> for {sign.name}. Your birth chart tells the rest.</>
                )}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 lg:mt-0">
          <p className="mb-2.5 text-[1.2rem] font-bold">{house.service}</p>
          <a
            href={whatsappLink(`Namaste ${SITE.name}, I want to ask about ${house.service}. My Moon sign is ${sign.name}.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[3.25rem] items-center rounded-xl foil cta px-7 text-[1.15rem] font-bold"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default KundliHouses
