import { Moon, Music2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { AddressBar, BrowserWindow, MockTab, PageLines } from "./browser-window"

// A aba aberta e a que toca música ficam acordadas; as outras dormem, uma a uma.
const tabs = [
  { title: "Roteiro da viagem", color: "bg-tone-1", awake: true },
  { title: "Caixa de entrada", color: "bg-tone-3" },
  { title: "Planilha de gastos", color: "bg-tone-2" },
  { title: "Música para focar", color: "bg-tone-4", playing: true },
  { title: "Receita de pão", color: "bg-tone-3" },
  { title: "Previsão do tempo", color: "bg-tone-1" },
  { title: "Documentação", color: "bg-tone-2" },
  { title: "Pull request", color: "bg-tone-4" },
  { title: "Aula gravada", color: "bg-tone-3" },
]

export function HeroMock() {
  let sleeper = 0
  return (
    <div className="relative">
      <BrowserWindow
        className="h-[340px] rounded-b-none sm:h-[440px]"
        sidebar={
          <>
            <AddressBar>roteiro.viagem.com</AddressBar>
            <div className="mt-1 flex flex-col gap-0.5">
              {tabs.map(({ title, color, awake, playing }) => {
                if (awake) return <MockTab key={title} title={title} color={color} active />
                if (playing)
                  return (
                    <MockTab key={title} title={title} color={color} end={<Music2 className="size-3" />} />
                  )
                const style = { animationDelay: `${0.5 * sleeper++}s` }
                return (
                  <MockTab
                    key={title}
                    title={title}
                    color={color}
                    className="animate-doze"
                    style={style}
                    end={<Moon className="size-3 animate-wake text-warm" style={style} />}
                  />
                )
              })}
            </div>
          </>
        }
      >
        <div className="flex h-full flex-col gap-4 p-4 sm:p-6">
          <Skeleton className="h-4 w-1/2 animate-none bg-foreground/15" />
          <div className="aspect-[16/7] w-full rounded-lg bg-gradient-to-br from-tone-1 via-secondary to-tone-2" />
          <PageLines count={5} />
        </div>
      </BrowserWindow>

      <Card
        size="sm"
        aria-hidden
        className="absolute bottom-8 right-4 w-52 gap-2 px-3 shadow-lg sm:right-8 sm:w-60"
      >
        <span className="text-xs font-medium">Memória do Brisa</span>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full origin-left animate-memory rounded-full bg-primary" />
        </div>
        <span className="text-[11px] text-muted-foreground">Abas paradas vão dormir e devolvem a memória</span>
      </Card>
    </div>
  )
}
