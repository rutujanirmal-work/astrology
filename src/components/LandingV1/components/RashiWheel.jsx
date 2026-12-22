import { useState } from 'react'
import { RASHI_CHITRA } from '../../common/constants/rashiChitra'
import { GRAHAS, RASHIS } from '../../common/constants/rashis'
import { useOrbImages } from '../../common/hooks/useOrbImages'

// Zodiac wheel, seen from Earth: zodiac runs anticlockwise, and the chosen
// sign turns to the top. Origin (0,0) is the wheel's centre.
const OUTER = 310
const INNER = 212
const LANES = [190, 152, 114]
const DISC = 20
const IDS = GRAHAS.map((g) => g.id)
// The painter leaves room around planets for rings and glow
const orbSize = (id) => (DISC * 2) / (id === 'chandra' ? 0.985 : 0.64)

const HALF = (15 * Math.PI) / 180
const sx = Math.sin(HALF)
const cy = Math.cos(HALF)
const SECTOR = `M${-OUTER * sx} ${-OUTER * cy}A${OUTER} ${OUTER} 0 0 1 ${OUTER * sx} ${-OUTER * cy}L${INNER * sx} ${-INNER * cy}A${INNER} ${INNER} 0 0 0 ${-INNER * sx} ${-INNER * cy}Z`

const turn = (deg) => ({ transform: `rotate(${deg}deg)` })

// Planets close together step inwards so their discs never overlap.
function lanesFor(grahas) {
  const taken = LANES.map(() => [])
  const lanes = {}
  for (const { id } of [...GRAHAS].sort((a, b) => grahas[a.id] - grahas[b.id])) {
    const lon = grahas[id]
    let lane = LANES.findIndex((r, i) => {
      const gap = ((DISC * 2 + 4) / r) * (180 / Math.PI)
      return taken[i].every((other) => Math.abs(((lon - other + 540) % 360) - 180) >= gap)
    })
    if (lane < 0) lane = LANES.length - 1
    taken[lane].push(lon)
    lanes[id] = LANES[lane]
  }
  return lanes
}

function RashiWheel({ rashi, onChoose, grahas }) {
  // Keep turning the short way round instead of unwinding.
  const [spin, setSpin] = useState(15)
  const step = ((rashi * 30 + 15 - spin + 540) % 360 + 360) % 360 - 180
  if (step !== 0) setSpin(spin + step)
  const lanes = grahas && lanesFor(grahas)
  const chosen = RASHIS[rashi]
  const orbs = useOrbImages(IDS, 96)

  return (
    <svg viewBox="-326 -326 652 652" className="wheel block size-full" role="group" aria-label="Zodiac wheel: choose your Moon sign">
      <defs>
        <linearGradient id="wheel-foil" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0" stopColor="#f9e6b0" />
          <stop offset="0.4" stopColor="#dda643" />
          <stop offset="0.65" stopColor="#f7dc97" />
          <stop offset="1" stopColor="#cf9434" />
        </linearGradient>
        <radialGradient id="wheel-deep">
          <stop offset="0" stopColor="#1a7f89" />
          <stop offset="0.62" stopColor="#0a3f4b" />
          <stop offset="1" stopColor="#04202a" />
        </radialGradient>
      </defs>
      <circle r="322" fill="rgb(3 21 29 / 0.55)" stroke="url(#wheel-foil)" strokeWidth="3" />
      <circle r={INNER} fill="url(#wheel-deep)" />
      {LANES.map((r) => (
        <circle key={r} r={r} fill="none" stroke="#f4d58d" strokeOpacity="0.32" strokeWidth="1.5" />
      ))}

      <g className="wheel-turn" style={turn(spin)}>
        {/* 27 nakshatra marks on the rim */}
        {Array.from({ length: 27 }, (_, i) => (
          <path key={i} d="M0-321v9" stroke="#f4d58d" strokeWidth="2" transform={`rotate(${(-i * 360) / 27})`} />
        ))}

        {RASHIS.map((r, i) => {
          const at = i * 30 + 15
          const on = i === rashi
          return (
            <g key={r.name} transform={`rotate(${-at})`}>
              <g
                className={`sector ${on ? 'is-on' : ''}`}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={r.name}
                onClick={() => onChoose(i)}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter' && e.key !== ' ') return
                  e.preventDefault()
                  onChoose(i)
                }}
              >
                <path className="sector-fill" d={SECTOR} />
                <g transform="translate(0 -260)">
                  <g className="wheel-turn" style={turn(at - spin)}>
                    <path d={RASHI_CHITRA[r.local]} transform="translate(-25 -43) scale(0.0977)" fill="currentColor" fillRule="evenodd" />
                    <text y="27" textAnchor="middle" className="text-[19px] font-semibold tracking-[-0.02em]" fill="currentColor">{r.name}</text>
                  </g>
                </g>
              </g>
            </g>
          )
        })}

        {/* Planets: parked at 0° Aries until today's positions arrive, then they
            glide to where they really are. */}
        {GRAHAS.map((g) => {
          const lon = grahas ? grahas[g.id] : 0
          return (
            <g key={g.id} className="wheel-turn pointer-events-none" style={{ ...turn(-lon), opacity: grahas && orbs ? 1 : 0 }}>
              <g transform={`translate(0 ${-(lanes ? lanes[g.id] : LANES[0])})`}>
                <g className="wheel-turn" style={turn(lon - spin)}>
                  {orbs && <image href={orbs[g.id]} x={-orbSize(g.id) / 2} y={-orbSize(g.id) / 2} width={orbSize(g.id)} height={orbSize(g.id)} />}
                </g>
              </g>
            </g>
          )
        })}
      </g>

      <circle r="88" fill="url(#wheel-foil)" stroke="#fdf6e6" strokeOpacity="0.6" strokeWidth="1.5" />
      <g key={rashi} className="wheel-centre pointer-events-none text-night-950">
        <path d={RASHI_CHITRA[chosen.local]} transform="translate(-37 -74) scale(0.1445)" fill="currentColor" fillRule="evenodd" />
        <text y="33" textAnchor="middle" className="font-display text-[29px]" fill="currentColor">{chosen.name}</text>
        <text y="56" textAnchor="middle" className="text-[18px] font-medium" fill="currentColor">{chosen.local}</text>
      </g>
      <path d="M-13-325h26L0-303z" fill="#c81e3f" stroke="#fdf6e6" strokeWidth="1.5" />
    </svg>
  )
}

export default RashiWheel
