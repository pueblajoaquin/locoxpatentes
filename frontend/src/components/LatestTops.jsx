import { useState } from 'react'

import { formatDay, formatDuration } from '../format.js'
import Card from './Card.jsx'
import Plate from './Plate.jsx'

const VISIBLE = 4

// time as top of each sighting in /api/history, with the same rule as the backend (logic.js):
// sorted by sortKey, each one starts at max(createdAt, start of the previous one) and ends where
// the next one starts. Comparing the plate strings gives the sortKey order (same format and
// positions). It only sees the last 50, so the oldest one can start a bit earlier than in the ranking.
const withDurations = (history, now) => {
  const sorted = [...history].sort((a, b) => (a.plate < b.plate ? -1 : 1))
  const starts = []
  sorted.forEach((s, i) => {
    const created = new Date(s.createdAt).getTime()
    starts.push(i === 0 ? created : Math.max(created, starts[i - 1]))
  })
  return sorted
    .map((s, i) => ({ ...s, durationMs: (i + 1 < starts.length ? starts[i + 1] : now) - starts[i] }))
    .reverse()
}

// previous tops (the current one is in TopCard), newest first
export default function LatestTops ({ history, top }) {
  const [showAll, setShowAll] = useState(false)
  const previous = withDurations(history, Date.now()).filter((s) => s.plate !== top?.plate)
  const rows = showAll ? previous : previous.slice(0, VISIBLE)

  return (
    <Card title='Últimas puntas' className='latest'>
      {previous.length === 0
        ? <p className='muted'>Todavía no hay puntas anteriores.</p>
        : (
          <ol className='list' id='latest-list'>
            {rows.map((s) => (
              <li key={s.plate} className='list-row'>
                <Plate plate={s.plate} size='sm' />
                <div className='list-row-main'>
                  <strong>{s.user ?? 'Desconocido'}</strong>
                  <div className='muted help'>{formatDay(s.createdAt)}</div>
                </div>
                <span className='list-row-value'>{formatDuration(s.durationMs)}</span>
              </li>
            ))}
          </ol>
          )}
      {previous.length > VISIBLE && (
        <button
          type='button'
          className='more-link'
          aria-expanded={showAll}
          aria-controls='latest-list'
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Ver menos' : 'Ver todas'}
        </button>
      )}
    </Card>
  )
}
