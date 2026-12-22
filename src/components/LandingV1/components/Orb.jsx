import { useEffect, useRef } from 'react'
import { MAX, paintBody } from '../../common/utils/bodyPainter'

// A lit globe. `size` is its width on screen in CSS pixels.
function Orb({ id, phase, size, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const pixels = Math.min(MAX, Math.round(size * Math.min(2, window.devicePixelRatio || 1)))
    if (canvas.width !== pixels) canvas.width = canvas.height = pixels
    paintBody(canvas, id, phase)
  }, [id, phase, size])

  return <canvas ref={ref} aria-hidden="true" width="1" height="1" style={{ width: size, height: size }} className={`block ${className}`} />
}

export default Orb
