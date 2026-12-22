// A North Indian temple tower (shikhara) with its amalaka ring, kalash and
// flag, standing on y = 150.
const tower = (x, h) => {
  const a = h * 0.21
  const y = (up) => 150 - h * up
  return `M${x - a} 150V${y(0.2)}C${x - a} ${y(0.46)} ${x - a * 0.62} ${y(0.68)} ${x - a * 0.3} ${y(0.8)}H${x - a * 0.42}V${y(0.845)}H${x - a * 0.16}L${x - 1} ${y(0.93)}V${y(1.12)}L${x + a * 0.62} ${y(1.06)}L${x + 1} ${y(1)}V${y(0.93)}L${x + a * 0.16} ${y(0.845)}H${x + a * 0.42}V${y(0.8)}H${x + a * 0.3}C${x + a * 0.62} ${y(0.68)} ${x + a} ${y(0.46)} ${x + a} ${y(0.2)}V150Z`
}
const row = (towers) => towers.map((t) => tower(...t)).join('')
const FAR = row([[196, 60], [232, 84], [268, 58], [452, 44], [600, 66], [628, 48], [860, 74], [892, 52], [1108, 60], [1250, 92], [1288, 64], [1322, 48]])
const NEAR = row([[22, 78], [58, 60], [668, 58], [706, 98], [744, 64], [1356, 74], [1400, 122], [1440, 80]])

// Temples and ghat steps before sunrise, along the bottom of a section.
function Horizon({ className = 'h-28 lg:h-[9.5rem]' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" className={`pointer-events-none absolute inset-x-0 -bottom-px w-full ${className}`}>
      <path d={`${FAR}M0 128H420V120H640V130H900V122H1120V128H1440V150H0Z`} fill="#0b3b45" opacity="0.9" />
      <path d={`${NEAR}M0 134H230V140H520V136H820V141H1290V134H1440V151H0Z`} fill="#03151d" />
    </svg>
  )
}

export default Horizon
