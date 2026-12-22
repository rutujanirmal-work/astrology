import { useTween } from '../../common/hooks/useTween'
import { GRAHAS } from '../../common/constants/rashis'
import { longDate, shortMonth } from '../../common/utils/formatDate'
import { YEAR_GRAHAS } from '../../common/utils/gochar'
import { TONE } from '../constants/rashifalContent'
import Orb from './Orb'

const DAY = 86400000
const NAME = Object.fromEntries(GRAHAS.map((g) => [g.id, g.name]))

// Point on a planet's half orbit: t = 0 is today (left), 1 is a year from now.
const spot = ({ cx, cy, rx, ry }, t) => {
  const a = Math.PI * (1 - t)
  return [cx + Math.cos(a) * rx, cy - Math.sin(a) * ry]
}
const arc = (orbit, a, b) => {
  const [x0, y0] = spot(orbit, a)
  const [x1, y1] = spot(orbit, b)
  return `M${x0} ${y0}A${orbit.rx} ${orbit.ry} 0 0 1 ${x1} ${y1}`
}

function Planet({ id, orbit, t, size, on, label, onPick }) {
  const [x, y] = spot(orbit, useTween(t, 1100))
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={`${NAME[id]}, now`}
      style={{ transform: `translate(${x - size / 2}px, ${y - size / 2}px)`, width: size, height: size }}
      className="absolute left-0 top-0"
    >
      <Orb id={id} size={size} />
      {label && t === 0 && (
        <span className={`absolute left-1/2 top-[88%] -translate-x-1/2 whitespace-nowrap text-[1.02rem] leading-none ${on ? 'font-bold text-white' : 'text-mist-200/85'}`}>{NAME[id]}</span>
      )}
    </button>
  )
}

// The year ahead as four orbits rising over the horizon, one per slow planet.
// Thick gold stretches are good times; thin ones ask for care.
function YearDome({ start, span, stretches, picked, onPick, toneOf, size, period }) {
  const { W, H } = size
  const wide = W >= 768
  const orb = wide ? 72 : 48
  const cy = H - (wide ? 40 : 26)
  const outer = { rx: Math.min(W / 2 - (wide ? 90 : 26), 620), ry: cy - (wide ? 60 : 26) } // wide: keeps the months below the heading
  const orbits = YEAR_GRAHAS.map((_, i) => ({ cx: W / 2, cy, rx: outer.rx * (1 - i * (wide ? 0.155 : 0.2)), ry: outer.ry * (1 - i * (wide ? 0.15 : 0.185)) }))
  const at = (date) => Math.min(1, Math.max(0, (date.getTime() - start.getTime()) / DAY / span))

  const ist = new Date(start.getTime() + 5.5 * 3600000)
  const months = Array.from({ length: 12 }, (_, i) => new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth() + 1 + i, 1)))

  return (
    <div className="dome absolute inset-0">
      <svg width={W} height={H} className="absolute inset-0 overflow-visible">
        <line x1={W / 2 - outer.rx - 40} x2={W / 2 + outer.rx + 40} y1={cy} y2={cy} stroke="#bfd6d4" strokeOpacity="0.25" />
        {months.map((m, i) => {
          const t = at(m)
          if ((!wide && i % 2) || t < 0.05) return null
          const [x, y] = spot({ cx: W / 2, cy, rx: outer.rx + (wide ? 30 : 15), ry: outer.ry + 17 }, t)
          return (
            <text key={i} x={x} y={y + 4} textAnchor="middle" fill="#bfd6d4" fillOpacity="0.85" fontSize={wide ? 15 : 13}>
              {shortMonth(m)}
            </text>
          )
        })}
        {YEAR_GRAHAS.map((id, row) =>
          stretches[id].map((s, i) => {
            const a = at(s.from)
            const b = at(s.to)
            const tone = toneOf(id, s)
            const on = picked.id === id && picked.i === i
            const line = arc(orbits[row], a + (i ? 0.009 : 0), b - (b < 1 ? 0.009 : 0))
            const pick = () => onPick({ id, i })
            return (
              <g
                key={`${id}-${i}`}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={`${NAME[id]}, ${longDate(s.from)} to ${longDate(s.to)}: ${TONE[tone]}`}
                onClick={pick}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick())}
                className="orbit"
              >
                <path d={line} fill="none" stroke="transparent" strokeWidth={wide ? 34 : 26} />
                <path
                  d={line}
                  fill="none"
                  className="orbit-line"
                  stroke={tone === 'good' ? '#e9b957' : '#8fc4c4'}
                  strokeWidth={tone === 'good' ? (wide ? 13 : 10) : 2.5}
                  strokeLinecap="round"
                  opacity={on ? 1 : tone === 'good' ? 0.8 : 0.6}
                  style={on ? { filter: `drop-shadow(0 0 9px ${tone === 'good' ? '#e9b957' : '#bfd6d4'})` } : undefined}
                />
              </g>
            )
          }),
        )}
      </svg>

      <div className="absolute inset-x-0 flex flex-col items-center text-center" style={{ bottom: H - cy + 8 }}>{period}</div>

      {YEAR_GRAHAS.map((id, row) => {
        const on = picked.id === id
        return <Planet key={id} id={id} orbit={orbits[row]} size={orb} on={on} label={wide} t={on ? at(stretches[id][picked.i].from) : 0} onPick={() => onPick({ id, i: 0 })} />
      })}
    </div>
  )
}

export default YearDome
