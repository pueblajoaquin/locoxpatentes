import { useEffect, useRef, useState } from 'react'

import Button from './Button.jsx'

const STATUS_DURATION = 2500

export default function ShareButton ({ plate }) {
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  if (!plate) return null

  const showStatus = (next) => {
    clearTimeout(timer.current)
    setStatus(next)
    timer.current = setTimeout(() => setStatus(null), STATUS_DURATION)
  }

  const handleClick = async () => {
    if (busy) return
    clearTimeout(timer.current)
    setStatus(null)
    setBusy(true)

    const url = new URL('/', window.location.origin)
    url.searchParams.set('p', plate)
    const shareUrl = url.toString()

    try {
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({ title: 'Locos x Patentes', url: shareUrl })
          return
        } catch (error) {
          if (error?.name === 'AbortError') return
        }
      }

      try {
        await navigator.clipboard.writeText(shareUrl)
        showStatus('copied')
      } catch {
        showStatus('error')
      }
    } finally {
      setBusy(false)
    }
  }

  const message = status === 'copied'
    ? 'Link copiado'
    : status === 'error' ? 'No se pudo copiar el link' : ''

  return (
    <div className='share'>
      <Button
        variant='outline'
        type='button'
        className='share-button'
        onClick={handleClick}
        disabled={busy}
      >
        Compartir
      </Button>
      <p
        className={`share-status help ${status === 'error' ? 'error' : 'muted'}`}
        role='status'
        aria-live='polite'
      >
        {message}
      </p>
    </div>
  )
}
