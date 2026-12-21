"use client"

import { useEffect, useRef } from "react"

// Fundo da aba ativa que desliza até a aba clicada. Fica dentro do TabsList.
// Antes de o JavaScript carregar, a própria aba ativa pinta o fundo (ver data-pill em features.tsx).
export function TabsPill() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const pill = ref.current
    const list = pill?.parentElement
    if (!pill || !list) return

    let first = true
    const move = () => {
      const active = list.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
      if (!active) return
      pill.style.width = `${active.offsetWidth}px`
      pill.style.transform = `translateX(${active.offsetLeft}px)`
      // No celular a lista rola de lado: traz a aba escolhida para a vista.
      if (!first) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" })
      first = false
    }

    move()
    list.setAttribute("data-pill", "")
    const mutations = new MutationObserver(move)
    mutations.observe(list, { subtree: true, attributeFilter: ["data-state"] })
    const resize = new ResizeObserver(() => {
      first = true
      move()
    })
    resize.observe(list)
    return () => {
      mutations.disconnect()
      resize.disconnect()
    }
  }, [])

  return (
    <span
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-y-1 left-0 rounded-full bg-primary shadow-md shadow-primary/25 transition-[transform,width] duration-500 ease-[cubic-bezier(0.3,1.25,0.5,1)]"
    />
  )
}
