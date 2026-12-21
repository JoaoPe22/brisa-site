import { Feather, Gauge, Globe } from "lucide-react"
import { cn, reveal } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlayWhenVisible } from "@/components/play-when-visible"
import { TabsPill } from "@/components/tabs-pill"
import * as M from "@/components/mock/demo-mocks"

type Feature = {
  title: string
  text: string
  Mock: () => React.ReactNode
  // Para trocar o desenho por um vídeo real: grave um .mp4 curto, sem áudio,
  // ponha em public/videos/ e preencha aqui (ex.: "/videos/abas.mp4").
  // Só os vídeos da aba escolhida são carregados.
  video?: string
}

const categories: { id: string; label: string; features: [Feature, Feature] }[] = [
  {
    id: "abas",
    label: "Abas que dormem",
    features: [
      {
        title: "Aba parada dorme sozinha",
        text: "Depois de 10 minutos sem uso, a aba em segundo plano dorme e devolve a memória ao Mac. Em Ajustes, você escolhe de 5 minutos a 1 hora, ou desliga.",
        Mock: M.SleepSettingsMock,
      },
      {
        title: "O que importa fica acordado",
        text: "Não dormem a aba aberta, a que toca som, a que usa câmera ou microfone e a que tem texto digitado. Se o Mac ficar sem memória, as outras dormem na hora.",
        Mock: M.SleepMock,
      },
    ],
  },
  {
    id: "anuncios",
    label: "Sem anúncios",
    features: [
      {
        title: "Anúncios nem chegam a baixar",
        text: "EasyList e EasyPrivacy, as mesmas listas do uBlock, rodando dentro do motor do Safari. Elas se atualizam sozinhas toda semana.",
        Mock: M.BlockMock,
      },
      {
        title: "Um site quebrou? Libere só ele",
        text: "Clique no escudo ao lado do endereço e o bloqueador para só naquele site. Nos outros, continua ligado.",
        Mock: M.ShieldMock,
      },
    ],
  },
  {
    id: "janela-rapida",
    label: "Janela rápida",
    features: [
      {
        title: "Abriu, leu, fechou",
        text: "Com o Brisa como navegador padrão, links clicados em outros apps abrem numa janela pequena, fora das suas abas. Fechou, sumiu: nada fica acumulado.",
        Mock: M.QuickMock,
      },
      {
        title: "Gostou? Guarde como aba",
        text: "⌘O leva a página para as abas do perfil. ⌥⌘N abre uma janela rápida vazia.",
        Mock: M.KeepTabMock,
      },
    ],
  },
  {
    id: "dividir",
    label: "Dividir tela",
    features: [
      {
        title: "Duas abas lado a lado",
        text: "⌃⇧= coloca ao lado a última aba usada. A página com a borda colorida recebe o teclado, e o espaço entre as duas ajusta a proporção.",
        Mock: M.SplitMock,
      },
      {
        title: "Arraste uma aba sobre a outra",
        text: "As duas viram um par, numa linha só da lista, com moldura na cor do perfil. Para desfazer, arraste uma das metades para fora.",
        Mock: M.PairMock,
      },
    ],
  },
  {
    id: "perfis",
    label: "Perfis",
    features: [
      {
        title: "Cada perfil no seu canto",
        text: "Pessoal, trabalho e estudos, cada um com cor e abas próprias. ⌃1 a ⌃9 levam direto a eles.",
        Mock: M.ProfilesMock,
      },
      {
        title: "Logins que não se misturam",
        text: "Ligue Logins próprios num perfil e ele ganha cookies, contas e histórico separados. Duas contas do mesmo site, uma em cada perfil.",
        Mock: M.LoginsMock,
      },
    ],
  },
  {
    id: "privacidade",
    label: "Privacidade",
    features: [
      {
        title: "Sem conta e sem telemetria",
        text: "Abas, histórico e logins ficam no seu Mac. Por conta própria, o Brisa só fala com três lugares, e você sabe quais.",
        Mock: M.PrivacyMock,
      },
      {
        title: "Nada baixa sem você deixar",
        text: "Um site só baixa arquivos depois que você permite. E tem janela anônima (⇧⌘N) e prazo para o histórico se apagar sozinho.",
        Mock: M.DownloadAskMock,
      },
    ],
  },
]

