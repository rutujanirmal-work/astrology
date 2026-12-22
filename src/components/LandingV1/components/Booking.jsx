import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { EXPERTS } from '../constants/expertsContent'
import { SHELL } from '../constants/layout'
import { GROUP_PHOTO, PROBLEMS } from '../constants/problemsContent'

const TIMES = ['Morning', 'Afternoon', 'Evening']
const EMPTY = { name: '', phone: '', topic: '', expert: '', date: '', time: '', note: '' }
const NEEDED = { name: 'Please fill in', phone: '10 digits needed', topic: 'Please choose', date: 'Please choose', time: 'Please choose' }

// Today in India as yyyy-mm-dd, the earliest date the calendar allows
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
const longDate = (value) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value))

const shortDate = (value) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value))

const problemsIn = (form) => {
  const wrong = Object.keys(NEEDED).filter((key) => !form[key].trim())
  const digits = form.phone.replace(/\D/g, '')
  if (!wrong.includes('phone') && (digits.length < 10 || digits.length > 13)) wrong.push('phone')
  if (form.date && form.date < today()) wrong.push('date')
  return wrong
}

const messageFrom = (form) => [
  `Namaste ${SITE.name}, I want to book a call.`,
  '',
  `Name: ${form.name.trim()}`,
  `Phone: ${form.phone.trim()}`,
  `Topic: ${form.topic}`,
  `Expert: ${EXPERTS.find((e) => e.id === form.expert)?.name ?? 'Please suggest one'}`,
  `Date: ${longDate(form.date)}`,
  `Time: ${form.time}`,
  ...(form.note.trim() ? [`Message: ${form.note.trim()}`] : []),
].join('\n')

function Field({ id, label, error, className = '', children }) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-2 leading-tight">
        <label htmlFor={`book-${id}`} className="text-[1.05rem] font-medium text-gold-300">{label}</label>
        {/* Beside the label, so the form keeps its height */}
        {error && <p id={`book-${id}-error`} className="whitespace-nowrap text-[0.98rem] font-semibold text-ivory-50">{error}</p>}
      </div>
      {children}
    </div>
  )
}

