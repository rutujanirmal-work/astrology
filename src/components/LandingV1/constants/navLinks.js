import { SECTION_IDS } from '../../common/constants/siteInfo'

export const NAV_LINKS = [
  { label: 'Horoscope', href: `#${SECTION_IDS.rashifal}` },
  { label: 'Your Questions', href: `#${SECTION_IDS.services}` },
  { label: 'Experts', href: `#${SECTION_IDS.experts}` },
  { label: 'How It Works', href: `#${SECTION_IDS.call}` },
]

// The footer also lists the sections the navbar has no room for.
export const FOOTER_LINKS = [
  { label: 'Your Birth Moon', href: `#${SECTION_IDS.birth}` },
  ...NAV_LINKS,
  { label: 'Book a Call', href: `#${SECTION_IDS.book}` },
]
