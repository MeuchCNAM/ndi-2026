'use client'
// « Partager ma carte » (#41, #8): shares the card's image
// (/wrap/<theme>/carte.png) where the phone can share files (Web Share API
// with `canShare({ files })`: Android, iOS), so it goes into a story. Where
// it can't (most desktops), it downloads the image and copies the wrap's
// link, and says so. The image is fetched when the slide mounts: iOS only
// lets `share()` run close to the tap, so there is no time to fetch then.
import { useEffect, useRef, useState } from 'react'

import type { ThemeId } from '@/content/types'

async function fetchCard(theme: ThemeId): Promise<File | null> {
  try {
    const response = await fetch(`/wrap/${theme}/carte.png`)
    if (!response.ok) return null
    return new File([await response.blob()], `ca-marche-${theme}.png`, { type: 'image/png' })
  } catch {
    return null
  }
}

function download(file: File) {
  const href = URL.createObjectURL(file)
  const link = Object.assign(document.createElement('a'), { href, download: file.name })
  link.click()
  // Some browsers start the download after the click returns.
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * Shares the image where the browser can share files. 'done' also when the
 * share sheet was closed (a choice, not a failure); 'unsupported' otherwise.
 */
async function shareFile(file: File, title: string, url: string): Promise<'done' | 'unsupported'> {
  if (!navigator.canShare?.({ files: [file] })) return 'unsupported'
  try {
    await navigator.share({ files: [file], title, text: `Ça marche. ${url}` })
    return 'done'
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError' ? 'done' : 'unsupported'
  }
}

/** What the fallback did, said plainly. */
function fallbackMessage(downloaded: boolean, copied: boolean, url: string): string {
  if (downloaded) return copied ? 'Carte téléchargée, lien copié.' : 'Carte téléchargée.'
  return copied ? 'Lien copié.' : `Le lien : ${url}`
}

export function useShareCard(theme: ThemeId, name: string) {
  const card = useRef<File | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    let live = true
    void fetchCard(theme).then((file) => {
      if (live) card.current = file
    })
    return () => {
      live = false
    }
  }, [theme])

  async function share() {
    setMessage('')
    const url = new URL(`/wrap/${theme}`, window.location.href).href
    const file = card.current ?? (await fetchCard(theme))
    const shared = file ? await shareFile(file, `Ma carte ${name}`, url) : 'unsupported'
    if (shared !== 'unsupported') return
    if (file) download(file)
    setMessage(fallbackMessage(Boolean(file), await copy(url), url))
  }

  return { share, message }
}
