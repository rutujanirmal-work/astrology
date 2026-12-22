// What stands on the evening side of the horizon, one drawing for each work.
// Dark shapes with lit windows and lamps, on a 420 x 200 ground.
const DARK = '#04161f'
const LAMP = '#ffd27a'

const Lamps = ({ points, r = 3 }) => points.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={r} fill={LAMP} />)

// A string of marigolds hanging between two points
const garland = (x1, x2, y, drop, n) => Array.from({ length: n }, (_, i) => {
  const t = i / (n - 1)
  return [x1 + (x2 - x1) * t, y + drop * 4 * t * (1 - t)]
})

function Wedding() {
  return (
    <>
      <ellipse cx="210" cy="180" rx="105" ry="80" fill="url(#lamp-glow)" />
      <path fill={DARK} d="M60 200V188H360V200ZM84 188V84H98V188ZM322 188V84H336V188ZM148 188V84H158V188ZM262 188V84H272V188ZM70 86V74H350V86ZM82 74C96 54 116 48 126 34C136 48 156 54 168 74ZM252 74C264 54 284 48 294 34C304 48 324 54 338 74ZM140 74C152 40 194 34 210 6C226 34 268 40 280 74ZM207 10V-6H213V10ZM124 38V26H128V38ZM292 38V26H296V38Z" />
      <Lamps points={[...garland(99, 147, 90, 14, 8), ...garland(159, 261, 90, 24, 15), ...garland(273, 321, 90, 14, 8)]} r={3.1} />
      <Lamps points={[[126, 24], [294, 24], [210, -8]]} r={4} />
      {/* Bride and groom beside the small holy fire */}
      <path fill={DARK} d="M168 188C168 164 176 158 184 156C176 150 178 136 188 136C198 136 200 150 193 156C202 160 204 172 204 188ZM218 188C218 172 220 160 230 156C222 148 224 138 226 134L238 128L246 138C248 148 246 152 240 156C250 160 254 172 254 188Z" />
      <path fill="#ffb347" d="M211 188C202 178 209 172 210 162C218 172 220 180 211 188Z" />
    </>
  )
}

function Home() {
  return (
    <>
      <path fill={DARK} d="M96 200V96H84L220 20L356 96H344V200ZM290 48V22H312V60ZM40 200V150C16 150 14 122 34 116C32 92 66 90 68 114C88 118 86 150 58 150V200Z" />
      <path fill={LAMP} d="M122 122H164V160H122ZM276 122H318V160H276ZM196 200V128C196 108 244 108 244 128V200Z" />
      <path fill={DARK} d="M141 122H145V160H141ZM122 139H164V143H122ZM295 122H299V160H295ZM276 139H318V143H276ZM218 112H222V200H218Z" />
      <Lamps points={garland(188, 252, 104, 10, 11)} r={3.4} />
      <path fill={DARK} d="M366 200V180H362V172H392V180H388V200ZM377 172C360 160 366 148 377 140C388 148 394 160 377 172Z" />
      <Lamps points={[[104, 196], [120, 196], [136, 196], [152, 196], [168, 196], [272, 196], [288, 196], [304, 196], [320, 196], [336, 196]]} r={2.6} />
    </>
  )
}

function Vehicle() {
  return (
    <>
      <path fill="url(#headlight)" d="M62 146L-190 112V200H62Z" />
      <path fill={DARK} d="M52 182C46 168 48 148 58 142C82 132 108 128 132 126C156 96 176 82 206 80H262C296 80 318 100 336 126C360 128 374 134 378 146C382 160 380 176 374 182H340A32 32 0 0 0 276 182H156A32 32 0 0 0 92 182Z" />
      <path fill="#2d7f8a" d="M154 126C170 104 184 94 206 93H222V126ZM234 93H260C284 93 300 106 314 126H234Z" />
      <circle cx="124" cy="182" r="25" fill={DARK} /><circle cx="308" cy="182" r="25" fill={DARK} />
      <circle cx="124" cy="182" r="11" fill="#7f9aa0" /><circle cx="308" cy="182" r="11" fill="#7f9aa0" />
      <path fill="#fff0c4" d="M54 146C62 140 74 140 80 142C78 152 66 156 53 156Z" />
      <path fill="#e2474f" d="M364 138C374 142 378 150 378 158H366Z" />
      {/* Marigolds across the bonnet, as after a vehicle puja */}
      <Lamps points={garland(72, 142, 134, 16, 13)} r={3.8} />
    </>
  )
}

const windows = (x, y, cols, rows, dark) => Array.from({ length: cols * rows }, (_, i) => (dark.includes(i) ? '' : `M${x + (i % cols) * 24} ${y + Math.floor(i / cols) * 26}h13v15h-13z`)).join('')

function Property() {
  return (
    <>
      <path fill={DARK} d="M50 200V92H156V200ZM168 200V10H284V200ZM206 10V-8H246V10ZM296 200V62H380V200Z" />
      <path fill={LAMP} d={windows(64, 106, 4, 3, [1, 6, 8]) + windows(182, 26, 4, 6, [2, 5, 7, 12, 15, 18]) + windows(308, 78, 3, 4, [0, 4, 8])} />
      <path fill={LAMP} d="M214 200V180H238V200Z" />
      <path fill={DARK} d="M16 200V168C4 166 4 146 18 144C30 146 32 166 22 168V200ZM394 200V172C382 170 384 150 398 148C410 150 410 170 400 172V200Z" />
    </>
  )
}

const SCENES = { wedding: Wedding, home: Home, vehicle: Vehicle, property: Property }

function MuhuratScene({ work, className }) {
  const Scene = SCENES[work]
  return (
    <svg aria-hidden="true" key={work} viewBox="0 0 420 200" preserveAspectRatio="xMidYMax meet" className={`reading overflow-visible ${className}`}>
      <defs>
        <radialGradient id="dusk-glow">
          <stop offset="0" stopColor="#ff9a4a" stopOpacity="0.75" /><stop offset="0.45" stopColor="#d8505a" stopOpacity="0.42" /><stop offset="1" stopColor="#64143a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#ffc163" stopOpacity="0.95" /><stop offset="1" stopColor="#ff9d3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="headlight" x1="1" x2="0">
          <stop offset="0" stopColor="#fff0c4" stopOpacity="0.75" /><stop offset="1" stopColor="#fff0c4" stopOpacity="0" />
        </linearGradient>
        <clipPath id="above-ground"><path d="M-300-200H720V200H-300Z" /></clipPath>
      </defs>
      <ellipse cx="215" cy="200" rx="330" ry="215" fill="url(#dusk-glow)" clipPath="url(#above-ground)" />
      <Scene />
    </svg>
  )
}

export default MuhuratScene
