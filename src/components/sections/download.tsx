import { Laptop, Monitor } from "lucide-react"
import { cn, reveal } from "@/lib/utils"
import { getDownload } from "@/lib/downloads"
import { site } from "@/lib/site"
import { DownloadButton } from "@/components/download-button"
import { ExternalLink } from "@/components/external-link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export async function DownloadButtons({ className }: { className?: string }) {
  const [mac, windows] = await Promise.all([getDownload("mac"), getDownload("windows")])
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <DownloadButton href={mac.href} className="h-12 px-5 text-base">
        Baixar para Mac
      </DownloadButton>
      <DownloadButton href={windows.href} variant="outline" className="h-12 px-5 text-base">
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
    platform: "mac",
  },
  {
    icon: Monitor,
    title: "Windows",
    requirement: "Windows 10 ou 11, de 64 bits",
    how: "Abra o instalador e siga os passos. Se o Windows disser que não o reconhece, clique em Mais informações e em Executar assim mesmo. O Brisa aparece no menu Iniciar.",
    label: "Baixar para Windows",
    platform: "windows",
  },
] as const

export async function DownloadSection() {
  const items = await Promise.all(platforms.map(async (p) => ({ ...p, ...(await getDownload(p.platform)) })))
  return (
    <section id="baixar" className="dark scroll-mt-16 bg-background py-24 text-foreground sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <h2 {...reveal()} className="text-center font-heading text-5xl leading-none tracking-tight sm:text-7xl">Baixe o Brisa</h2>
        <p {...reveal(100)} className="mx-auto mt-6 max-w-xl text-center text-lg text-muted-foreground">
          Gratuito, sem conta e sem cadastro. O arquivo vem direto da página de versões no GitHub.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map(({ icon: Icon, ...p }, i) => (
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
                  {p.file}, versão {p.version}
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