const inside = [
  {
    icon: Globe,
    title: "O motor que já está no seu Mac",
    text: "O Brisa usa o WebKit, o mesmo do Safari, que já vem no macOS. Nada de um segundo motor ocupando disco e memória.",
  },
  {
    icon: Feather,
    title: "Nativo, sem Electron",
    text: "Interface em SwiftUI e AppKit. Abre rápido, segue o visual do macOS e usa o Liquid Glass no macOS 26.",
  },
  {
    icon: Gauge,
    title: "Atento à memória do sistema",
    text: "Quando o macOS avisa que a memória está acabando, o Brisa libera as abas em segundo plano antes que o Mac trave.",
  },
]

function FeatureCard({ title, text, Mock, video, dark, order }: Feature & { dark?: boolean; order: number }) {
  // Cada card entra um pouco depois do anterior.
  const step = (n: number) => ({ animationDelay: `${order * 150 + n * 120}ms` })
  const enter = "animate-in fade-in-0 fill-mode-both duration-700 ease-out"
  return (
    <div>
      <PlayWhenVisible
        className={cn(
          enter,
          "zoom-in-95 relative h-[340px] overflow-hidden rounded-[2rem] sm:h-[400px]",
          dark ? "fog-dark" : "fog-light"
        )}
        style={step(0)}
      >
        {video ? (
          <video src={video} autoPlay muted loop playsInline aria-label={title} className="absolute inset-0 size-full object-cover" />
        ) : (
          <div className={cn(enter, "slide-in-from-right-16 absolute left-6 top-8 duration-1000 sm:left-10 sm:top-10")} style={step(1)}>
            <Mock />
          </div>
        )}
      </PlayWhenVisible>
      <h3 className={cn(enter, "slide-in-from-bottom-3 mt-8 font-heading text-4xl leading-[1.05] tracking-tight sm:text-5xl")} style={step(2)}>
        {title}
      </h3>
      <p className={cn(enter, "slide-in-from-bottom-3 mt-4 max-w-md text-base leading-relaxed text-muted-foreground")} style={step(3)}>
        {text}
      </p>
    </div>
  )
}

export function Features() {
  return (
    <section id="recursos" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <h2 {...reveal()} className="font-heading text-5xl leading-none tracking-tight sm:text-7xl">Tudo que você usa, sem o peso</h2>
        <p {...reveal(100)} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          O Brisa tem o que você espera de um navegador moderno. A diferença está em quanto ele pede do seu Mac.
        </p>
      </div>

      <Tabs {...reveal(200)} defaultValue={categories[0].id} className="mt-12 gap-14">
        <div className="sticky top-20 z-40 flex justify-center px-5">
          <TabsList className="relative max-w-full justify-start overflow-x-auto rounded-full bg-muted p-1 shadow-sm ring-1 ring-border group-data-horizontal/tabs:h-auto">
            <TabsPill />
            {categories.map((c) => (
              <TabsTrigger
                key={c.id}
                value={c.id}
                className="relative z-10 h-9 flex-none rounded-full px-4 text-sm transition-colors duration-300 data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none group-data-pill/tabs-list:data-active:bg-transparent"
              >
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {categories.map((c) => (
          <TabsContent key={c.id} value={c.id} className="mx-auto grid w-full max-w-6xl gap-14 px-5 md:grid-cols-2 md:gap-10">
            {c.features.map((f, i) => (
              <FeatureCard key={f.title} {...f} dark={i === 1} order={i} />
            ))}
          </TabsContent>
        ))}
      </Tabs>

      <div className="mx-auto mt-28 grid max-w-6xl gap-x-12 gap-y-10 border-t px-5 pt-12 sm:grid-cols-3">
        {inside.map(({ icon: Icon, title, text }, i) => (
          <div key={title} {...reveal(i * 120)}>
            <Icon className="size-6 text-(--brand-top)" />
            <h3 className="mt-4 text-lg font-medium">{title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
