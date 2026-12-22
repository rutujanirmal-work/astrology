import { useEffect, useState } from 'react'

// The sky right now, refreshed every five minutes. Null on the server and
// until the page has loaded, so the maths library never delays first paint.
export function useSky() {
  const [sky, setSky] = useState(null)

  useEffect(() => {
    let timer
    let cancelled = false
    const start = async () => {
      const { skyAt } = await import('../utils/jyotish')
      if (cancelled) return
      setSky(skyAt())
      timer = setInterval(() => setSky(skyAt()), 5 * 60000)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      cancelled = true
      clearInterval(timer)
      window.removeEventListener('load', start)
    }
  }, [])

  return sky
}
