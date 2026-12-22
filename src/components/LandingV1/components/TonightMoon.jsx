import { moonPhase } from '../../common/utils/jyotish'
import { moonWords } from '../constants/birthContent'
import Orb from './Orb'

// The Moon as it looks right now, with the tithi it stands in.
function TonightMoon({ sky, size }) {
  const phase = moonPhase(sky.date)
  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="relative grid place-items-center" style={{ width: size, height: size }}>
        <div aria-hidden="true" className="moon-halo absolute rounded-full" style={{ width: size * 1.5, height: size * 1.5 }} />
        <Orb id="chandra" phase={phase} size={size} className="relative" />
      </div>
      <figcaption className="relative text-center text-[1.05rem] leading-snug">
        <strong className="font-semibold text-gold-300">Tonight’s Moon: {moonWords(phase)}</strong>
        <span className="block">{sky.tithi.name}</span>
      </figcaption>
    </figure>
  )
}

export default TonightMoon
