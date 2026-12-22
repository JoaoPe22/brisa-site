// Tudo que muda entre versões fica aqui: links, versão e textos sobre você.
const repo = "https://github.com/JoaoPe22/Brisa"

// Mac e Windows têm releases separados, então "latest/download" só serviria para um deles.
// O "feed" sempre aponta para o arquivo da versão mais nova de cada um (veja downloads.ts).
// O "fallback" só entra se o GitHub não responder.
const download = `${repo}/releases/download`

export const site = {
  name: "Brisa",
  repo,
  releases: `${repo}/releases`,
  downloads: {
    mac: {
      feed: `${download}/atualizacoes/appcast-mac.xml`,
      fallback: { href: `${download}/mac-v0.6.4/Brisa.zip`, file: "Brisa.zip", version: "0.6.4" },
    },
    windows: {
      feed: `${download}/atualizacoes/appcast-windows.xml`,
      fallback: { href: `${download}/windows-v0.1.5/BrisaInstalador.exe`, file: "BrisaInstalador.exe", version: "0.1.5" },
    },
  },
  author: {
    name: "João",
    handle: "JoaoPe22",
    github: "https://github.com/JoaoPe22",
    avatar: "https://github.com/JoaoPe22.png?size=160",
    bio: "Faço o Brisa sozinho, em Swift, porque queria um navegador que não disputasse memória com o resto do Mac. Ideias, erros e pull requests são bem-vindos no GitHub.",
  },
} as const
