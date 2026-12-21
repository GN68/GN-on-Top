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
            'avatars-free.json',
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

const MIME_TYPES: Record<string, string> = {
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp4': 'video/mp4',
}

function localCdnPlugin(): Plugin {
  const serveFromDir = (baseDir: string) => (req: any, res: any, next: any) => {
    const reqUrl = (req.url || '').split('?')[0]
    const filename = decodeURIComponent(reqUrl.replace(/^\/+/, ''))
    const filePath = path.resolve(baseDir, filename)
    if (!filePath.startsWith(baseDir + path.sep) || !fs.existsSync(filePath)) {
      return next()
    }
    const ext = path.extname(filePath).toLowerCase()
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream')
    fs.createReadStream(filePath).pipe(res)
  }

  return {
    name: 'vite-plugin-local-cdn',
    configureServer(server) {
      server.middlewares.use('/animations', serveFromDir(path.resolve(__dirname, 'cdn/animations')))
      server.middlewares.use('/wallpapers', serveFromDir(path.resolve(__dirname, 'cdn/wallpapers')))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    archiveSaverPlugin(),
    localCdnPlugin(),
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
