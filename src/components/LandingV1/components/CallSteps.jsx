import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { AFTER, BEFORE, CALL_EXPERT, DURING } from '../constants/callContent'
import { EXPERTS } from '../constants/expertsContent'
import { SHELL } from '../constants/layout'

const TITLE = 'text-[1.4rem] font-bold leading-tight text-gold-300 lg:text-[clamp(1.25rem,min(1.75vw,3.6svh),1.9rem)]'

function Step({ step, children }) {
  return (
    <li className="lg:self-center">
      <h3 className={TITLE}>{step.title}</h3>
      <div className="mt-4 flex flex-col gap-2.5 lg:mt-[min(1.1rem,2svh)] lg:gap-[min(1.1rem,1.6svh)]">
        {step.chat.map((line) => (
          <p key={line.text} className={`bubble max-w-[19rem] px-4 py-2.5 text-[1.08rem] leading-snug lg:max-w-[94%] lg:py-[min(0.95rem,1.7svh)] lg:text-[clamp(1.05rem,min(1.45vw,2.9svh),1.5rem)] ${line.me ? 'is-me self-end' : 'self-start'}`}>
            <span className="sr-only">{line.me ? 'You: ' : `${SITE.name}: `}</span>
            {line.text}
          </p>
        ))}
      </div>
      {children}
    </li>
  )
}

// What happens after the visitor writes: message, call, notes, read left to
// right, with the call itself as the large photo in the middle.
function CallSteps() {
  const expert = EXPERTS.find((e) => e.id === CALL_EXPERT)

  return (
    <section id={SECTION_IDS.call} data-nav="night" className="call relative lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
      <div className={`${SHELL} flex h-full flex-col pb-14 pt-[6.5rem] lg:pb-[min(2.75rem,5svh)] lg:pt-[calc(4.5rem+min(2.25rem,4svh))]`}>
        <h2 className="text-balance font-display text-[2.4rem] leading-[1.06] lg:text-center lg:text-[clamp(2.3rem,3.5vw,3.7rem)]">What happens after you message us?</h2>
        <ol className="mt-7 grid gap-10 lg:mt-[min(2rem,3.4svh)] lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_1.75fr_1fr] lg:gap-[2.6vw]">
          <Step step={BEFORE} />
          <li className="relative -mx-4 min-h-0 overflow-hidden sm:mx-0 lg:rounded-2xl">
            <img
              src={expert.photo.large}
              srcSet={`${expert.photo.small} 960w, ${expert.photo.large} 1536w`}
              sizes="(min-width: 64rem) 52vw, 130vw"
              width="1536"
              height="1024"
              alt={`${expert.name}, ${expert.title}, writing notes during a call`}
              className="h-[27rem] w-full object-cover object-[62%_30%] lg:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night-950 via-night-950/85 to-transparent px-4 pb-4 pt-20 sm:px-6 lg:pb-5">
              <h3 className={TITLE}>{DURING.title}</h3>
              <p className="mt-1 max-w-[36rem] text-pretty text-[1.12rem] leading-snug">{DURING.text}</p>
            </div>
          </li>
          <Step step={AFTER}>
            <a
              href={whatsappLink(`Namaste ${SITE.name}, I want to book a call. `)}
              target="_blank"
              rel="noreferrer"
              className="foil cta mt-7 inline-flex min-h-[3.25rem] items-center rounded-xl px-7 text-[1.15rem] font-bold lg:mt-[min(1.75rem,3svh)]"
            >
              Send a message
            </a>
          </Step>
        </ol>
      </div>
    </section>
  )
}

export default CallSteps
