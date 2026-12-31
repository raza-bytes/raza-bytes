import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Social previews need absolute URLs. Vercel supplies the production domain at
// build time; set SITE_URL to override it.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (process.env.SITE_URL ?? (host ? `https://${host}` : '')).replace(/\/$/, '')

const siteUrlPlugin: Plugin = {
  name: 'site-url',
  transformIndexHtml: (html) => {
    const out = html.replaceAll('%SITE_URL%', siteUrl)
    return siteUrl ? out : out.replace(/\s*<(link rel="canonical"|meta property="og:url")[^>]*>/g, '')
  },
}

export default defineConfig({ plugins: [react(), tailwindcss(), siteUrlPlugin] })
