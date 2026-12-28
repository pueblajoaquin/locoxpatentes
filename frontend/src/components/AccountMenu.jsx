import { useEffect, useRef, useState } from 'react'

import { useAuth } from '../context/AuthContext.jsx'
import Avatar from './Avatar.jsx'

// right side of the header. Without a session: "Ingresar" opens the login dialog.
// With one: avatar + name, which drops down the account links and logout.
// `moderation` / `info`: rendered in /moderacion and /info, where the home anchors need the "/" in front.
export default function AccountMenu ({ moderation = false, info = false }) {
  const { username, emailVerified, isModerator, logout, openAuth } = useAuth()
  const [open, setOpen] = useState(false)
  const root = useRef(null)

  // Esc or a click outside closes it
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const onPointer = (e) => { if (!root.current.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  if (!username) {
    return (
      <div className='account'>
        <button type='button' className='account-login' onClick={() => openAuth('login')}>
          <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
            <circle cx='12' cy='8' r='4' />
            <path d='M4 21c0-4 3.6-7 8-7s8 3 8 7' />
          </svg>
          <span className='account-label'>Ingresar</span>
        </button>
      </div>
    )
  }

  const home = moderation || info ? '/' : ''
  return (
    <div className='account' ref={root}>
      <button
        type='button'
        className='account-button'
        aria-label={`Mi cuenta (${username})`}
        aria-expanded={open}
        aria-controls='account-menu'
        onClick={() => setOpen(!open)}
      >
        <Avatar name={username} />
        <span className='account-label'>{username}</span>
        <svg className='account-caret' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
          <path d={open ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
        </svg>
      </button>
      {open && (
        <div id='account-menu' className='account-menu' onClick={(e) => { if (e.target.closest('a, button')) setOpen(false) }}>
          <div className='account-menu-head'>
            <span className='muted help'>Sesión iniciada como</span>
            <strong>{username}</strong>
            {!emailVerified && <span className='account-warning help'>Correo sin verificar</span>}
          </div>
          <a href={`${home}#submit`}>{emailVerified ? 'Enviar y mis envíos' : 'Verificar correo'}</a>
          {isModerator && !moderation && <a href='/moderacion'>Moderación</a>}
          <button type='button' onClick={logout}>Cerrar sesión</button>
        </div>
      )}
    </div>
  )
}
