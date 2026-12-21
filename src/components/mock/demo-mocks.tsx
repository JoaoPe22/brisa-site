import Image from "next/image"
import { Columns2, Moon, Shield, ShieldCheck, ShieldOff } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { AddressBar, BrowserWindow, MockTab, PageLines } from "./browser-window"

// Cada desenho fica dentro de um card de recurso e pode vazar pela borda, como uma janela de verdade.
const windowSize = "h-[420px] w-[560px]"
const panel = "w-[min(400px,85vw)] rounded-2xl shadow-[0_40px_80px_-40px_rgb(13_61_56/0.35)]"

const sideTabs = (
  <div className="flex flex-col gap-0.5">
    <MockTab title="Notícias do dia" color="bg-tone-1" active />
    <MockTab title="Caixa de entrada" color="bg-tone-3" />
    <MockTab title="Planilha" color="bg-tone-2" />
    <MockTab title="Receita de pão" color="bg-tone-4" />
  </div>
)

function Page() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <Skeleton className="h-4 w-1/2 animate-none bg-foreground/15" />
      <div className="aspect-[16/7] rounded-md bg-gradient-to-br from-tone-4 to-tone-1" />
      <PageLines count={4} />
    </div>
  )
}

/* Abas que dormem */

export function SleepSettingsMock() {
  const options = ["5 min", "10 min", "30 min", "1 hora", "Nunca"]
  return (
    <Card aria-hidden className={panel}>
      <CardHeader>
        <CardTitle>Ajustes</CardTitle>
        <CardDescription>Suspender abas inativas</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-5 gap-1 rounded-lg bg-muted p-1 text-xs">
          {options.map((o) => (
            <span
              key={o}
              className={o === "10 min" ? "rounded-md bg-card py-1.5 text-center shadow-sm" : "py-1.5 text-center text-muted-foreground"}
            >
              {o}
            </span>
          ))}
        </div>
        <Separator />
        <div className="flex items-center justify-between text-xs">
          Procurar atualizações automaticamente
          <Switch defaultChecked tabIndex={-1} />
        </div>
        <div className="flex items-center justify-between text-xs">
          Abrir links de outros apps na janela rápida
          <Switch defaultChecked tabIndex={-1} />
        </div>
      </CardContent>
    </Card>
  )
}

export function SleepMock() {
  const rows = [
    { title: "Caixa de entrada", color: "bg-tone-3" },
    { title: "Rascunho do e-mail", color: "bg-tone-2", keep: "Texto digitado" },
    { title: "Planilha de gastos", color: "bg-tone-1" },
    { title: "Rádio", color: "bg-tone-4", keep: "Tocando" },
    { title: "Reunião", color: "bg-tone-3", keep: "Câmera ligada" },
    { title: "Documentação", color: "bg-tone-2" },
  ]
  let sleeper = 0
  return (
    <Card aria-hidden className={`gap-1 px-3 ${panel}`}>
      <span className="px-2 pb-2 text-xs text-muted-foreground">Abas em segundo plano, 10 minutos sem uso</span>
      {rows.map((row) => {
        const style = { animationDelay: `${0.6 * sleeper}s` }
        if (!row.keep) sleeper++
        return (
          <MockTab
            key={row.title}
            title={row.title}
            color={row.color}
            className={row.keep ? "py-2 text-xs" : "animate-doze py-2 text-xs"}
            style={row.keep ? undefined : style}
            end={
              row.keep ? (
                <Badge variant="secondary">{row.keep}</Badge>
              ) : (
                <Badge className="animate-wake bg-warm-soft text-warm" style={style}>
                  <Moon /> Dormindo
                </Badge>
              )
            }
          />
        )
      })}
    </Card>
  )
}

/* Sem anúncios */

function Ad() {
  return (
    <div className="flex h-12 animate-ad items-center justify-center rounded-md bg-[repeating-linear-gradient(135deg,var(--muted)_0_8px,transparent_8px_16px)] text-[10px] text-muted-foreground ring-1 ring-border">
      Anúncio
    </div>
  )
}

export function BlockMock() {
  return (
    <BrowserWindow className={windowSize} sidebar={<><AddressBar>noticias.exemplo.com</AddressBar>{sideTabs}</>}>
      <div className="relative flex h-full flex-col gap-3 p-4">
        <Badge className="absolute right-3 top-3">
          <ShieldCheck /> Bloqueado pelo WebKit
        </Badge>
        <Skeleton className="h-4 w-2/3 animate-none bg-foreground/15" />
        <Ad />
        <PageLines count={3} />
        <Ad />
        <PageLines count={2} />
      </div>
    </BrowserWindow>
  )
}

