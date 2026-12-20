import { createZipBlob, type ZipEntry } from '@/utils/zip'

export const MANIFEST_REPO = 'GN68/GN-on-Top'
export const MANIFEST_BRANCH = 'master'
export const MANIFEST_PATH = 'public/libraries/manifest.json'

export const MANIFEST_CDN_URLS = [
  `https://raw.githubusercontent.com/${MANIFEST_REPO}/${MANIFEST_BRANCH}/${MANIFEST_PATH}`,
  `https://cdn.jsdelivr.net/gh/${MANIFEST_REPO}@${MANIFEST_BRANCH}/${MANIFEST_PATH}`,
]

export const DEFAULT_LIBS_REPO = 'lua-gods/GNs-Avatar-5'
export const DEFAULT_LIBS_BRANCH = 'future'
export const FIGURA_LIBS_REPO_LABEL = DEFAULT_LIBS_REPO
export const FIGURA_LIBS_REPO_URL = `https://github.com/${DEFAULT_LIBS_REPO}/tree/${DEFAULT_LIBS_BRANCH}/lib`

const CACHE_KEY = 'gn_libraries_manifest_v2'
const CACHE_TTL_MS = 5 * 60 * 1000

export interface ManifestDocEntry {
  id: string
  label: string
  path: string
}

export interface ManifestLibraryEntry {
  id: string
  name: string
  version?: string
  badge?: string
  featured?: boolean
  description?: string
  license?: string
  repo?: string
  branch?: string
  icon?: string | null
  readme?: string | null
  docs?: ManifestDocEntry[]
  files?: string[]
  dependencies?: string[]
  tags?: string[]
  templateUrl?: string | null
  githubUrl?: string
}

export interface LibrariesManifest {
  defaultRepo?: string
  defaultBranch?: string
  libraries: ManifestLibraryEntry[]
}

export interface LibraryDocTab {
  id: string
  label: string
  path: string
  rawUrl: string
}

export interface LibraryFile {
  /** Repo-relative path or URL, e.g. "lib/GNcommon.lua" */
  path: string
  /** Display filename / relative path, e.g. "GNcommon.lua" */
  relativePath: string
  /** Direct raw download URL */
  rawUrl: string
  /** Direct GitHub blob URL */
  githubUrl: string
}

export interface FiguraLibrary {
  id: string
  name: string
  version: string | null
  badge: string | null
  featured: boolean
  description: string
  license: string | null
  repo: string
  branch: string
  files: LibraryFile[]
  docs: LibraryDocTab[]
  dependencies: string[]
  readmePath: string | null
  readmeUrl: string | null
  primaryLuaPath: string | null
  primaryLuaUrl: string | null
  previewImage: string | null
  templateUrl: string | null
  githubUrl: string
  luaFileCount: number
  hasBlockbench: boolean
  hasDemoAvatar: boolean
  tags: string[]
}

export function encodeRepoPath(repoPath: string): string {
  return repoPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/')
}

function isAbsoluteUrl(target: string): boolean {
  return /^https?:\/\//i.test(target)
}

export function getRawFileUrl(
  repoPath: string,
  repo: string = DEFAULT_LIBS_REPO,
  branch: string = DEFAULT_LIBS_BRANCH
): string {
  if (isAbsoluteUrl(repoPath)) return repoPath
  return `https://raw.githubusercontent.com/${repo}/${branch}/${encodeRepoPath(repoPath)}`
}

export function getGithubBlobUrl(
  repoPath: string,
  repo: string = DEFAULT_LIBS_REPO,
  branch: string = DEFAULT_LIBS_BRANCH
): string {
  if (isAbsoluteUrl(repoPath)) return repoPath
  return `https://github.com/${repo}/blob/${branch}/${encodeRepoPath(repoPath)}`
}

