// user initial in a yellow circle (decorative: the name is always shown next to it)
export default function Avatar ({ name }) {
  return <span className='avatar' aria-hidden='true'>{name?.[0]?.toUpperCase() ?? '?'}</span>
}
