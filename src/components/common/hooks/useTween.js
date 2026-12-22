import { useEffect, useRef, useState } from 'react'

const ease = (t) => 1 - (1 - t) ** 3

/** Glides from the last value to the new one, then stops. With `wrap` (e.g.
    360) it takes the short way round. Jumps straight there if the visitor
    prefers less motion. */
export function useTween(value, ms = 700, { from = value, wrap } = {}) {
  const [shown, setShown] = useState(from)
  const current = useRef(from)

  useEffect(() => {
    const start = current.current
    let gap = value - start
    if (wrap) gap = ((((gap + wrap / 2) % wrap) + wrap) % wrap) - wrap / 2
    if (!gap) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let began
    const step = (now) => {
      began ??= now
      const t = still ? 1 : Math.min(1, (now - began) / ms)
      current.current = t === 1 ? value : start + gap * ease(t)
      setShown(current.current)
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [value, ms, wrap])

  return shown
}
