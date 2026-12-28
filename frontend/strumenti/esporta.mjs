// Copia tappe, scene, indice dei canti e testo del poema nel backend, che li usa come contesto per i personaggi.
// L'originale resta in src/contenuti e public/testo. Uso: npm run esporta
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createServer } from 'vite'

const qui = resolve(import.meta.dirname, '..'), fuori = resolve(qui, '../backend/src/main/resources/contenuti')
const s = await createServer({ root: qui, configFile: false, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' })
const { indiceCanti, pacchetto } = await s.ssrLoadModule('/src/contenuti/pacchetto.ts')
mkdirSync(fuori, { recursive: true })
writeFileSync(resolve(fuori, 'tappe.json'), pacchetto())
writeFileSync(resolve(fuori, 'indice.json'), indiceCanti())
for (const c of ['inferno', 'purgatorio', 'paradiso']) writeFileSync(resolve(fuori, `${c}.json`), readFileSync(resolve(qui, `public/testo/${c}.json`)))
await s.close()
console.log('Contenuti copiati nel backend')
