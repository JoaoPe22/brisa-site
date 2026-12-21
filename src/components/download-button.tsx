"use client"

import { useState } from "react"
import { Check, Download } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Ao clicar, a seta vira um "ok" e o texto confirma o download por alguns segundos.
export function DownloadButton({
  href,
  children,
  variant,
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: "default" | "outline"
  className?: string
}) {
  const [clicks, setClicks] = useState(0)
  const [started, setStarted] = useState(false)

  function start() {
    setClicks((n) => n + 1)
    setStarted(true)
    setTimeout(() => setStarted(false), 3000)
  }

  const enter = clicks > 0 && "animate-in fade-in-0 slide-in-from-bottom-2 duration-300"
  return (
    <Button size="lg" variant={variant} className={className} asChild>
      <a href={href} download onClick={start} aria-live="polite">
        {started ? (
          <Check key={`i${clicks}`} data-icon="inline-start" className="animate-in zoom-in-50 spin-in-45 duration-300" />
        ) : (
          <Download key={`i${clicks}`} data-icon="inline-start" className={cn(enter, "group-hover/button:animate-nudge")} />
        )}
        <span key={`t${clicks}${started}`} className={cn(enter)}>
          {started ? "Download iniciado" : children}
        </span>
      </a>
    </Button>
  )
}
