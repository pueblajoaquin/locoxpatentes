import { useRef, useState } from 'react'

import { formatDayTime, formatDuration } from '../format.js'
import Avatar from './Avatar.jsx'
import Card from './Card.jsx'
import Plate from './Plate.jsx'
import ShareButton from './ShareButton.jsx'

// 4:3 crop of the sighting photo; tapping it opens the whole photo in a modal <dialog>
function TopPhoto ({ src, alt }) {
  const dialog = useRef(null)
  const [broken, setBroken] = useState(false)

  // missing file (e.g. uploads not copied to this machine): a placeholder instead of a broken image
  if (broken) return <div className='top-photo top-photo--missing'>Foto no disponible</div>

  return (
    <>
      <button type='button' className='top-photo' onClick={() => dialog.current.showModal()}>
        <img src={src} alt={alt} onError={() => setBroken(true)} />
        <span className='visually-hidden'> (ampliar)</span>
      </button>
      {/* any click inside closes it; Esc too (native) */}
      <dialog ref={dialog} className='photo-dialog' onClick={() => dialog.current.close()}>
        <img src={src} alt={alt} />
        <button type='button' className='photo-dialog-close' aria-label='Cerrar'>×</button>
      </dialog>
    </>
  )
}

export default function TopCard ({ top }) {
  if (!top) {
    return (
      <Card title='La punta a superar' as='h1' id='top'>
        <p className='muted'>Todavía no hay punta. ¡Sé el primero en enviar una patente!</p>
      </Card>
    )
  }

  const user = top.user ?? 'Desconocido'
  return (
    <Card title='La punta a superar' as='h1' id='top'>
      <div className='top-body'>
        <Plate plate={top.plate} />
        <div className='top-user'>
          <Avatar name={top.user} />
          <div className='top-user-name'>
            <strong>{user}</strong>
            <div className='muted help'>{formatDayTime(top.createdAt)}</div>
          </div>
          <div className='top-time'>
            <div className='top-time-value'>{formatDuration(Date.now() - new Date(top.since ?? top.createdAt))}</div>
            <div className='muted help'>como punta</div>
          </div>
        </div>
        <TopPhoto src={top.photoUrl} alt={`Foto de la patente ${top.plate} avistada por ${user}`} />
        <ShareButton plate={top.plate} />
      </div>
    </Card>
  )
}
