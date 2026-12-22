import { useEffect, useState } from 'react'
import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { NAV_LINKS } from '../constants/navLinks'

// Bar colours for sections that set data-nav; the top of the hero has none.
const GROUND = { night: 'bg-night-900', ruby: 'bg-ruby-900' }

function V1Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [ground, setGround] = useState(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      // Take the colour of whatever section is behind the bar
      const behind = [...document.querySelectorAll('[data-nav]')].find((el) => {
        const box = el.getBoundingClientRect()
        return box.top < 48 && box.bottom > 48
      })
      setGround(behind?.dataset.nav ?? null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 text-ivory-50 ${GROUND[ground] ?? (scrolled ? 'bg-night-900' : '')}`}>
      <nav aria-label="Main" className={`${SHELL} flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6`}>
        <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap font-display text-[1.25rem] sm:text-[1.45rem]">
          <img src="/favicon.svg" alt="" width="34" height="34" />
          {SITE.name}
        </a>
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[1.05rem] font-medium decoration-gold-500 decoration-2 underline-offset-8 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink(`Namaste ${SITE.name}, I would like to know more.`)}
          target="_blank"
          rel="noreferrer"
          className="foil inline-flex min-h-11 items-center rounded-xl px-4 text-[1rem] font-semibold transition-[filter] hover:brightness-110 sm:px-5"
        >
          WhatsApp
        </a>
      </nav>
    </header>
  )
}

export default V1Navbar
