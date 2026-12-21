import { Laptop, Monitor } from "lucide-react"
import { cn, reveal } from "@/lib/utils"
import { site } from "@/lib/site"
import { DownloadButton } from "@/components/download-button"
import { ExternalLink } from "@/components/external-link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function DownloadButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <DownloadButton href={site.downloads.mac.href} className="h-12 px-5 text-base">
        Baixar para Mac
      </DownloadButton>
      <DownloadButton href={site.downloads.windows.href} variant="outline" className="h-12 px-5 text-base">
        Baixar para Windows
      </DownloadButton>
    </div>
  )
}

const platforms = [
  {
    icon: Laptop,
    title: "macOS",
    requirement: "macOS 14 ou mais novo, Intel e Apple Silicon",
    how: "Abra o arquivo e arraste o Brisa para Aplicativos. As próximas versões chegam sozinhas, com um clique para instalar.",
    label: "Baixar para Mac",
    ...site.downloads.mac,
  },
  {
    icon: Monitor,
    title: "Windows",
    requirement: "Instalador para Windows",
    how: "Abra o instalador e siga os passos. O Brisa aparece no menu Iniciar.",
    label: "Baixar para Windows",
    ...site.downloads.windows,
  },
]

export function DownloadSection() {
  return (
    <section id="baixar" className="dark scroll-mt-16 bg-background py-24 text-foreground sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <h2 {...reveal()} className="text-center font-heading text-5xl leading-none tracking-tight sm:text-7xl">Baixe o Brisa</h2>
        <p {...reveal(100)} className="mx-auto mt-6 max-w-xl text-center text-lg text-muted-foreground">
          Gratuito, sem conta e sem cadastro. O arquivo vem direto da página de versões no GitHub.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {platforms.map(({ icon: Icon, ...p }, i) => (
            <Card key={p.title} {...reveal(150 + i * 150)} className="rounded-[2rem] [--card-spacing:--spacing(8)]">
              <CardHeader>
                <Icon className="mb-3 size-7" />
                <CardTitle className="font-heading text-4xl font-normal">{p.title}</CardTitle>
                <CardDescription>{p.requirement}</CardDescription>
              </CardHeader>
              <CardContent className="text-base text-muted-foreground">{p.how}</CardContent>
              <CardFooter className="mt-auto flex-wrap gap-3 bg-transparent">
                <DownloadButton href={p.href} className="h-11 px-5">
                  {p.label}
                </DownloadButton>
                <span className="text-sm text-muted-foreground">
                  {p.file}, versão {site.version}
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div {...reveal(300)} className="mt-8 flex justify-center">
          <ExternalLink href={site.releases} variant="link">
            Ver todas as versões e as novidades de cada uma
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}
