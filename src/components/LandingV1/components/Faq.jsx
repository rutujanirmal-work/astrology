import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { FAQS } from '../constants/faqContent'
import { SHELL } from '../constants/layout'

// Six tall panels in a row. The chosen one widens, turns to gold and shows
// its answer. On phones the panels are stacked and open downwards.
function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id={SECTION_IDS.faq} data-nav="night" className="faq relative overflow-hidden lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <div className={`${SHELL} flex h-full flex-col pb-14 pt-[6.5rem] lg:pb-[min(3rem,5svh)] lg:pt-[calc(4.5rem+min(2.75rem,4.4svh))]`}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="font-display text-[2.7rem] leading-[1.05] lg:text-[clamp(2.6rem,min(4.2vw,8.4svh),4.8rem)]">Before you book</h2>
          <a
            href={whatsappLink(`Namaste ${SITE.name}, I have a question before I book: `)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-[1.12rem] font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px] hover:text-gold-300"
          >
            Ask something else
          </a>
        </div>

        <ul className="mt-5 flex flex-col gap-2.5 lg:mt-[min(2rem,3.2svh)] lg:min-h-0 lg:flex-1 lg:flex-row lg:gap-3">
          {FAQS.map(({ q, a }, i) => {
            const on = i === open
            return (
              <li key={q} className={`panel relative overflow-hidden rounded-[1.4rem] ${on ? 'is-open foil' : ''}`}>
                <h3 className="lg:h-full">
                  <button
                    type="button"
                    id={`faq-q${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a${i}`}
                    onClick={() => setOpen(i)}
                    className={`panel-q flex w-full items-center justify-between gap-4 px-5 text-left leading-snug lg:h-full lg:flex-col-reverse lg:items-start lg:px-[1.1vw] lg:py-[min(1.5rem,2.8svh)] ${on ? 'pt-5 font-display text-[1.75rem] font-normal !leading-[1.12] cursor-default lg:opacity-0' : 'min-h-[3.75rem] cursor-pointer py-3 text-[1.18rem] font-semibold lg:text-[clamp(1.05rem,min(1.32vw,2.9svh),1.45rem)]'}`}
                  >
                    {q}
                    {!on && <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 shrink-0 fill-none stroke-gold-300 stroke-2 lg:w-7"><path d="M12 4v16M4 12h16" /></svg>}
                  </button>
                </h3>
                <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} hidden={!on} className="panel-a px-5 pb-6 pt-3 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:flex-col lg:justify-between lg:gap-4 lg:px-[2vw] lg:py-[min(2.5rem,4.6svh)]">
                  <p aria-hidden="true" className="hidden text-balance font-display text-[clamp(2.3rem,min(3.9vw,8.4svh),4.8rem)] leading-[1.03] lg:block">{q}</p>
                  <p className="text-pretty text-[1.15rem] font-medium leading-normal lg:text-[clamp(1.2rem,min(1.65vw,3.5svh),1.85rem)] lg:leading-[1.4]">{a}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Faq
