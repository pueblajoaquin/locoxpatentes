export const DEFAULT_TITLE = 'Locos x Patentes'
export const DEFAULT_DESCRIPTION = 'Avistá patentes argentinas y convertite en la nueva punta.'

// same as formatPlate in the frontend and mailer: AB123CD -> AB 123 CD
const formatPlate = (plate) => plate.replace(/^([A-Z]{2})(\d{3})([A-Z]{2})$/, '$1 $2 $3')

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

// fills the %%TOKENS%% in index.html. Pure: the caller resolves the sighting (if any).
// sighting: { plate, username, createdAt } of the current top, or null for the base preview
export const renderIndex = (html, { appUrl, sighting } = {}) => {
  const baseUrl = String(appUrl ?? '').replace(/\/+$/, '')

  let title = DEFAULT_TITLE
  let description = DEFAULT_DESCRIPTION
  let ogUrl = `${baseUrl}/`

  if (sighting) {
    const plate = formatPlate(sighting.plate)
    const date = new Date(sighting.createdAt).toLocaleDateString('es-AR')
    title = `La punta es ${plate} — Locos x Patentes`
    description = `@${sighting.username} la registró el ${date}. ¿Tenés una patente más nueva?`
    ogUrl = `${baseUrl}/?p=${sighting.plate}`
  }

  const values = {
    APP_URL: baseUrl,
    TITLE: escapeHtml(title),
    DESCRIPTION: escapeHtml(description),
    OG_URL: escapeHtml(ogUrl)
  }

  // one pass: a username that looks like a token is not expanded
  return html.replace(/%%(APP_URL|TITLE|DESCRIPTION|OG_URL)%%/g, (_, key) => values[key])
}
