import { useRef, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { EXPERTS } from '../constants/expertsContent'
import { SHELL } from '../constants/layout'
import { PROBLEMS } from '../constants/problemsContent'

const TIMES = ['Morning', 'Afternoon', 'Evening']
const EMPTY = { name: '', phone: '', topic: '', expert: '', date: '', time: '' }
const NEEDED = { name: 'Please fill in', phone: '10 digits needed', topic: 'Please choose', date: 'Please choose', time: 'Please choose' }

// Today in India as yyyy-mm-dd, the earliest date the calendar allows
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
const longDate = (value) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value))

const datePart = (value, part) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...part }).format(new Date(value))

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
].join('\n')

function Field({ id, label, error, children }) {
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 leading-tight">
        <label htmlFor={`book-${id}`} className="text-[1.05rem] font-semibold text-night-700">{label}</label>
        {error && <p id={`book-${id}-error`} className="whitespace-nowrap text-[1rem] font-semibold text-ruby-700">{error}</p>}
      </div>
      {children}
    </div>
  )
}

// The booking form as an appointment pass: details on the wide part, the
// chosen day in large type on the gold stub. Any date from today on can be
// chosen, and WhatsApp opens with every detail written. The team confirms the
// exact time there.
function Booking() {
  const [form, setForm] = useState(EMPTY)
  const [wrong, setWrong] = useState([])
  const [typing, setTyping] = useState(false)
  const dateInput = useRef(null)
  const expert = EXPERTS.find((e) => e.id === form.expert)

  const change = (event) => {
    const { name, value } = event.target
    setForm((old) => ({ ...old, [name]: value }))
    setWrong((old) => old.filter((key) => key !== name))
  }
  const openCalendar = () => {
    dateInput.current.focus({ preventScroll: true })
    try { dateInput.current.showPicker() } catch { /* the browser's own icon still opens it */ }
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
    <section id={SECTION_IDS.book} data-nav="night" className="booking relative overflow-hidden pb-14 pt-[6.5rem] lg:h-svh lg:max-h-[940px] lg:min-h-[590px] lg:pb-[min(2rem,3svh)] lg:pt-[calc(4.5rem+min(2rem,3svh))]">
      <div className={`${SHELL} lg:flex lg:h-full lg:flex-col lg:justify-center`}>
        <h2 className="font-display text-[2.4rem] leading-[1.06] lg:text-[clamp(2.3rem,3.3vw,3.5rem)]">Book your call</h2>
        <p className="mt-3 text-pretty text-[1.2rem] leading-snug lg:mt-[min(0.8rem,1.3svh)] lg:text-[clamp(1.15rem,1.45vw,1.5rem)]">Tell us what is on your mind and pick a day. We reply on WhatsApp with the exact time.</p>

        <form onSubmit={send} noValidate className="pass mt-6 text-night-950 lg:mt-[min(1.8rem,3svh)] lg:grid">
          <div className="grid content-center gap-x-[4.5%] gap-y-7 bg-ivory-50 px-5 pb-9 pt-8 sm:grid-cols-2 sm:px-8 lg:gap-y-[min(3.2rem,4.4svh)] lg:px-[6.5%] lg:py-[min(3rem,5svh)]">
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
                  ref={dateInput}
                  type="date"
                  min={today()}
                  onClick={openCalendar}
                  onKeyDown={(e) => /^\d$/.test(e.key) && setTyping(true)}
                  onBlur={() => setTyping(false)}
                  className={`field ${typing ? '' : 'is-covered'}`}
                />
                {/* Words in place of dd-mm-yyyy, except while typing a date */}
                {!typing && <span aria-hidden="true" className={`field-words ${form.date ? '' : 'is-empty'}`}>{form.date ? datePart(form.date, { day: 'numeric', month: 'long', year: 'numeric' }) : 'Choose a date'}</span>}
              </div>
            </Field>
            <fieldset className="min-w-0">
              <div className="flex items-baseline justify-between gap-2 leading-tight">
                <legend className="float-left text-[1.05rem] font-semibold text-night-700">Time</legend>
                {error('time') && <p id="book-time-error" className="text-[1rem] font-semibold text-ruby-700">{error('time')}</p>}
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {TIMES.map((t) => (
                  <label key={t} className="time-choice">
                    <input type="radio" name="time" value={t} checked={form.time === t} onChange={change} aria-describedby={wrong.includes('time') ? 'book-time-error' : undefined} className="sr-only" />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="foil pass-stub flex flex-col justify-between gap-5 px-6 py-8 text-center lg:px-[9%] lg:py-[min(3rem,5svh)]">
            <button type="button" onClick={openCalendar} aria-label="Choose a date" className="flex grow cursor-pointer flex-col items-center justify-center">
              {form.date ? (
                <>
                  <span className="text-[1.3rem] font-semibold">{datePart(form.date, { weekday: 'long' })}</span>
                  <span className="font-display text-[7rem] leading-[0.95] lg:text-[clamp(6rem,min(10vw,19svh),11rem)]">{datePart(form.date, { day: 'numeric' })}</span>
                  <span className="text-[1.45rem] font-semibold leading-tight">{datePart(form.date, { month: 'long', year: 'numeric' })}</span>
                </>
              ) : (
                <>
                  <span className="text-balance font-display text-[2.6rem] leading-[1.05] lg:text-[clamp(2.4rem,min(3.7vw,7.4svh),4.2rem)]">Pick a day that suits you</span>
                  <span className="mt-3 text-[1.15rem] font-medium leading-snug">Any day from today</span>
                </>
              )}
              {(form.time || expert) && <span className="mt-2 text-[1.15rem] font-medium leading-snug">{[form.time, expert?.name].filter(Boolean).join(', ')}</span>}
            </button>
            <button type="submit" className="min-h-[3.5rem] cursor-pointer rounded-full bg-night-950 px-5 text-[1.2rem] font-bold text-ivory-50 transition-colors hover:bg-night-700">Book on WhatsApp</button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Booking
