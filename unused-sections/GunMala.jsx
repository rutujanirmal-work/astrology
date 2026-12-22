import { useSize } from '../../common/hooks/useSize'
import { GUNAS } from '../constants/matchContent'

const BEADS = GUNAS.flatMap((g) => Array.from({ length: g.max }, (_, i) => ({ id: g.id, i })))

// One bead, gold as far as the points reach: full, half or empty.
function Bead({ x, y, r, fill }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#062531" stroke="#e0ae4e" strokeOpacity="0.55" />
      {fill === 1 && <circle r={r} fill="url(#bead-gold)" />}
      {fill === 0.5 && <path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}Z`} fill="url(#bead-gold)" />}
    </g>
  )
}

const Gold = () => (
  <defs>
    <radialGradient id="bead-gold" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff3cf" /><stop offset="0.45" stopColor="#f0c265" /><stop offset="1" stopColor="#a86c1c" /></radialGradient>
  </defs>
)

const fillOf = (points, i) => Math.min(1, Math.max(0, points - i))

function Label({ guna, points, stacked }) {
  return (
    <>
      <span className="font-semibold">{guna.name}</span>{' '}
      <span className={`text-gold-300 ${stacked ? 'block' : ''}`}>{points}<span className="sr-only"> out of </span><span aria-hidden="true">/</span>{guna.max}</span>
    </>
  )
}

// A mala of 36 beads in eight groups. It hangs in a curve where there is room;
// on phones each group gets its own row.
function GunMala({ points, className = '' }) {
  const [ref, size] = useSize()
  const W = size?.W
  const hanging = W >= 780
  const tight = W < 1000 // points go under the name, in place of the Indian name

  let body = null
  if (hanging) {
    const d = Math.min(27, W / 46)
    const widths = GUNAS.map((g) => Math.max(g.max * d, 66))
    const gap = Math.min(34, (W - widths.reduce((a, b) => a + b)) / 7)
    const used = widths.reduce((a, b) => a + b) + gap * 7
    const sag = 34
    const top = d / 2 + 4
    const drop = (x) => top + sag * (1 - ((x - W / 2) / (W / 2)) ** 2)
    const starts = widths.map((_, i) => (W - used) / 2 + widths.slice(0, i).reduce((a, b) => a + b, 0) + gap * i)
    const line = Array.from({ length: 41 }, (_, i) => `${(W * i) / 40} ${drop((W * i) / 40)}`).join('L')
    body = (
      <div className="relative" style={{ height: top + sag + d / 2 + 54 }}>
        <svg aria-hidden="true" width={W} height={top + sag + d} className="absolute inset-0 overflow-visible">
          <Gold />
          <path d={`M${line}`} fill="none" stroke="#e0ae4e" strokeOpacity="0.7" strokeWidth="1.5" />
          {BEADS.map(({ id, i }) => {
            const g = GUNAS.findIndex((x) => x.id === id)
            const x = starts[g] + widths[g] / 2 + (i - (GUNAS[g].max - 1) / 2) * d
            return <Bead key={id + i} x={x} y={drop(x)} r={d / 2 - 1.5} fill={fillOf(points[id], i)} />
          })}
        </svg>
        <ul>
          {GUNAS.map((g, i) => (
            <li key={g.id} className="absolute -translate-x-1/2 whitespace-nowrap text-center text-[1.05rem] leading-tight" style={{ left: starts[i] + widths[i] / 2, top: drop(starts[i] + widths[i] / 2) + d / 2 + 7 }}>
              <Label guna={g} points={points[g.id]} stacked={tight} />
              {!tight && <span className="block text-[0.9rem] text-mist-200">{g.local}</span>}
            </li>
          ))}
        </ul>
      </div>
    )
  } else if (W) {
    const d = Math.min(24, (W - 150) / 8)
    body = (
      <ul className="grid gap-y-2.5">
        {GUNAS.map((g, i) => (
          <li key={g.id} className="flex items-center justify-between text-[1.05rem]">
            <span><Label guna={g} points={points[g.id]} /></span>
            <svg aria-hidden="true" width={g.max * d} height={d}>
              {i === 0 && <Gold />}
              {Array.from({ length: g.max }, (_, n) => <Bead key={n} x={(n + 0.5) * d} y={d / 2} r={d / 2 - 1.5} fill={fillOf(points[g.id], n)} />)}
            </svg>
          </li>
        ))}
      </ul>
    )
  }
  return <div ref={ref} className={className}>{body}</div>
}

export default GunMala
