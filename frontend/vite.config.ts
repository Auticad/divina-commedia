import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

/** Scrive sw.js con l'elenco esatto dei file di questa versione. */
function serviceWorker(): Plugin {
  let out = ''
  return {
    name: 'service-worker',
    apply: 'build',
    configResolved: (c) => { out = resolve(c.root, c.build.outDir) },
    closeBundle() {
      const files = readdirSync(out, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile() && f.name !== 'sw.js' && !f.name.endsWith('.woff') && !/cyrillic|greek|vietnamese/.test(f.name))
        .map((f) => relative(out, join(f.parentPath, f.name)).replaceAll('\\', '/')).sort()
      const hash = createHash('sha256')
      files.forEach((f) => hash.update(f).update(readFileSync(join(out, f))))
      writeFileSync(join(out, 'sw.js'), readFileSync(resolve(import.meta.dirname, 'sw.modello.js'), 'utf8')
        .replace('__VERSIONE__', hash.digest('hex').slice(0, 12)).replace('__FILE__', JSON.stringify(files)))
    },
  }
}

// Due versioni dallo stesso codice: "npm run build" per Docker, con il server;
// "npm run build:pages" per GitHub Pages, senza server e quindi senza accesso né chat dal vivo.
export default defineConfig(({ mode }) => ({
  plugins: [react(), serviceWorker()],
  define: { 'import.meta.env.VITE_STATICA': JSON.stringify(mode === 'pages' ? '1' : '') },
  base: './',
  build: { chunkSizeWarningLimit: 1200 },
  server: { port: 5190, proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: false } } },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
}))
