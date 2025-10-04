"use client"

import React from 'react'

export function Reveal({
  children,
  className = '',
  rootMargin = '0px 0px -10% 0px',
  threshold = 0.15,
}: React.PropsWithChildren<{ className?: string; rootMargin?: string; threshold?: number }>) {
  const ref = React.useRef<HTMLElement | null>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            obs.unobserve(el)
          }
        })
      },
      { root: null, rootMargin, threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [rootMargin, threshold])

  return (
    <div
      ref={ref as any}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-98'
      } ${className}`}
    >
      {children}
    </div>
  )
}
