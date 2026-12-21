import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

// Desenho do Brisa feito em CSS: pesa quase nada e fica nítido em qualquer tela.

export function BrowserWindow({
  sidebar,
  children,
  className,
  sidebarClassName,
}: {
  sidebar: ReactNode
  children: ReactNode
  className?: string
  sidebarClassName?: string
}) {
  return (
    <Card
      aria-hidden
      className={cn(
        "flex-row gap-0 rounded-2xl bg-sidebar py-0 shadow-[0_40px_80px_-40px_rgb(13_61_56/0.35)]",
        className
      )}
    >
      <div className={cn("flex w-36 shrink-0 flex-col gap-2 p-3 sm:w-48", sidebarClassName)}>
        <div className="mb-1 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        {sidebar}
      </div>
      <div className="min-w-0 flex-1 py-2 pr-2">
        <div className="h-full overflow-hidden rounded-lg bg-card ring-1 ring-border">{children}</div>
      </div>
    </Card>
  )
}

export function AddressBar({ children }: { children: ReactNode }) {
  return <div className="truncate rounded-md bg-foreground/5 px-2 py-1 text-[11px] text-muted-foreground">{children}</div>
}

export function MockTab({
  title,
  color = "bg-tone-1",
  active,
  className,
  style,
  end,
}: {
  title: string
  color?: string
  active?: boolean
  className?: string
  style?: CSSProperties
  end?: ReactNode
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] leading-none",
        active && "bg-card shadow-sm ring-1 ring-border",
        className
      )}
      style={style}
    >
      <span className={cn("size-3 shrink-0 rounded-[4px]", color)} />
      <span className="truncate">{title}</span>
      {end && <span className="ml-auto flex shrink-0 items-center">{end}</span>}
    </div>
  )
}

export function PageLines({ count = 4, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className={cn("h-2 animate-none", i === count - 1 ? "w-2/3" : "w-full")} />
      ))}
    </div>
  )
}
