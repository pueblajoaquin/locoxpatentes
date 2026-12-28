import { createContext, useCallback, useContext, useEffect, useState } from 'react'

import * as api from '../api.js'

const AuthContext = createContext(null)

// stored alongside the token: the username is shown in the header, the email
// state decides whether the user can post sightings and isModerator only
// shows or hides the moderation UI (the backend checks the real permission)
const USERNAME_KEY = 'username'
const EMAIL_VERIFIED_KEY = 'emailVerified'
const HAS_EMAIL_KEY = 'hasEmail'
const IS_MODERATOR_KEY = 'isModerator'

// a missing key reads as false (sessions from before emails existed have no email)
const readFlag = (key) => localStorage.getItem(key) === 'true'

const readSession = () => ({
  username: localStorage.getItem(USERNAME_KEY),
  emailVerified: readFlag(EMAIL_VERIFIED_KEY),
  hasEmail: readFlag(HAS_EMAIL_KEY),
  isModerator: readFlag(IS_MODERATOR_KEY)
})

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(() => readSession().username)
  const [emailVerified, setEmailVerified] = useState(() => readSession().emailVerified)
  const [hasEmail, setHasEmail] = useState(() => readSession().hasEmail)
  const [isModerator, setIsModerator] = useState(() => readSession().isModerator)
  // login/register dialog (AuthDialog, rendered by the Header): null | 'login' | 'register'
  const [authMode, setAuthMode] = useState(null)
  const openAuth = (mode = 'login') => setAuthMode(mode)
  const closeAuth = () => setAuthMode(null)

  const applyStoredSession = useCallback(() => {
    const stored = readSession()
    setUsername(stored.username)
    setEmailVerified(stored.emailVerified)
    setHasEmail(stored.hasEmail)
    setIsModerator(stored.isModerator)
  }, [])

  const saveEmailState = ({ emailVerified, hasEmail }) => {
    localStorage.setItem(EMAIL_VERIFIED_KEY, String(Boolean(emailVerified)))
    localStorage.setItem(HAS_EMAIL_KEY, String(Boolean(hasEmail)))
    setEmailVerified(Boolean(emailVerified))
    setHasEmail(Boolean(hasEmail))
  }

  const login = async (name, password) => {
    const { token, username: loggedName, emailVerified, hasEmail, isModerator } = await api.login(name, password)
    api.setToken(token)
    localStorage.setItem(USERNAME_KEY, loggedName)
    localStorage.setItem(IS_MODERATOR_KEY, String(Boolean(isModerator)))
    setUsername(loggedName)
    setIsModerator(Boolean(isModerator))
    saveEmailState({ emailVerified, hasEmail })
  }

  // only registers: there is no session until the email is verified
  const register = (name, email, password) => api.register(name, email, password)

  // after setting an email: a verification link is on its way
  const markEmailPending = () => saveEmailState({ emailVerified: false, hasEmail: true })

  // after opening the verification link in a browser with an open session
  const markEmailVerified = () => saveEmailState({ emailVerified: true, hasEmail: true })

  const logout = useCallback(() => {
    api.clearToken()
    localStorage.removeItem(USERNAME_KEY)
    localStorage.removeItem(EMAIL_VERIFIED_KEY)
    localStorage.removeItem(HAS_EMAIL_KEY)
    localStorage.removeItem(IS_MODERATOR_KEY)
    setUsername(null)
    setEmailVerified(false)
    setHasEmail(false)
    setIsModerator(false)
  }, [])

  // keep this tab in sync with other tabs and close the local session on a 401
  useEffect(() => {
    window.addEventListener('storage', applyStoredSession)
    window.addEventListener('auth:unauthorized', logout)
    return () => {
      window.removeEventListener('storage', applyStoredSession)
      window.removeEventListener('auth:unauthorized', logout)
    }
  }, [applyStoredSession, logout])

  return (
    <AuthContext.Provider
      value={{ username, emailVerified, hasEmail, isModerator, login, register, logout, markEmailPending, markEmailVerified, authMode, openAuth, closeAuth }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