export function ShieldMock() {
  return (
    <Card aria-hidden className={`gap-4 px-4 ${panel}`}>
      <div className="relative flex items-center gap-2">
        <div className="flex-1">
          <AddressBar>banco.exemplo.com</AddressBar>
        </div>
        <span className="relative flex size-7 items-center justify-center rounded-md bg-muted">
          <Shield className="size-4 animate-doze" />
          <ShieldOff className="absolute size-4 animate-wake text-warm" />
        </span>
        <span className="absolute -bottom-9 right-0 animate-wake rounded-md bg-foreground px-2 py-1 text-[11px] text-background shadow-lg">
          Anúncios permitidos em banco.exemplo.com
        </span>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        <Skeleton className="h-4 w-1/2 animate-none bg-foreground/15" />
        <PageLines count={4} />
      </div>
    </Card>
  )
}

/* Janela rápida */

export function QuickMock() {
  return (
    <Card aria-hidden className={`relative h-[340px] gap-3 px-4 ${panel}`}>
      <span className="text-xs text-muted-foreground">Mensagens</span>
      <div className="w-3/4 rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-xs">Olha essa receita que achei</div>
      <div className="w-3/5 rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-xs underline">receitas.exemplo.com/pao</div>
      <Card
        size="sm"
        className="absolute right-4 top-24 w-52 animate-quick gap-2 px-3 shadow-xl"
      >
        <AddressBar>receitas.exemplo.com/pao</AddressBar>
        <div className="aspect-[16/8] rounded-md bg-gradient-to-br from-tone-4 to-tone-2" />
        <PageLines count={3} />
      </Card>
    </Card>
  )
}

export function KeepTabMock() {
  return (
    <BrowserWindow
      className={windowSize}
      sidebar={
        <>
          <AddressBar>receitas.exemplo.com/pao</AddressBar>
          <div className="flex flex-col gap-0.5">
            <MockTab title="Receita de pão" color="bg-tone-2" active className="animate-wake" />
            <MockTab title="Caixa de entrada" color="bg-tone-3" />
            <MockTab title="Planilha" color="bg-tone-1" />
          </div>
        </>
      }
    >
      <div className="relative h-full">
        <Page />
        <div className="absolute inset-x-0 bottom-28 flex justify-center">
          <Badge variant="outline" className="h-8 gap-2 bg-card px-3 text-xs shadow-lg">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>O</Kbd>
            </KbdGroup>
            Guardar como aba
          </Badge>
        </div>
      </div>
    </BrowserWindow>
  )
}

/* Perfis */

export function ProfilesMock() {
  const keys = [
    { n: "1", name: "Pessoal", delay: "0s" },
    { n: "2", name: "Trabalho", delay: "-6s" },
    { n: "3", name: "Estudos", delay: "-3s" },
  ]
  return (
    <BrowserWindow
      className={windowSize}
      sidebarClassName="animate-profile bg-tone-1"
      sidebar={
        <>
          <AddressBar>perfil com logins próprios</AddressBar>
          <div className="flex flex-col gap-1 py-1">
            {keys.map((k) => (
              <span
                key={k.n}
                className="flex animate-profile-key items-center gap-1.5 text-[11px]"
                style={{ animationDelay: k.delay }}
              >
                <KbdGroup>
                  <Kbd className="bg-card">⌃</Kbd>
                  <Kbd className="bg-card">{k.n}</Kbd>
                </KbdGroup>
                {k.name}
              </span>
            ))}
          </div>
          {sideTabs}
        </>
      }
    >
      <Page />
    </BrowserWindow>
  )
}

