// Every date and time on the site is shown in Indian time.
const format = (options) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...options })

const clockFormat = format({ hour: 'numeric', minute: '2-digit', hour12: true })
const longFormat = format({ day: 'numeric', month: 'long', year: 'numeric' })
const dayFormat = format({ day: 'numeric' })
const monthFormat = format({ month: 'long' })
const yearFormat = format({ year: 'numeric' })
const dayMonthFormat = format({ day: 'numeric', month: 'long' })
const monthYearFormat = format({ month: 'long', year: 'numeric' })

export const clock = (d) => clockFormat.format(d)
export const longDate = (d) => longFormat.format(d)
export const dayNumber = (d) => dayFormat.format(d)
export const monthName = (d) => monthFormat.format(d)
export const year = (d) => yearFormat.format(d)
export const dayMonth = (d) => dayMonthFormat.format(d)
export const monthYear = (d) => monthYearFormat.format(d)

const weekdayFormat = format({ weekday: 'long' })
const shortMonthFormat = format({ month: 'short' })
export const weekday = (d) => weekdayFormat.format(d)
export const shortMonth = (d) => shortMonthFormat.format(d).slice(0, 3)
