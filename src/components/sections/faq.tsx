import { reveal } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const questions = [
  {
    q: "O Brisa é de graça?",
    a: "Sim. Não tem plano pago, conta nem anúncio. O código é aberto e está no GitHub.",
  },
  {
    q: "Por que ele gasta menos que outros navegadores?",
    a: "Ele usa o motor do Safari, que já vem no macOS, em vez de trazer um próprio. Abas paradas dormem, anúncios são bloqueados antes de baixar e a interface é nativa, sem Electron.",
  },
  {
    q: "Uma aba dormindo perde o que eu estava fazendo?",
    a: "Abas com texto digitado, som tocando, câmera ou microfone ligados não dormem. As outras recarregam quando você volta para elas.",
  },
  {
    q: "O Brisa coleta meus dados?",
    a: "Não. Ele não tem conta nem telemetria, e abas, histórico e logins ficam no seu Mac. Por conta própria, só fala com o endereço das atualizações (uma vez por dia, e dá para desligar), com o easylist.to (uma vez por semana, para as listas do bloqueador) e com o buscador que você escolher, quando pesquisa.",
  },
  {
    q: "Consigo trazer meus favoritos de outro navegador?",
    a: "Sim. Exporte os favoritos do outro navegador como arquivo e use Arquivo › Importar links… no Brisa. Os links entram num perfil chamado Importado, e repetir não duplica nada.",
  },
  {
    q: "Como recebo as versões novas?",
    a: "No Mac, o Brisa procura uma vez por dia, mostra as novidades e instala com um clique. Cada versão é assinada, e o Brisa recusa qualquer atualização sem essa assinatura.",
  },
]

export function Faq() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-5">
        <h2 {...reveal()} className="font-heading text-5xl leading-none tracking-tight sm:text-6xl">Perguntas frequentes</h2>
        <Accordion type="single" collapsible className="mt-10">
          {questions.map(({ q, a }, i) => (
            <AccordionItem key={q} value={q} {...reveal(80 * i)}>
              <AccordionTrigger className="py-5 text-lg font-normal">{q}</AccordionTrigger>
              <AccordionContent className="h-auto pb-6 text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
