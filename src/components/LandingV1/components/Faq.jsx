import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { CONSULT_PHOTOS, FAQS } from '../constants/faqContent'
import { SHELL } from '../constants/layout'

// Four consulting photos cut around the logo, beside the questions. Each
// question has a small Moon: a thin crescent when closed, full when open.
function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id={SECTION_IDS.faq} data-nav="night" className="faq relative overflow-hidden lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <div className={`${SHELL} grid h-full gap-9 pb-14 pt-[6.5rem] lg:grid-cols-[46fr_54fr] lg:grid-rows-[min(100%,max(45vw,36rem))] lg:content-center lg:gap-[4.5%] lg:pb-[min(3rem,4.4svh)] lg:pt-[calc(4.5rem+min(3rem,4.4svh))]`}>
        <div className="relative grid aspect-[6/5] grid-cols-2 grid-rows-2 gap-2 lg:aspect-auto lg:min-h-0 lg:gap-2.5">
          {CONSULT_PHOTOS.map(({ id, alt, src }) => (
            <div key={id} className="consult relative min-h-0 overflow-hidden">
              <img src={src} alt={alt} width="720" height="720" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-[50%_30%]" />
            </div>
          ))}
          <img src="/favicon.svg" alt="" width="96" height="96" className="consult-seal absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="flex min-h-0 min-w-0 flex-col">
          <h2 className="font-display text-[2.4rem] leading-[1.06] lg:text-[clamp(2.3rem,3.3vw,3.5rem)]">Before you book</h2>

          <ul className="mt-3 lg:mt-[min(1.4rem,1.6svh)]">
            {FAQS.map(({ q, a }, i) => {
              const on = i === open
              return (
                <li key={q} className={`ask ${on ? 'is-open' : ''}`}>
                  <h3>
                    <button type="button" id={`faq-q${i}`} aria-expanded={on} aria-controls={`faq-a${i}`} onClick={() => setOpen(on ? -1 : i)} className="flex min-h-[3.6rem] w-full cursor-pointer items-center gap-4 py-2 text-left font-display text-[1.3rem] leading-[1.2] lg:min-h-[clamp(2.8rem,6.9svh,4.2rem)] lg:py-0 lg:text-[clamp(1.2rem,min(1.62vw,3.6svh),1.8rem)]">
                      <span aria-hidden="true" className="ask-moon" />
                      {q}
                    </button>
                  </h3>
                  <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} inert={!on} className="ask-a">
                    <p className="text-pretty pl-[2.75rem] text-[1.12rem] leading-normal lg:text-[clamp(1.08rem,min(1.3vw,2.9svh),1.4rem)]"><span className="block pb-4 lg:pb-[min(1.2rem,2svh)]">{a}</span></p>
                  </div>
                </li>
              )
            })}
          </ul>

          <a
            href={whatsappLink(`Namaste ${SITE.name}, I have a question before I book: `)}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-11 items-center self-start text-[1.15rem] font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px] hover:text-gold-300 lg:mt-auto"
          >
            Ask something else on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default Faq
