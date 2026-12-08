import { formatPlate } from '../format.js'

// Mercosur plate, sized in em: sm and md have a fixed size, lg fills its container
export default function Plate ({ plate, size = 'lg' }) {
  const body = (
    <div className={`plate plate--${size}`}>
      <div className='plate-band'>ARGENTINA</div>
      <div className='plate-text'>{formatPlate(plate)}</div>
    </div>
  )
  // lg scales with the width of its wrapper (container query units)
  return size === 'lg' ? <div className='plate-wrap'>{body}</div> : body
}