function resolveLibraryFile(rawPath: string, repo: string, branch: string): LibraryFile {
  const cleaned = rawPath.replace(/^\.\//, '')
  const fileName = cleaned.split('/').pop() || cleaned
  return {
    path: cleaned,
    relativePath: fileName,
    rawUrl: getRawFileUrl(cleaned, repo, branch),
    githubUrl: getGithubBlobUrl(cleaned, repo, branch),
  }
}

function buildLibrariesFromManifest(manifest: LibrariesManifest): FiguraLibrary[] {
  const defaultRepo = manifest.defaultRepo || DEFAULT_LIBS_REPO
  const defaultBranch = manifest.defaultBranch || DEFAULT_LIBS_BRANCH

  return manifest.libraries.map((entry) => {
    const repo = entry.repo || defaultRepo
    const branch = entry.branch || defaultBranch
    const files = (entry.files || []).map((f) => resolveLibraryFile(f, repo, branch))
    const primaryLua = files.find((f) => f.relativePath.toLowerCase().endsWith('.lua')) || files[0] || null

    const docs: LibraryDocTab[] = (entry.docs || []).map((doc) => ({
      id: doc.id,
      label: doc.label,
      path: isAbsoluteUrl(doc.path) ? doc.path.split('/').pop() || doc.label : doc.path,
      rawUrl: getRawFileUrl(doc.path, repo, branch),
    }))

    const readmeUrl = docs[0]?.rawUrl || (entry.readme ? getRawFileUrl(entry.readme, repo, branch) : null)
    const readmeLabel =
      docs[0]?.path ||
      (entry.readme
        ? isAbsoluteUrl(entry.readme)
          ? entry.readme.split('/').pop() || 'README.md'
          : entry.readme
        : null)

    const previewImage = entry.icon ? getRawFileUrl(entry.icon, repo, branch) : null
    const githubUrl =
      entry.githubUrl ||
      (primaryLua ? primaryLua.githubUrl : `https://github.com/${repo}/tree/${branch}`)

    const luaFileCount = files.filter((f) => f.relativePath.toLowerCase().endsWith('.lua')).length
    const hasBlockbench = files.some((f) => f.relativePath.toLowerCase().endsWith('.bbmodel'))
    const hasDemoAvatar = files.some((f) => f.relativePath.toLowerCase().endsWith('avatar.json'))

    const tags = entry.tags && entry.tags.length > 0 ? [...entry.tags] : ['Lua']
    if (readmeUrl && !tags.includes('Docs')) tags.push('Docs')

    return {
      id: entry.id,
      name: entry.name,
      version: entry.version || null,
      badge: entry.badge || null,
      featured: Boolean(entry.featured),
      description: entry.description || '',
      license: entry.license || null,
      repo,
      branch,
      files,
      docs,
      dependencies: entry.dependencies || [],
      readmePath: readmeLabel,
      readmeUrl,
      primaryLuaPath: primaryLua?.path || null,
      primaryLuaUrl: primaryLua?.rawUrl || null,
      previewImage,
      templateUrl: entry.templateUrl || null,
      githubUrl,
      luaFileCount,
      hasBlockbench,
      hasDemoAvatar,
      tags,
    }
  })
}

let memoryLibraries: FiguraLibrary[] | null = null

async function fetchManifestFromUrl(url: string): Promise<LibrariesManifest | null> {
  try {
    const response = await fetch(url, { cache: 'no-cache' })
    if (!response.ok) return null
    const data = (await response.json()) as LibrariesManifest
    if (!data || !Array.isArray(data.libraries)) return null
    return data
  } catch {
    return null
  }
}

export async function fetchFiguraLibraries(): Promise<{ libraries: FiguraLibrary[]; fromFallback: boolean }> {
  if (memoryLibraries) {
    return { libraries: memoryLibraries, fromFallback: false }
  }

  // In local dev, read local public/libraries/manifest.json first so edits preview immediately before committing.
  // In production, fetch via CDN (raw.githubusercontent.com / jsDelivr) so updates go live on commit without rebuilding.
  const candidateUrls = import.meta.env.DEV
    ? ['/libraries/manifest.json', ...MANIFEST_CDN_URLS]
    : [...MANIFEST_CDN_URLS, '/libraries/manifest.json']

  if (!import.meta.env.DEV) {
    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY)
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as { ts: number; manifest: LibrariesManifest }
        if (Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.manifest?.libraries)) {
          const libs = buildLibrariesFromManifest(parsed.manifest)
          memoryLibraries = libs
          return { libraries: libs, fromFallback: false }
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  for (const url of candidateUrls) {
    const manifest = await fetchManifestFromUrl(url)
    if (manifest) {
      const libs = buildLibrariesFromManifest(manifest)
      memoryLibraries = libs

      if (!import.meta.env.DEV) {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), manifest }))
        } catch {
          // Ignore storage quota errors
        }
      }

      return { libraries: libs, fromFallback: url === '/libraries/manifest.json' && !import.meta.env.DEV }
    }
  }

  return { libraries: [], fromFallback: true }
}

const readmeCache = new Map<string, string>()

