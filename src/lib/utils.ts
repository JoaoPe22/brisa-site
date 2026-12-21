import type { CSSProperties } from "react"

export { cn } from "cn"

// Marca um bloco para entrar ao rolar a página. `delay` em ms, para entrar em sequência.
export function reveal(delay = 0) {
  return { "data-reveal": "", style: { "--delay": `${delay}ms` } as CSSProperties }
}
