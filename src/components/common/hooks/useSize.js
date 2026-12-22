import { useEffect, useRef, useState } from 'react'

/** [ref, { W, H }]: an element's size in CSS pixels, null until measured. */
export function useSize() {
  const ref = useRef(null)
  const [size, setSize] = useState(null)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ W: Math.round(e.contentRect.width), H: Math.round(e.contentRect.height) }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, size]
}