function rewriteRelativeMarkdownUrls(markdown: string, readmeUrl: string): string {
  const baseUrl = readmeUrl.slice(0, readmeUrl.lastIndexOf('/') + 1)

  return markdown.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (full, alt: string, rawTarget: string) => {
    const target = rawTarget.trim()
    if (/^(https?:|data:|#|mailto:)/i.test(target)) {
      return full
    }
    const cleaned = target.replace(/^\.\//, '')
    return `![${alt}](${baseUrl}${encodeRepoPath(cleaned)})`
  })
}

export async function fetchLibraryReadme(
  lib: FiguraLibrary,
  docUrl?: string | null
): Promise<{ content: string; isGeneratedFallback: boolean }> {
  const targetUrl = docUrl || lib.readmeUrl
  if (targetUrl) {
    const cached = readmeCache.get(targetUrl)
    if (cached !== undefined) {
      return { content: cached, isGeneratedFallback: false }
    }

    const res = await fetch(targetUrl)
    if (!res.ok) {
      throw new Error(`Failed to fetch README (${res.status})`)
    }
    const rawText = await res.text()
    const processed = rewriteRelativeMarkdownUrls(rawText, targetUrl)
    readmeCache.set(targetUrl, processed)
    return { content: processed, isGeneratedFallback: false }
  }

  if (lib.primaryLuaUrl) {
    const cacheKey = `__lua__:${lib.primaryLuaUrl}`
    const cached = readmeCache.get(cacheKey)
    if (cached !== undefined) {
      return { content: cached, isGeneratedFallback: true }
    }

    const res = await fetch(lib.primaryLuaUrl)
    if (res.ok) {
      const luaSource = await res.text()
      const fileName = lib.primaryLuaPath?.split('/').pop() || `${lib.name}.lua`
      const preview = [
        `> This library doesn't have a \`README.md\` yet. Here's a preview of \`${fileName}\`:`,
        '',
        '```lua',
        luaSource.trimEnd(),
        '```',
      ].join('\n')
      readmeCache.set(cacheKey, preview)
      return { content: preview, isGeneratedFallback: true }
    }
  }

  return {
    content: '> No `README.md` found for this library. Use the GitHub or Download buttons above to inspect the files.',
    isGeneratedFallback: true,
  }
}

export function resolveLibraryDependencies(
  lib: FiguraLibrary | null,
  allLibraries: FiguraLibrary[]
): FiguraLibrary[] {
  if (!lib || !lib.dependencies.length || !allLibraries.length) return []

  const lookup = new Map<string, FiguraLibrary>()
  for (const item of allLibraries) {
    lookup.set(item.id.toLowerCase(), item)
    lookup.set(item.name.toLowerCase(), item)
  }

  const visited = new Set<string>([lib.id.toLowerCase()])
  const resolved: FiguraLibrary[] = []

  const walk = (depKeys: string[]) => {
    for (const rawKey of depKeys) {
      const match = lookup.get(rawKey.trim().toLowerCase())
      if (!match) continue
      const key = match.id.toLowerCase()
      if (visited.has(key)) continue
      visited.add(key)
      resolved.push(match)
      if (match.dependencies.length > 0) {
        walk(match.dependencies)
      }
    }
  }

  walk(lib.dependencies)
  return resolved
}

export async function downloadLibraryBundle(
  lib: FiguraLibrary,
  deps: FiguraLibrary[],
  onProgress?: (loaded: number, total: number) => void
): Promise<void> {
  const seenUrls = new Set<string>()
  const allFiles: LibraryFile[] = []

  for (const item of [lib, ...deps]) {
    for (const file of item.files) {
      if (seenUrls.has(file.rawUrl)) continue
      seenUrls.add(file.rawUrl)
      allFiles.push(file)
    }
  }

  const total = allFiles.length
  if (total === 0) return

  let completed = 0
  onProgress?.(0, total)

  const entries: ZipEntry[] = await Promise.all(
    allFiles.map(async (file) => {
      const res = await fetch(file.rawUrl)
      if (!res.ok) {
        throw new Error(`Failed to fetch ${file.relativePath} (${res.status})`)
      }
      const buffer = await res.arrayBuffer()
      completed += 1
      onProgress?.(completed, total)
      return {
        name: file.relativePath,
        data: new Uint8Array(buffer),
      }
    })
  )

  const zipBlob = createZipBlob(entries)
  const safeZipName = `${lib.name.replace(/[^\w.-]+/g, '_')}_with_deps.zip`
  triggerBlobDownload(zipBlob, safeZipName)
}

export async function downloadLibrary(
  lib: FiguraLibrary,
  onProgress?: (loaded: number, total: number) => void
): Promise<void> {
  const total = lib.files.length
  if (total === 0) return

  if (total === 1) {
    const file = lib.files[0]
    onProgress?.(0, 1)
    const res = await fetch(file.rawUrl)
    if (!res.ok) throw new Error(`Failed to download ${file.relativePath}`)
    const blob = await res.blob()
    onProgress?.(1, 1)
    const fileName = file.relativePath.split('/').pop() || `${lib.name}.lua`
    triggerBlobDownload(blob, fileName)
    return
  }

  let completed = 0
  onProgress?.(0, total)

  const entries: ZipEntry[] = await Promise.all(
    lib.files.map(async (file) => {
      const res = await fetch(file.rawUrl)
      if (!res.ok) {
        throw new Error(`Failed to fetch ${file.relativePath} (${res.status})`)
      }
      const buffer = await res.arrayBuffer()
      completed += 1
      onProgress?.(completed, total)
      return {
        name: `${lib.name}/${file.relativePath}`,
        data: new Uint8Array(buffer),
      }
    })
  )

  const zipBlob = createZipBlob(entries)
  const safeZipName = `${lib.name.replace(/[^\w.-]+/g, '_')}.zip`
  triggerBlobDownload(zipBlob, safeZipName)
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
