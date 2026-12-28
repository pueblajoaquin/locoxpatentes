import { useCallback, useEffect, useState } from 'react'

import * as api from './api.js'
import Button from './components/Button.jsx'
import Header from './components/Header.jsx'
import InfoPage from './components/InfoPage.jsx'
import LatestTops from './components/LatestTops.jsx'
import ModerationPage from './components/ModerationPage.jsx'
import Rankings from './components/Rankings.jsx'
import ResetPasswordForm from './components/ResetPasswordForm.jsx'
import SubmitCard from './components/SubmitCard.jsx'
import TopCard from './components/TopCard.jsx'
import VerifyEmail from './components/VerifyEmail.jsx'
import { useAuth } from './context/AuthContext.jsx'

// links from the emails: /?verify=<token> or /?reset=<token>
const readLinkFromUrl = () => {
  const params = new URLSearchParams(window.location.search)
  if (params.get('verify')) return { kind: 'verify', token: params.get('verify') }
  if (params.get('reset')) return { kind: 'reset', token: params.get('reset') }
  return null
}

// no router: the moderation panel and the info page are the other views and their links reload the page
const rawPath = window.location.pathname.replace(/\/+$/, '')

// the old FAQ route moved into /info: the server redirects it, this covers the dev server too
if (rawPath === '/preguntas') {
  window.history.replaceState(null, '', '/info#preguntas')
}

const path = rawPath === '/preguntas' ? '/info' : rawPath
const onModeration = path === '/moderacion'
const onInfo = path === '/info'

export default function App () {
  const { username, isModerator } = useAuth()
  const [link, setLink] = useState(readLinkFromUrl)
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  // the token is already in state: take it out of the address bar and the history;
  // keep ?p= from shared links in the address bar
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('verify') || params.get('reset')) {
      window.history.replaceState(null, '', window.location.pathname)
      return
    }
    const plate = params.get('p')
    if (plate) {
      window.history.replaceState(null, '', `${window.location.pathname}?p=${encodeURIComponent(plate)}`)
    }
  }, [])

  const load = useCallback(async () => {
    try {
      const [top, history, ranking, timeRanking] = await Promise.all([
        api.getTop(), api.getHistory(), api.getRanking(), api.getTimeRanking()
      ])
      setData({ top, history, ranking, timeRanking })
      setError(null)
    } catch (e) {
      setError(e.message)
    }
  }, [])

  // the moderation and info views don't load the home data
  useEffect(() => { if (!onModeration && !onInfo) load() }, [onModeration, onInfo, load])

  if (link) {
    const closeLink = () => setLink(null)
    return (
      <>
        <Header />
        <main className='page'>
          <div className='row'>
            <div className='narrow'>
              {link.kind === 'verify'
                ? <VerifyEmail token={link.token} onDone={closeLink} />
                : <ResetPasswordForm token={link.token} onDone={closeLink} />}
            </div>
          </div>
        </main>
      </>
    )
  }

  if (onInfo) {
    return (
      <>
        <Header info />
        <main className='page'>
          <InfoPage />
        </main>
      </>
    )
  }

  if (onModeration) {
    return (
      <>
        <Header moderation />
        <main className='page'>
          {isModerator
            ? <ModerationPage />
            : (
              <div className='row'>
                <section className='card narrow'>
                  <div className='label'>Moderación</div>
                  <p className='muted'>
                    {username
                      ? 'Esta sección es solo para moderadores.'
                      : 'Iniciá sesión con una cuenta de moderador para ver esta sección.'}
                  </p>
                  <a href='/'>Volver al inicio</a>
                </section>
              </div>
              )}
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className='page'>
        {error && <p className='error' role='alert'>{error}</p>}
        {!data && !error && <p className='muted'>Cargando…</p>}
        {/* two columns on wide screens; on phones they stack in this same order */}
        {data && (
          <div className='columns'>
            <div className='column'>
              <TopCard top={data.top} />
              <Button href='#submit' className='cta'>Registrar nueva patente</Button>
              <Button variant='outline' href='/info#como-jugar' className='cta'>Cómo se juega</Button>
            </div>
            <div className='column'>
              <LatestTops history={data.history} top={data.top} />
              <Rankings ranking={data.ranking} timeRanking={data.timeRanking} />
            </div>
          </div>
        )}
        {data && (
          <div className='columns'>
            <div className='column'><SubmitCard /></div>
          </div>
        )}
      </main>
    </>
  )
}
