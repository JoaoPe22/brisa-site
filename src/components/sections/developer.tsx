import { CodeXml, UserRound } from "lucide-react"
import { reveal } from "@/lib/utils"
import { site } from "@/lib/site"
import { ExternalLink } from "@/components/external-link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

const stack = ["Swift", "SwiftUI", "AppKit", "WebKit", "Combine", "Sparkle"]

export function Developer() {
  const { author } = site
  return (
    <section id="codigo" className="scroll-mt-16 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div {...reveal()}>
          <h2 className="font-heading text-5xl leading-none tracking-tight sm:text-7xl">Quem faz e como é feito</h2>
          <div className="mt-10 flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback>{author.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xl font-medium">{author.name}</p>
              <p className="text-muted-foreground">@{author.handle}</p>
            </div>
          </div>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{author.bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalLink href={site.repo} size="lg" className="h-11 px-5">
              <CodeXml data-icon="inline-start" /> Ler o código
            </ExternalLink>
            <ExternalLink href={author.github} size="lg" variant="outline" className="h-11 px-5">
              <UserRound data-icon="inline-start" /> Meu perfil no GitHub
            </ExternalLink>
          </div>
        </div>

        <Card {...reveal(200)} className="self-end [--card-spacing:--spacing(6)]">
          <CardHeader>
            <CardTitle className="font-heading text-3xl font-normal">Compile você mesmo</CardTitle>
            <CardDescription>O código é aberto. Dá para ler, sugerir mudanças e rodar a sua versão.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 text-base">
            <ol className="flex list-decimal flex-col gap-4 pl-5 marker:text-muted-foreground">
              <li>
                Baixe o código
                <code className="mt-2 block overflow-x-auto rounded-md bg-muted px-3 py-2 text-sm">
                  git clone {site.repo}
                </code>
              </li>
              <li>Abra o Brisa.xcodeproj no Xcode 26 ou mais novo.</li>
              <li>
                Rode com{" "}
                <KbdGroup className="align-middle">
                  <Kbd>⌘</Kbd>
                  <Kbd>R</Kbd>
                </KbdGroup>
              </li>
            </ol>
            <div className="flex flex-wrap gap-2 border-t pt-5">
              {stack.map((s) => (
                <Badge key={s} variant="outline">
                  {s}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
