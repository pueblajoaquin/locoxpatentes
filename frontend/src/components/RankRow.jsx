// ranking row (goes inside an <ol className='list'>): position, name, value; first place in yellow
export default function RankRow ({ position, name, value }) {
  return (
    <li className='list-row'>
      <span className={position === 1 ? 'pos first' : 'pos'}>{position}</span>
      <span className='list-row-main'>{name}</span>
      <span className='list-row-value'>{value}</span>
    </li>
  )
}
