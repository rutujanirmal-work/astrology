import { Suspense, useEffect, useRef, useState } from 'react'

// Holds the place of a section below the fold and renders it (and downloads
// its code) only when the visitor scrolls near it. `space` reserves roughly the
// section's height (Tailwind classes) so the page doesn't jump while it loads.
// `id` sits on the placeholder too, so navbar #links still find the spot.
// `margin` is how far ahead of the screen it starts (IntersectionObserver
// rootMargin).
function LazySection({ children, space, id, margin = '1200px 0px' }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (show) return
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setShow(true), {
      rootMargin: margin,
    })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [show, margin])

  const placeholder = <div ref={ref} id={id} aria-hidden="true" className={space} />
  if (!show) return placeholder
  return <Suspense fallback={<div id={id} aria-hidden="true" className={space} />}>{children}</Suspense>
}

export default LazySection
