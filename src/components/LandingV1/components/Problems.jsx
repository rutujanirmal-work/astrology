import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { EXPERTS } from '../constants/expertsContent'
import { SHELL } from '../constants/layout'
import { FACE_X, GROUP_PHOTO, PROBLEMS } from '../constants/problemsContent'

// The visitor picks a worry; the expert who will talk about it lights up in
// the team photo, and the button starts that conversation on WhatsApp.
function Problems() {
  const [picked, setPicked] = useState(0)
  const problem = PROBLEMS[picked]
  const expert = EXPERTS.find((e) => e.id === problem.expert)

  const photo = {
    src: GROUP_PHOTO.large,
    srcSet: `${GROUP_PHOTO.small} 960w, ${GROUP_PHOTO.large} 1536w`,
    sizes: '(min-width: 64rem) 50vw, 190vw',
    width: 1536,
    height: 1024,
  }

  return (
    <section id={SECTION_IDS.services} data-nav="night" className="problems relative lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <div className={`${SHELL} grid h-full gap-x-[5vw] pb-14 pt-[6.5rem] lg:grid-cols-[0.8fr_1.2fr] lg:pb-[min(2.75rem,5svh)] lg:pt-[calc(4.5rem+min(2.25rem,4svh))]`}>
        <div className="flex flex-col lg:justify-between">
          <h2 className="text-balance font-display text-[2.4rem] leading-[1.06] lg:text-[clamp(2.3rem,3.3vw,3.5rem)]">What do you want to talk about?</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-5 lg:mt-2 lg:grid-cols-1">
            {PROBLEMS.map((p, i) => (
              <li key={p.topic} className="lg:border-b lg:border-gold-500/30 lg:last:border-0">
                <button
                  type="button"
                  aria-pressed={i === picked}
                  onClick={() => setPicked(i)}
                  className={`flex min-h-12 w-full cursor-pointer items-center justify-between text-left text-[1.2rem] font-semibold transition-colors lg:h-[min(4rem,8.4svh)] lg:text-[clamp(1.35rem,1.75vw,1.75rem)] ${i === picked ? 'text-gold-300 underline decoration-gold-500 decoration-2 underline-offset-[7px] lg:no-underline' : 'hover:text-gold-300'}`}
                >
                  {p.topic}
                  <svg aria-hidden="true" viewBox="0 0 24 24" className={`hidden size-6 fill-none stroke-current stroke-2 transition-[opacity,transform] duration-300 lg:block ${i === picked ? '' : '-translate-x-3 opacity-0'}`}><path d="M3 12h17M13 5l7 7-7 7" /></svg>
                </button>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(`Namaste ${SITE.name}, I want to talk about something else: `)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex min-h-11 items-center self-start text-[1.05rem] font-medium underline decoration-gold-500 underline-offset-[6px] hover:text-gold-300 lg:mt-0"
          >
            It is about something else
          </a>
        </div>

        <div className="mt-6 flex min-h-0 flex-col lg:mt-0">
          <figure className="team relative h-56 overflow-hidden lg:h-auto lg:min-h-0 lg:flex-1" style={{ '--x': FACE_X[expert.id] }}>
            <img {...photo} alt="Our four experts" className="team-photo is-dim" />
            <img {...photo} alt="" className="team-photo is-lit" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night-950 to-transparent px-4 pb-2.5 pt-10 text-[1.1rem]">
              <strong className="font-semibold text-gold-300">{expert.name}</strong>, {expert.title}
            </figcaption>
          </figure>

          <div key={problem.topic} aria-live="polite" className="reading mt-3 min-h-[14rem] lg:mt-[min(1rem,1.8svh)] lg:min-h-0">
            <p className="text-balance font-display text-[1.9rem] leading-[1.12] lg:text-[clamp(1.55rem,2.4vw,2.7rem)]">“{problem.question}”</p>
            <p className="mt-2 text-[1.1rem] leading-snug text-gold-100">
              {problem.more.map((q) => <span key={q} className="mr-5 block lg:inline-block">“{q}”</span>)}
            </p>
            <p className="mt-3 max-w-[44rem] text-pretty text-[1.1rem] leading-snug lg:mt-[min(0.9rem,1.6svh)]"><strong className="font-semibold text-gold-300">On the call:</strong> {problem.call}</p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-[min(1.1rem,2svh)]">
            <a
              href={whatsappLink(`Namaste ${SITE.name}, I want to talk to ${expert.name} about ${problem.ask}. When can we talk?`)}
              target="_blank"
              rel="noreferrer"
              className="foil cta inline-flex min-h-[3.25rem] items-center rounded-xl px-7 text-[1.15rem] font-bold"
            >
              {problem.button}
            </a>
            <p className="text-[1.02rem] leading-snug"><span className="block text-gold-300">Keep ready</span>{problem.ready}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Problems
