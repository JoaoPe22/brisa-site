import { site } from "@/lib/site"
import { ExternalLink } from "@/components/external-link"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { DownloadSection } from "@/components/sections/download"
import { Developer } from "@/components/sections/developer"
import { Faq } from "@/components/sections/faq"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <DownloadSection />
        <Developer />
        <Faq />
      </main>
      <footer className="mx-auto max-w-6xl px-5 pb-10">
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-2 pt-6 text-sm text-muted-foreground">
          <span>Brisa é de código aberto, feito em Swift por {site.author.name}.</span>
          <ExternalLink href={site.repo} variant="link" className="px-0 text-muted-foreground">
            Código no GitHub
          </ExternalLink>
        </div>
      </footer>
      <ScrollReveal />
    </>
  )
}
