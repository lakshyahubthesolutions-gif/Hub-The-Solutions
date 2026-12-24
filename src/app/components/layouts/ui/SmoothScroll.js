'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

// Smooth scrolling for the whole site. It draws nothing.
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      // in-page links such as href="#work" are scrolled smoothly too
      anchors: true,
    })

    let frame = 0

    function raf(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }

    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return null
}
