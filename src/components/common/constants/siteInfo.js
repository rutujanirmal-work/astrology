// Nakshatra House is a demo brand. Every contact detail is Auto Appy's
// official one, so the pitch leads back to us.
export const SITE = {
  name: 'Nakshatra House',
  city: 'Pune',
  whatsappHref: 'https://wa.me/919307361387',
  phone: '+91 93073 61387',
  phoneHref: 'tel:+919307361387',
  email: 'support@autoappy.com',
}

export const BUILT_BY = { name: 'Auto Appy', href: 'https://autoappy.com/' }

export const whatsappLink = (message) => `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`

export const SECTION_IDS = {
  services: 'talk',
  rashifal: 'rashifal',
  experts: 'experts',
  birth: 'birth-moon',
  call: 'how-it-works',
  book: 'book',
  faq: 'faq',
}
