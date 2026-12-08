import { useEffect, useState } from 'react'

import { useAuth } from '../context/AuthContext.jsx'

// `moderation`: rendered inside the /moderacion view, where the home anchors don't exist.
// Narrow screens show a ☰ button that opens the links below the bar; wide ones show the links
// inline (container query on .header, see styles.css).
export default function Header ({ moderation = false }) {
  const { username, isModerator, logout } = useAuth()
  const [open, setOpen] = useState(false)

  // Esc closes the menu
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // a click on any link (or on logout) closes it
  const close = () => setOpen(false)

  return (
    <header className='header'>
      <div className='header-bar'>
        <a className='logo' href={moderation ? '/' : '#top'}>
          <img className='logo-img' src='/favicon.svg' alt='' width='38' height='38' />
          Locos x Patentes
        </a>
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
        <nav id='site-nav' className={open ? 'nav open' : 'nav'} onClick={(e) => { if (e.target.closest('a, button')) close() }}>
          {moderation
            ? <a href='/'>Inicio</a>
            : (
              <>
                <a href='#top'>Punta actual</a>
                <a href='#submit'>Enviar</a>
                <a href='#rankings'>Rankings</a>
                <a href='#como-jugar'>Cómo se juega</a>
                {isModerator && <a href='/moderacion'>Moderación</a>}
              </>
              )}
          {username && (
            <button type='button' className='nav-logout' onClick={logout}>
              {username} · Cerrar sesión
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
