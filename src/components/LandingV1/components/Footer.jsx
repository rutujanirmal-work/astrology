import { lazy, Suspense } from 'react'
import { BUILT_BY, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { useSize } from '../../common/hooks/useSize'
import { SHELL } from '../constants/layout'
import { FOOTER_LINKS } from '../constants/navLinks'

const TonightMoon = lazy(() => import('./TonightMoon'))

const LINK = 'inline-flex min-h-11 items-center decoration-gold-500 decoration-2 underline-offset-[6px] hover:text-gold-300 hover:underline'

// One last invitation to talk, beside the Moon as it looks tonight, then the
// links and contact details.
function Footer({ sky }) {
  const [stage, size] = useSize()

  return (
    <footer data-nav="night" className="ground relative overflow-hidden text-ivory-50">
      <div className={`${SHELL} pb-5 pt-14 lg:pt-[min(4rem,7svh)]`}>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <h2 className="text-balance font-display text-[2.9rem] leading-[1.04] lg:text-[clamp(3.2rem,min(5.6vw,11svh),6.4rem)]">Tell us what is on your mind</h2>
            <a
              href={whatsappLink(`Namaste ${SITE.name}, I want to talk about `)}
              target="_blank"
              rel="noreferrer"
              className="foil cta mt-7 inline-flex min-h-[3.5rem] items-center whitespace-nowrap rounded-full px-9 text-[1.2rem] font-bold"
            >
              Talk on WhatsApp
            </a>
          </div>
          <div ref={stage} className="flex h-[17.5rem] items-center justify-center lg:h-[min(21rem,48svh)]">
            {sky && size && (
              <Suspense fallback={null}>
                <TonightMoon sky={sky} size={Math.round(Math.min(size.H - 66, size.W))} />
              </Suspense>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-x-10 gap-y-4 text-[1.1rem] font-medium lg:mt-[min(2.5rem,4svh)] xl:flex-row xl:justify-between">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-7 min-[420px]:flex min-[420px]:flex-wrap">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} className={LINK}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <address className="flex flex-wrap gap-x-7 not-italic text-gold-300 xl:flex-nowrap xl:whitespace-nowrap">
            <a href={SITE.phoneHref} className={LINK}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className={LINK}>{SITE.email}</a>
          </address>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-8 text-[1rem] text-mist-200 lg:mt-0">
          <p className="inline-flex min-h-11 flex-wrap items-center gap-x-1.5">
            Demo website. Website by
            <a href={BUILT_BY.href} target="_blank" rel="noreferrer" className="font-semibold text-ivory-50 underline decoration-gold-500 underline-offset-4 hover:text-gold-300">{BUILT_BY.name}</a>
          </p>
          <a href="/credits.txt" target="_blank" rel="noreferrer" className={LINK}>Icon credits</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
