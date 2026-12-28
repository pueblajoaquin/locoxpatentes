import { Fragment } from 'react'

import { useAuth } from '../context/AuthContext.jsx'
import Plate from './Plate.jsx'

// fixed examples, oldest to newest: each step is a rollover, so the plate that "looks smaller"
// is the newer one (ZZ -> number + 1 -> AA, then the first letters beat any number)
const EXAMPLE_PLATES = ['AF345ZZ', 'AF346AA', 'AG000AA']
// longer sequence behind "Ver más ejemplos", from the very first plate
const MORE_PLATES = ['AA000AA', 'AA000AB', 'AA000ZZ', 'AA001AA', 'AA999AA', 'AB000AA']

function PlateSequence ({ plates, className = 'plate-examples' }) {
  return (
    <div className={className}>
      {plates.map((plate, i) => (
        <Fragment key={plate}>
          {i > 0 && <span className='plate-sign' aria-hidden='true'>{'<'}</span>}
          <div className='plate-example'><Plate plate={plate} size='sm' /></div>
        </Fragment>
      ))}
    </div>
  )
}

// full explanation on /info: always open, with a hash so other views can link to it
export default function HowToPlay () {
  const { username } = useAuth()

  return (
    <section className='card how' id='como-jugar'>
      <h2 className='label'>Cómo se juega</h2>
      <ol className='steps'>
        <li className='step'>
          <span className='step-num' aria-hidden='true'>1</span>
          <h3>Encontrá una patente más nueva que la punta</h3>
          <p className='muted'>
            Las patentes salen en orden: primero avanzan las dos letras finales, después el
            número y al final las dos letras iniciales.
          </p>
          <PlateSequence plates={EXAMPLE_PLATES} />
          <details className='more-examples'>
            <summary>Ver más ejemplos</summary>
            <PlateSequence plates={MORE_PLATES} className='plate-examples wrap' />
          </details>
        </li>
        <li className='step'>
          <span className='step-num' aria-hidden='true'>2</span>
          <h3>Sacale una foto y enviala</h3>
          <p className='muted'>
            Necesitás una cuenta con el correo verificado. Podés tener hasta 3 envíos
            pendientes a la vez.
          </p>
        </li>
        <li className='step'>
          <span className='step-num' aria-hidden='true'>3</span>
          <h3>Un moderador la revisa</h3>
          <p className='muted'>
            Si la aprueba, pasás a ser la punta y sumás en los rankings de avistamientos y de
            tiempo como punta. Si antes aprueban una más nueva, la tuya queda superada.
          </p>
        </li>
      </ol>
      {!username && <a className='how-cta' href='/#submit'>Creá tu cuenta y empezá</a>}
    </section>
  )
}
