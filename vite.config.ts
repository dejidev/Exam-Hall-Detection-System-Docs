import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Vercel provides the live domain at build time. Link previews need the image's full address. */
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL

function head(): Plugin {
  return {
    name: 'head',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const font = Object.keys(bundle ?? {}).find((file) => /archivo-latin-wdth-normal.*\.woff2$/.test(file))
        return {
          html: domain ? html.replace('content="/og.png"', `content="https://${domain}/og.png"`) : html,
          tags: font ? [{ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${font}`, crossorigin: '' }, injectTo: 'head' }] : [],
        }
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), head()],
  // three.js is large, but loads separately and only on the Home page.
  build: { chunkSizeWarningLimit: 1000 },
})
