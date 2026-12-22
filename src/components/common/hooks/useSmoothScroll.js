import { useEffect } from 'react'

// Buttery smooth wheel scrolling (Lenis). Loaded after the page has finished
// loading, so it never delays the first paint. Touch scrolling stays native,
// and visitors who ask for reduced motion keep the browser's own scrolling.
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lenis
    let cancelled = false
    const start = async () => {
      const [{ default: Lenis }] = await Promise.all([import('lenis'), import('lenis/dist/lenis.css')])
      if (cancelled) return
      lenis = new Lenis({ lerp: 0.09, anchors: true, autoRaf: true })
      // Shared so sections can scroll the page themselves (Lenis pulls a
      // plain window.scrollTo back to its own target).
      window.__lenis = lenis
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', start)
      lenis?.destroy()
      if (window.__lenis === lenis) window.__lenis = undefined
    }
  }, [])
}
