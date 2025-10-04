"use client"

import { useEffect } from "react"

export function SmoothScroll({ offset = 80 }: { offset?: number }) {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null
      if (!target) return

      // find the nearest anchor element
      const anchor = (target.closest && target.closest('a[href^="#"]')) as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('#')) return

      const id = href.slice(1)
      const el = id ? document.getElementById(id) : document.documentElement
      if (!el) return

      e.preventDefault()

      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })

      // update URL hash without jumping
      try {
        if (history && history.replaceState) {
          history.replaceState(null, '', href)
        } else {
          // fallback
          window.location.hash = href
        }
      } catch (err) {
        // ignore
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [offset])

  return null
}
