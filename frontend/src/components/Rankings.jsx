import { useState } from 'react'

import { formatDuration } from '../format.js'
import Card from './Card.jsx'
import RankRow from './RankRow.jsx'
import Tabs from './Tabs.jsx'

const TABS = [
  { id: 'sightings', label: 'Avistamientos' },
  { id: 'time', label: 'Tiempo' }
]

// top 5 of /api/ranking (tops per user) and /api/ranking/time (time as top)
export default function Rankings ({ ranking, timeRanking }) {
  const [tab, setTab] = useState('sightings')
  const rows = tab === 'sightings'
    ? ranking.map((r) => ({ name: r.username, value: r.tops }))
    : timeRanking.map((r) => ({ name: r.username, value: formatDuration(r.totalMs) }))

  return (
    <Card title='Rankings' id='rankings'>
      <Tabs label='Tipo de ranking' tabs={TABS} value={tab} onChange={setTab}>
        {rows.length === 0
          ? <p className='muted'>Todavía no hay nada.</p>
          : (
            <ol className='list'>
              {rows.slice(0, 5).map((row, i) => (
                <RankRow key={row.name ?? i} position={i + 1} name={row.name ?? 'Desconocido'} value={row.value} />
              ))}
            </ol>
            )}
      </Tabs>
    </Card>
  )
}
