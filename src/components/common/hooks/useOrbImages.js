import { useEffect, useState } from 'react'

/** Lit planet globes as image URLs, for use inside an SVG. Null until drawn
    (the painter loads after the page, so it never slows the first view). */
export function useOrbImages(ids, size) {
  const [images, setImages] = useState(null)
  const list = ids.join()

  useEffect(() => {
    let live = true
    const draw = async () => {
      const { paintBody } = await import('../utils/bodyPainter')
      const out = {}
      for (const id of list.split(',')) {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = size
        await paintBody(canvas, id, 150)
        out[id] = canvas.toDataURL()
      }
      if (live) setImages(out)
    }
    if (document.readyState === 'complete') draw()
    else window.addEventListener('load', draw, { once: true })
    return () => {
      live = false
      window.removeEventListener('load', draw)
    }
  }, [list, size])

  return images
}
