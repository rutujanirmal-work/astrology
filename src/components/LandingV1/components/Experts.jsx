import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { EXPERTS } from '../constants/expertsContent'
import { SHELL } from '../constants/layout'

// One expert fills the section at a time; four small faces switch between them.
function Experts() {
  const [picked, setPicked] = useState(0)
  // The other photos download only after the first one is on screen
  const [loaded, setLoaded] = useState(false)
  const expert = EXPERTS[picked]
  const [first, last] = expert.name.split(' ')
  const facts = [
    ['Keep ready', expert.ready],
    ['Meet by', expert.meets],
    ['Speaks', expert.speaks],
  ]

  return (
    <section id={SECTION_IDS.experts} data-nav="night" className="experts relative overflow-hidden lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <h2 className="px-4 pb-4 pt-[6.5rem] font-display text-[2.1rem] leading-[1.1] sm:px-8 lg:hidden">Meet our experts</h2>

      <div className="relative h-[27rem] overflow-hidden lg:static lg:h-auto lg:overflow-visible">
        {EXPERTS.map((e, i) =>
          i === picked || loaded ? (
            <img
              key={e.id}
              src={e.photo.large}
              srcSet={`${e.photo.small} 960w, ${e.photo.large} 1536w`}
              sizes="(min-width: 64rem) 78vw, 42rem"
              width="1536"
              height="1024"
              alt={i === picked ? `${e.name}, ${e.title}` : ''}
              onLoad={() => setLoaded(true)}
              style={{ '--x': e.x }}
              className={`portrait absolute bottom-0 left-0 max-w-none lg:left-auto lg:right-0 ${i === picked ? 'is-on' : ''}`}
            />
          ) : null,
        )}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#041d27] to-transparent lg:hidden" />
        <div className="absolute inset-y-0 right-0 hidden w-[18%] bg-linear-to-l from-night-950/85 to-transparent lg:block" />
      </div>

      <div role="group" aria-label="Choose an expert" className="relative z-10 flex justify-between px-4 pt-3 sm:justify-start sm:gap-8 sm:px-8 lg:absolute lg:bottom-0 lg:right-[2.6%] lg:top-[4.5rem] lg:flex-col lg:justify-center lg:gap-[min(1.1rem,2svh)] lg:p-0">
        {EXPERTS.map((e, i) => (
          <button key={e.id} type="button" aria-pressed={i === picked} aria-label={`${e.name}, ${e.skill}`} onClick={() => setPicked(i)} className="group flex flex-col items-center gap-1.5">
            <img
              src={e.photo.face}
              alt=""
              width="72"
              height="72"
              className={`size-16 rounded-full object-cover outline-3 outline-offset-3 transition-[outline-color,filter] lg:size-[min(4.5rem,10.4svh)] ${i === picked ? 'outline-gold-500' : 'outline-transparent brightness-75 group-hover:brightness-110'}`}
            />
            <span className={`text-[0.95rem] font-semibold leading-tight ${i === picked ? 'text-gold-300' : 'text-ivory-50'}`}>{e.skill}</span>
          </button>
        ))}
      </div>

      <div className={`${SHELL} pointer-events-none relative flex flex-col pb-14 pt-7 lg:h-full lg:justify-between lg:pb-[min(2.75rem,5svh)] lg:pt-[calc(4.5rem+min(2.25rem,3.6svh))]`}>
        <h2 className="hidden text-[1.5rem] font-semibold text-gold-300 lg:block">Meet our experts</h2>
        <div className="pointer-events-auto max-w-[31rem] lg:w-[43%]">
          <div key={expert.id} aria-live="polite" className="reading min-h-[29rem] lg:min-h-0">
            <h3 className="font-display text-[2.5rem] leading-[1.02] lg:text-[clamp(2.6rem,min(4.6vw,8.6svh),5.2rem)]">
              <span className="foil-text">{first}</span> <span className="block">{last}</span>
            </h3>
            <p className="mt-2 text-[1.3rem] font-bold text-gold-300 lg:mt-[min(0.6rem,1.1svh)]">{expert.title}</p>
            <p className="mt-1.5 text-pretty text-[1.1rem] leading-[1.35]">{expert.about}</p>
            <ul aria-label="Expert in" className="mt-4 grid gap-x-6 gap-y-1.5 min-[420px]:grid-cols-2 lg:mt-[min(1.1rem,2svh)]">
              {expert.expertise.map((skill) => (
                <li key={skill} className="flex items-center gap-2.5 text-[1.15rem] font-semibold">
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3.5 shrink-0 fill-gold-500"><path d="M8 0c.7 4.700 3.300 7.300 8 8-4.700.7-7.300 3.300-8 8-.7-4.700-3.300-7.300-8-8 4.700-.7 7.300-3.300 8-8Z" /></svg>
                  {skill}
                </li>
              ))}
            </ul>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 lg:mt-[min(1.1rem,2svh)] lg:grid-cols-3 lg:gap-x-5">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[0.98rem] text-mist-200">{label}</dt>
                  <dd className="text-[1rem] leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <a
            href={whatsappLink(`Namaste ${SITE.name}, I would like to talk to ${expert.name} about ${expert.service}.`)}
            target="_blank"
            rel="noreferrer"
            className="foil cta mt-6 inline-flex min-h-[3.25rem] items-center rounded-xl px-7 text-[1.15rem] font-bold lg:mt-[min(1.75rem,3svh)]"
          >
            Talk to {first}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Experts
