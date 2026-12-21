import type { Metadata } from "next"
import { Hanken_Grotesk, Newsreader } from "next/font/google"
import "./globals.css"

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
})

// Serifada só nos títulos; o eixo opsz deixa as letras mais finas em tamanhos grandes.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Brisa, o navegador leve para Mac",
  description:
    "Navegador feito em Swift sobre o motor do Safari. Abas paradas dormem, anúncios ficam de fora e o Mac continua leve. Gratuito e de código aberto.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${hanken.variable} ${newsreader.variable} scroll-smooth antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  )
}
