import { useId, useRef } from 'react'

// controlled tabs: `tabs` = [{ id, label }], `value` = selected id; children are the selected panel
export default function Tabs ({ label, tabs, value, onChange, children }) {
  const id = useId()
  const refs = useRef([])

  // arrow keys / Home / End move between tabs (roving tabindex)
  const handleKeyDown = (e, i) => {
    const last = tabs.length - 1
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    onChange(tabs[next].id)
    refs.current[next]?.focus()
  }

  return (
    <>
      <div role='tablist' aria-label={label} className='tabs'>
        {tabs.map((tab, i) => {
          const selected = tab.id === value
          return (
            <button
              key={tab.id}
              ref={(el) => { refs.current[i] = el }}
              type='button'
              role='tab'
              className='tab'
              id={`${id}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, i)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div role='tabpanel' id={`${id}-panel`} aria-labelledby={`${id}-tab-${value}`}>
        {children}
      </div>
    </>
  )
}
