import { site } from "@/lib/site"
import { Badge } from "@/components/ui/badge"
import { PlayWhenVisible } from "@/components/play-when-visible"
import { HeroMock } from "@/components/mock/hero-mock"
import { DownloadButtons } from "./download"

export function Hero() {
  return (
    <section id="topo" className="pb-12 pt-16 sm:pt-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        <Badge variant="secondary" className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 fill-mode-both">Versão {site.version}, grátis e de código aberto</Badge>
        <h1 className="mt-6 animate-exhale font-heading text-[clamp(3.5rem,11vw,8.5rem)] font-normal leading-[0.9] tracking-[-0.03em]">
          Leve como o nome.
        </h1>
        <p className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 fill-mode-both delay-150 mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          O Brisa é um navegador para Mac feito em Swift sobre o motor do Safari. Abas paradas dormem, anúncios ficam
          de fora e sobra memória para o resto do seu trabalho.
        </p>
        <DownloadButtons className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 fill-mode-both delay-300 mt-10 justify-center" />
        <p className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 fill-mode-both delay-500 mt-4 text-sm text-muted-foreground">macOS 14 ou mais novo, Intel e Apple Silicon.</p>
      </div>

      <div className="rise-on-scroll mx-auto mt-16 max-w-6xl origin-top px-5 sm:mt-20">
        <PlayWhenVisible className="animate-in fade-in-0 slide-in-from-bottom-12 duration-1000 delay-500 fill-mode-both fog-light overflow-hidden rounded-[2rem] px-4 pt-10 sm:px-16 sm:pt-16">
          <HeroMock />
        </PlayWhenVisible>
      </div>
    </section>
  )
}
