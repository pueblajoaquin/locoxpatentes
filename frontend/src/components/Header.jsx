import { useEffect, useState } from 'react'

import AccountMenu from './AccountMenu.jsx'
import AuthDialog from './AuthDialog.jsx'

// `moderation` / `info`: rendered inside the /moderacion and /info views, where the home
// anchors don't exist. Narrow screens show a ☰ button that opens the links below the bar; wide ones
// show the links inline (container query on .header, see styles.css). The account menu stays visible
// at every width; the login dialog it opens lives here so every view can open it.
export default function Header ({ moderation = false, info = false }) {
  const [open, setOpen] = useState(false)
  const prefix = info ? '/#' : '#'

  // Esc closes the menu
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // a click on any link closes it
  const close = () => setOpen(false)

  return (
    <header className='header'>
      <div className='header-bar'>
        <a className='logo' href={moderation || info ? '/' : '#top'}>
          <img className='logo-img' src='/favicon.svg' alt='' width='38' height='38' />
          <span className='logo-text'>Locos x Patentes</span>
        </a>
        <AccountMenu moderation={moderation} info={info} />
        <button
          type='button'
          className='menu-button'
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls='site-nav'
          onClick={() => setOpen(!open)}
        >
          <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
        <nav id='site-nav' className={open ? 'nav open' : 'nav'} onClick={(e) => { if (e.target.closest('a')) close() }}>
          {moderation
            ? <a href='/'>Inicio</a>
            : (
              <>
                <a href={`${prefix}top`}>Punta actual</a>
                <a href={`${prefix}submit`}>Enviar</a>
                <a href={`${prefix}rankings`}>Rankings</a>
                <a href='/info' aria-current={info ? 'page' : undefined}>Info</a>
              </>
              )}
        </nav>
      </div>
      <AuthDialog />
    </header>
  )
}
