import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { caricaEventi, caricaProgramma } from './src/lib/carica.ts'

const cartella = resolve(import.meta.dirname, 'contenuti')
const eventi = () => caricaEventi(resolve(cartella, 'eventi'))
const MODULI = ['virtual:eventi', 'virtual:programma']

/** Espone schede e programma YAML, già validati, come moduli virtuali. */
function contenuti(): Plugin {
  return {
    name: 'contenuti',
    resolveId: (id) => (MODULI.includes(id) ? `\0${id}` : undefined),
    load(id) {
      if (id === '\0virtual:eventi') return `export default ${JSON.stringify(eventi())}`
      if (id === '\0virtual:programma') return `export default ${JSON.stringify(caricaProgramma(resolve(cartella, 'programma.yaml'), eventi()))}`
    },
    configureServer(server) {
      server.watcher.add(cartella)
      server.watcher.on('all', (_evento, file) => {
        if (!file.startsWith(cartella)) return
        for (const nome of MODULI) {
          const modulo = server.moduleGraph.getModuleById(`\0${nome}`)
          if (modulo) server.moduleGraph.invalidateModule(modulo)
        }
        server.ws.send({ type: 'full-reload' })
      })
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [
    contenuti(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icona.svg', 'apple-touch-icon.png'],
      // Le schede stanno nel file JS: oltre il limite predefinito (2 MiB) non sarebbero disponibili offline.
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], maximumFileSizeToCacheInBytes: 6 * 1024 * 1024 },
      manifest: {
        name: 'Storia Superpartis',
        short_name: 'Superpartis',
        description: 'La storia raccontata da tutte le parti, con fonti e grado di certezza.',
        lang: 'it',
        display: 'standalone',
        start_url: './',
        scope: './',
        theme_color: '#17333a',
        background_color: '#eef2f1',
        icons: [
          { src: 'icona-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icona-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icona-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