// A plain booking form. Any date from today on can be chosen, and WhatsApp
// opens with every detail written. The team confirms the exact time there.
function Booking() {
  const [form, setForm] = useState(EMPTY)
  const [wrong, setWrong] = useState([])
  const [typing, setTyping] = useState(false)
  const expert = EXPERTS.find((e) => e.id === form.expert)

  const change = (event) => {
    const { name, value } = event.target
    setForm((old) => ({ ...old, [name]: value }))
    setWrong((old) => old.filter((key) => key !== name))
  }
  const send = (event) => {
    event.preventDefault()
    const found = problemsIn(form)
    setWrong(found)
    if (found.length) {
      const first = [...event.currentTarget.elements].find((el) => found.includes(el.name))
      first?.focus()
      return
    }
    window.open(whatsappLink(messageFrom(form)), '_blank', 'noopener')
  }

  // What every input and select shares
  const control = (name) => ({
    id: `book-${name}`,
    name,
    value: form[name],
    onChange: change,
    'aria-invalid': wrong.includes(name),
    'aria-describedby': wrong.includes(name) ? `book-${name}-error` : undefined,
    className: `field dark-list ${form[name] ? '' : 'is-empty'}`,
  })
  const error = (name) => wrong.includes(name) && NEEDED[name]

  return (
    <section id={SECTION_IDS.book} data-nav="night" className="booking relative overflow-hidden pt-[4.5rem] lg:h-svh lg:max-h-[940px] lg:min-h-[590px] lg:pt-0">
      <div className="relative h-[15.5rem] sm:h-[24rem] lg:absolute lg:inset-0 lg:h-auto">
        {expert ? (
          <img key={expert.id} src={expert.photo.large} srcSet={`${expert.photo.small} 960w, ${expert.photo.large} 1536w`} sizes="(min-width: 64rem) 75vw, 100vw" width="1536" height="1024" alt={`${expert.name}, ${expert.title}`} className="booking-photo absolute inset-y-0 right-0 size-full object-cover object-[60%_20%] lg:w-[66%] lg:object-[74%_8%]" />
        ) : (
          <img key="team" src={GROUP_PHOTO.large} srcSet={`${GROUP_PHOTO.small} 960w, ${GROUP_PHOTO.large} 1536w`} sizes="(min-width: 64rem) 65vw, 112vw" width="1536" height="1024" alt="Our four experts" className="booking-photo is-team absolute bottom-0 right-0 h-auto w-[112%] max-w-none sm:w-full lg:w-[min(64%,calc((min(100svh,940px)-4.5rem)*1.7))]" />
        )}
      </div>

      <div className={`${SHELL} relative pb-14 pt-5 lg:flex lg:h-full lg:items-center lg:pb-[min(1.5rem,2.4svh)] lg:pt-[calc(4.5rem+min(1.5rem,2.4svh))]`}>
        <form onSubmit={send} noValidate className="lg:w-[43%]">
          <h2 className="font-display text-[2.9rem] leading-none lg:text-[clamp(3rem,min(5vw,10svh),5.6rem)]">Book your call</h2>

          <div className="mt-7 grid gap-x-10 gap-y-6 min-[420px]:grid-cols-2 lg:mt-[min(2.6rem,4.2svh)] lg:gap-y-[min(1.9rem,2.7svh)]">
            <Field id="name" label="Your name" error={error('name')}>
              <input {...control('name')} type="text" autoComplete="name" maxLength={60} />
            </Field>
            <Field id="phone" label="Phone number" error={error('phone')}>
              <input {...control('phone')} type="tel" inputMode="tel" autoComplete="tel" maxLength={18} />
            </Field>
            <Field id="topic" label="Talk about" error={error('topic')}>
              <select data-lenis-prevent {...control('topic')}>
                <option value="" hidden>Choose a topic</option>
                {PROBLEMS.map((p) => <option key={p.topic}>{p.topic}</option>)}
                <option>Something else</option>
              </select>
            </Field>
            <Field id="expert" label="Expert">
              <select data-lenis-prevent {...control('expert')}>
                <option value="">Suggest one</option>
                {EXPERTS.map((e) => <option key={e.id} value={e.id}>{e.name}, {e.skill}</option>)}
              </select>
            </Field>
            <Field id="date" label="Date" error={error('date')}>
              <div className="relative">
                <input
                  {...control('date')}
                  type="date"
                  min={today()}
                  onClick={(e) => { try { e.currentTarget.showPicker() } catch { /* the browser's own icon still opens it */ } }}
                  onKeyDown={(e) => /^\d$/.test(e.key) && setTyping(true)}
                  onBlur={() => setTyping(false)}
                  className={`field ${typing ? '' : 'is-covered'}`}
                />
                {/* Words in place of dd-mm-yyyy, except while typing a date */}
                {!typing && <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-0 flex items-center text-[1.25rem] font-medium ${form.date ? '' : 'text-mist-200'}`}>{form.date ? shortDate(form.date) : 'Choose a date'}</span>}
              </div>
            </Field>
            <Field id="time" label="Time" error={error('time')}>
              <select data-lenis-prevent {...control('time')}>
                <option value="" hidden>Choose a time</option>
                {TIMES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field id="note" label="Your question (optional)" className="min-[420px]:col-span-2">
              <input {...control('note')} type="text" maxLength={300} />
            </Field>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:mt-[min(2.4rem,3.8svh)]">
            <button type="submit" className="foil cta min-h-[3.5rem] cursor-pointer whitespace-nowrap rounded-full px-10 text-[1.2rem] font-bold">Book on WhatsApp</button>
            <p className="text-balance text-[1.08rem] leading-snug">We reply there with the exact time.</p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Booking
