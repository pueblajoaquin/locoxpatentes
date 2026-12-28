import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// the backend replaces these tokens in production; in dev the Vite server fills in defaults
const devHtmlDefaults = {
  '%%APP_URL%%': 'http://localhost:5173',
  '%%TITLE%%': 'Locos x Patentes',
  '%%DESCRIPTION%%': 'Avistá patentes argentinas y convertite en la nueva punta.',
  '%%OG_URL%%': 'http://localhost:5173/'
}

const htmlDefaults = () => ({
  name: 'html-defaults',
  apply: 'serve',
  transformIndexHtml: (html) => html.replace(/%%[A-Z_]+%%/g, (token) => devHtmlDefaults[token] ?? token)
})

// the proxy avoids CORS in development: the backend runs on port 3000
export default defineConfig({
  plugins: [react(), htmlDefaults()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
      '/uploads': 'http://localhost:3000'
    }
  }
})
