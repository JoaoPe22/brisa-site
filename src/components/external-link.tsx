import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// Link para fora do site: abre em outra aba e a seta indica isso, com um leve empurrão no hover.
export function ExternalLink({
  href,
  children,
  ...button
}: React.ComponentProps<typeof Button> & { href: string }) {
  return (
    <Button {...button} asChild>
      <a href={href} target="_blank" rel="noreferrer">
        {children}
        <ArrowUpRight
          data-icon="inline-end"
          className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
        />
      </a>
    </Button>
  )
}
