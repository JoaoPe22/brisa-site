"use client"

import { useEffect, useRef } from "react"

// Pausa as animações CSS de dentro enquanto o bloco está fora da tela.
export function PlayWhenVisible({
  className,
  style,
  children,
}: {
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => el.toggleAttribute("data-paused", !entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={className} style={style} data-paused>
      {children}
    </div>
  )
}
