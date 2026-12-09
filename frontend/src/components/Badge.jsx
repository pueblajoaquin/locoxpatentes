const STATUS_LABELS = {
  pending: 'Pendiente',
  approved: 'Aprobada',
  rejected: 'Rechazada',
  superseded: 'Superada'
}

// sighting status; children replace the default label
export default function Badge ({ status, children }) {
  return <span className={`badge ${status}`}>{children ?? STATUS_LABELS[status] ?? status}</span>
}
