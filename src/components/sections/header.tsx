import Image from "next/image"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="lift-on-scroll sticky top-0 z-50 border-b border-border/60 bg-background/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5">
        <Button variant="ghost" className="-ml-2 gap-2 px-2 text-lg font-semibold" asChild>
          <a href="#topo">
            <Image
              src="/brisa-icon.png"
              alt=""
              width={28}
              height={28}
              priority
              className="transition-transform duration-500 group-hover/button:-rotate-12 group-hover/button:scale-110"
            />
            Brisa
          </a>
        </Button>
        <nav className="ml-auto flex items-center gap-1">
          <Button variant="ghost" className="hidden sm:inline-flex" asChild>
            <a href="#recursos">Como funciona</a>
          </Button>
          <Button variant="ghost" className="hidden sm:inline-flex" asChild>
            <a href="#codigo">Código e autor</a>
          </Button>
          <Button asChild>
            <a href="#baixar">
              <Download data-icon="inline-start" className="group-hover/button:animate-nudge" /> Baixar
            </a>
          </Button>
        </nav>
      </div>
    </header>
  )
}
