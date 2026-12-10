import { useEffect, useRef } from 'react'

import { useAuth } from '../context/AuthContext.jsx'
import AuthForm from './AuthForm.jsx'

// modal login / register form, opened with openAuth() from the header or the submit card.
// Esc, the × and a click on the backdrop close it; a successful login closes it too.
export default function AuthDialog () {
  const { authMode, closeAuth, username } = useAuth()
  const dialog = useRef(null)

  useEffect(() => {
    const el = dialog.current
    if (authMode && !el.open) el.showModal()
    if (!authMode && el.open) el.close()
  }, [authMode])

  useEffect(() => { if (username) closeAuth() }, [username])

  return (
    <dialog
      ref={dialog}
      className='auth-dialog'
      aria-labelledby='auth-dialog-title'
      onClose={closeAuth}
      // the dialog box has no padding: a click on the dialog itself is a click on the backdrop
      onClick={(e) => { if (e.target === dialog.current) closeAuth() }}
    >
      <div className='auth-dialog-body'>
        {/* mounted only while open: every opening starts with an empty form */}
        {authMode && <AuthForm initialMode={authMode} titleId='auth-dialog-title' />}
        <button type='button' className='auth-dialog-close' aria-label='Cerrar' onClick={closeAuth}>×</button>
      </div>
    </dialog>
  )
}
