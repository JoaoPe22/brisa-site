import { cacheLife } from "next/cache"
import { site } from "@/lib/site"

type Platform = keyof typeof site.downloads
type DownloadInfo = { href: string; file: string; version: string }

// Só aceita links de versões do próprio repositório do Brisa.
const releasePrefix = `${site.repo}/releases/download/`

const parseFeed = (xml: string): DownloadInfo | null => {
  const href = xml.match(/<enclosure\b[^>]*?\surl="([^"]+)"/)?.[1]
  const version = xml.match(/<sparkle:shortVersionString>([\d.]+)<\/sparkle:shortVersionString>/)?.[1]
  const file = href?.split("/").pop()
  if (!href?.startsWith(releasePrefix) || !version || !file) return null
  return { href, file, version }
}

// Lê a versão mais nova na mesma lista que o aplicativo usa para se atualizar.
// Se o GitHub não responder, usa a versão fixa do site.ts e tenta de novo em pouco tempo.
const getDownload = async (platform: Platform): Promise<DownloadInfo> => {
  "use cache"
  const { feed, fallback } = site.downloads[platform]
  try {
    const response = await fetch(feed, { signal: AbortSignal.timeout(8000) })
    const latest = response.ok ? parseFeed(await response.text()) : null
    if (latest) {
      cacheLife("hours")
      return latest
    }
  } catch {}
  cacheLife("minutes")
  return fallback
}

export { getDownload }