export function LoginsMock() {
  const accounts = [
    { profile: "Pessoal", email: "ana@email.com" },
    { profile: "Trabalho", email: "ana@empresa.com" },
  ]
  return (
    <div aria-hidden className="flex w-[min(400px,85vw)] flex-col gap-4">
      {accounts.map((a, i) => (
        <Card key={a.profile} className={`rounded-2xl shadow-[0_40px_80px_-40px_rgb(13_61_56/0.35)] ${i ? "ml-10" : ""}`}>
          <CardHeader>
            <CardDescription>Perfil {a.profile}</CardDescription>
            <CardTitle>Caixa de entrada</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3 text-xs">
            <Avatar>
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            Conectada como {a.email}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

/* Dividir tela */

export function SplitMock() {
  return (
    <BrowserWindow
      className={windowSize}
      sidebar={
        <>
          <AddressBar>docs.exemplo.com</AddressBar>
          <div className="flex flex-col gap-0.5">
            <div className="flex gap-1 rounded-md bg-card p-1 shadow-sm ring-2 ring-(--brand-top)">
              <MockTab title="Docs" color="bg-tone-2" className="flex-1 px-1" />
              <MockTab title="Editor" color="bg-tone-3" className="flex-1 px-1" />
            </div>
            <MockTab title="Caixa de entrada" color="bg-tone-1" />
            <MockTab title="Planilha" color="bg-tone-4" />
          </div>
        </>
      }
    >
      <div className="relative flex h-full gap-1.5 bg-muted p-1.5">
        <div className="flex-1 overflow-hidden rounded-md bg-card ring-2 ring-(--brand-top)">
          <Page />
        </div>
        <div className="my-auto h-10 w-1 shrink-0 rounded-full bg-foreground/20" />
        <div className="flex-1 overflow-hidden rounded-md bg-card ring-1 ring-border">
          <Page />
        </div>
        <Badge variant="outline" className="absolute bottom-24 left-1/2 h-8 -translate-x-1/2 gap-2 bg-card px-3 text-xs shadow-lg">
          <Columns2 />
          <KbdGroup>
            <Kbd>⌃</Kbd>
            <Kbd>⇧</Kbd>
            <Kbd>=</Kbd>
          </KbdGroup>
        </Badge>
      </div>
    </BrowserWindow>
  )
}

export function PairMock() {
  return (
    <Card aria-hidden className={`gap-1 px-3 ${panel}`}>
      <span className="px-2 pb-2 text-xs text-muted-foreground">Arraste uma aba sobre a outra</span>
      <div className="relative flex flex-col gap-1">
        <MockTab title="Documentação" color="bg-tone-2" className="h-9 text-xs" />
        <MockTab title="Planilha de gastos" color="bg-tone-1" className="h-9 text-xs" />
        <MockTab title="Pull request" color="bg-tone-4" className="h-9 text-xs" />
        <MockTab
          title="Notas da reunião"
          color="bg-tone-3"
          active
          className="h-9 animate-drag text-xs shadow-lg"
        />
        {/* O par: aparece quando a aba arrastada chega na outra. */}
        <div className="absolute inset-x-0 top-10 flex h-9 animate-wake gap-1 rounded-md bg-card p-0.5 ring-2 ring-(--brand-top)">
          <MockTab title="Planilha de gastos" color="bg-tone-1" className="flex-1 px-1.5 text-xs" />
          <MockTab title="Notas da reunião" color="bg-tone-3" className="flex-1 px-1.5 text-xs" />
        </div>
      </div>
    </Card>
  )
}

/* Privacidade */

export function PrivacyMock() {
  const contacts = [
    { who: "Endereço das atualizações", when: "Uma vez por dia" },
    { who: "easylist.to", when: "Uma vez por semana" },
    { who: "Seu buscador", when: "Quando você pesquisa" },
  ]
  return (
    <Card aria-hidden className={panel}>
      <CardHeader>
        <CardTitle>Com quem o Brisa fala</CardTitle>
        <CardDescription>Por conta própria, só estes três</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 text-xs">
        {contacts.map((c, i) => (
          <div key={c.who}>
            {i > 0 && <Separator className="mb-3" />}
            <div className="flex items-center justify-between gap-3">
              {c.who}
              <span className="text-muted-foreground">{c.when}</span>
            </div>
          </div>
        ))}
        <div className="mt-2 flex gap-2">
          <Badge variant="secondary">Sem conta</Badge>
          <Badge variant="secondary">Sem telemetria</Badge>
        </div>
      </CardContent>
    </Card>
  )
}

export function DownloadAskMock() {
  return (
    <Card aria-hidden className={`items-center text-center ${panel}`}>
      <Image src="/brisa-icon.png" alt="" width={48} height={48} />
      <CardHeader className="w-full">
        <CardTitle>Permitir downloads de arquivos.exemplo.com?</CardTitle>
        <CardDescription>A resposta vale para este site até o Brisa ser fechado.</CardDescription>
      </CardHeader>
      <CardContent className="grid w-full grid-cols-2 gap-2">
        <Button size="sm" variant="outline" tabIndex={-1}>
          Recusar
        </Button>
        <Button size="sm" tabIndex={-1}>
          Permitir
        </Button>
      </CardContent>
    </Card>
  )
}
