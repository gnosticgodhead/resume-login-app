import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Политика безопасности контента для опубликованной версии.
// GitHub Pages не позволяет задать HTTP-заголовки, поэтому политика
// добавляется мета-тегом. В режиме разработки её нет: Vite подключает
// встроенные скрипты для горячей перезагрузки.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

function securityMeta(): Plugin {
  return {
    name: 'security-meta',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="referrer" content="no-referrer" />`,
      )
    },
  }
}

export default defineConfig({
  // Относительные пути: сборка работает и в корне домена, и в подпапке
  // GitHub Pages (https://<логин>.github.io/<репозиторий>/).
  base: './',
  plugins: [react(), tailwindcss(), securityMeta()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
