import { templateCompilerOptions } from '@tresjs/core'
import { fileURLToPath, URL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'

function archiveSaverPlugin(): Plugin {
  const handler = (req: any, res: any, next: any) => {
    if (req.method === 'POST') {
      let body = ''
      req.on('data', (chunk: any) => {
        body += chunk
      })
      req.on('end', () => {
        try {
          const { name, firstImage, description } = JSON.parse(body)
          const archivesDir = path.resolve(__dirname, 'src/data/archives')
          const jsonFiles = [
            'games.json',
            'web-projects.json',
            'resource-packs.json',
            'avatars-store.json',
            'private-avatars.json',
            'animations.json',
            'wallpapers.json'
          ]

          let found = false
          for (const file of jsonFiles) {
            const filePath = path.join(archivesDir, file)
            if (fs.existsSync(filePath)) {
              const items = JSON.parse(fs.readFileSync(filePath, 'utf8'))
              const item = items.find(
                (i: any) =>
                  (name && i.name && i.name.toLowerCase() === name.toLowerCase()) ||
                  (firstImage && i.images && i.images[0] === firstImage)
              )
              if (item) {
                if (description && description.length > 0) {
                  item.description = description
                } else {
                  delete item.description
                }
                fs.writeFileSync(filePath, JSON.stringify(items, null, 2) + '\n')
                found = true
                break
              }
            }
          }

          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: true, found }))
        } catch (err: any) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, error: err.message }))
        }
      })
    } else {
      next()
    }
  }

  return {
    name: 'vite-plugin-archive-saver',
    configureServer(server) {
      server.middlewares.use('/api/save-description', handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/save-description', handler)
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    archiveSaverPlugin(),
    vue({
      ...templateCompilerOptions,
    }),
    AutoImport({
      imports: ['vue'],
      dts: true,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
