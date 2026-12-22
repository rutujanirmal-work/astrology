import { changeBirth, daysIn, MONTHS, two } from '../../common/utils/birthDetails'

const THIS_YEAR = new Date().getFullYear()
const range = (from, to) => Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => from + (to > from ? i : -i))
const same = (list) => list.map((n) => [n, n])

// One part of the birth date or time. The real list sits invisibly on top.
function Pick({ label, value, onChange, options }) {
  return (
    <span className="relative inline-flex min-h-11 items-center gap-2 border-b-[1.5px] border-ivory-50/45 text-[1.25rem] font-semibold transition-colors hover:border-ivory-50 focus-within:border-gold-300">
      {options.find((o) => o[0] === value)?.[1]}
      <svg aria-hidden="true" viewBox="0 0 12 8" className="w-3 fill-none stroke-gold-300 stroke-2"><path d="m1 1.500 5 5 5-5" /></svg>
      <select data-lenis-prevent aria-label={label} value={value} onChange={(e) => onChange(Number(e.target.value))} className="dark-list absolute inset-0 w-full cursor-pointer text-[1.1rem] opacity-0">
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </span>
  )
}

// Birth date and time. `whose` names the person for screen readers.
function BirthFields({ whose = 'Birth', birth, onChange, className = '' }) {
  const field = (key, name, options) => (
    <Pick label={`${whose} ${name}`} value={birth[key]} onChange={(value) => onChange(changeBirth(birth, key, value))} options={options} />
  )
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[1.15rem] ${className}`}>
      <span className="inline-flex gap-4">
        {field('day', 'day', same(range(1, daysIn(birth))))}
        {field('month', 'month', MONTHS.map((m, i) => [i + 1, m]))}
        {field('year', 'year', same(range(THIS_YEAR, 1950)))}
      </span>
      <span className="inline-flex items-center gap-4">
        at
        {field('hour', 'hour', same([12, ...range(1, 11)]))}
        {field('minute', 'minute', range(0, 59).map((n) => [n, two(n)]))}
        {field('pm', 'am or pm', [[0, 'am'], [1, 'pm']])}
      </span>
    </div>
  )
}

export default BirthFields
