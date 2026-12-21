// Tudo que muda entre versões fica aqui: links, versão e textos sobre você.
const repo = "https://github.com/JoaoPe22/Brisa"

// "latest/download" sempre aponta para o arquivo da versão mais nova.
// Os arquivos do release precisam ter exatamente estes nomes.
const latest = `${repo}/releases/latest/download`

export const site = {
  name: "Brisa",
  version: "0.6.0",
  repo,
  releases: `${repo}/releases`,
  downloads: {
    mac: { href: `${latest}/Brisa.zip`, file: "Brisa.zip" },
    windows: { href: `${latest}/Brisa-Setup.exe`, file: "Brisa-Setup.exe" },
  },
  author: {
    name: "João",
    handle: "JoaoPe22",
    github: "https://github.com/JoaoPe22",
    avatar: "https://github.com/JoaoPe22.png?size=160",
    bio: "Faço o Brisa sozinho, em Swift, porque queria um navegador que não disputasse memória com o resto do Mac. Ideias, erros e pull requests são bem-vindos no GitHub.",
  },
} as const
