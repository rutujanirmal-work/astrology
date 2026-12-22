import { useEffect, useState } from 'react'

const KEY = 'nakshatra-rashi'

// The visitor's rashi (0-11), remembered on their own device.
export function useRashi() {
  const [rashi, setRashi] = useState(0)

  useEffect(() => {
    try {
      const saved = Number.parseInt(localStorage.getItem(KEY), 10)
      if (saved >= 0 && saved < 12) setRashi(saved)
    } catch {
      // storage blocked: keep the default
    }
  }, [])

  const choose = (index) => {
    setRashi(index)
    try {
      localStorage.setItem(KEY, String(index))
    } catch {
      // storage blocked: the choice just isn't remembered
    }
  }
  return [rashi, choose]
}
