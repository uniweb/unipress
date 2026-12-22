/**
 * A foundation given by URL is downloaded whole: its entry and every chunk the entry reaches, the
 * chunks its formats load on demand included. 1.1.50 missed those when Vite 8 began writing a
 * dynamic import in backticks, so a document compiled with a published foundation failed with
 * "Cannot find module './typst-….js'".
 */
import { existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchFoundationToCache, getFoundationCacheDir, relativeImportsOf } from '../src/foundation-fetch.js'

describe('the imports a chunk names', () => {
  it('are its static imports, in either quote', () => {
    expect(relativeImportsOf(`import{a as t}from"./core-Dx.js";import "./side.js";export*from'./more.js'`))
      .toEqual(['./core-Dx.js', './side.js', './more.js'])
  })

  it('are its dynamic imports, backticks included, as Vite 8 writes them', () => {
    expect(relativeImportsOf('load:()=>import(`./typst-DO.js`),b:()=>import("./epub-C7.js"),c:()=>import( \'./x.mjs\' )'))
      .toEqual(['./typst-DO.js', './epub-C7.js', './x.mjs'])
  })

  it('leave out a template with a substitution, which names no one file', () => {
    expect(relativeImportsOf('import(`./locale-${name}.js`)')).toEqual([])
  })

  it('leave out a string that only looks like a path', () => {
    expect(relativeImportsOf('const hint = "./not-an-import.js"; path.join(`./also-not.js`)')).toEqual([])
  })

  it('need the quote that opened them to close them', () => {
    expect(relativeImportsOf('import(`./a.js")')).toEqual([])
  })
})

describe('a foundation downloaded by URL', () => {
  let cache
  beforeEach(() => {
    cache = mkdtempSync(join(tmpdir(), 'unipress-fetch-'))
    vi.stubEnv('UNIPRESS_CACHE_DIR', cache)
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    rmSync(cache, { recursive: true, force: true })
  })

  const served = {
    'entry.js': 'import{a}from"./core.js";export const formats={typst:{load:()=>import(`./typst.js`)}}',
    'core.js': 'export const a=1',
    'typst.js': 'import{b}from"./chunks/typst-render.js";export default b',
    'chunks/typst-render.js': 'import{a}from"../core.js";export const b=a',
  }
  const url = 'https://foundations.example/book/1.0.0/entry.js'

  function serve(files = served) {
    const asked = []
    vi.stubGlobal('fetch', async (address) => {
      const rel = String(address).replace('https://foundations.example/book/1.0.0/', '')
      asked.push(rel)
      return rel in files
        ? new Response(files[rel], { status: 200 })
        : new Response('not found', { status: 404, statusText: 'Not Found' })
    })
    return asked
  }

  const cached = () => {
    const dir = getFoundationCacheDir(url)
    return Object.keys(served).filter((rel) => existsSync(join(dir, rel)))
  }

  it('takes every chunk the entry reaches, the ones loaded on demand included', async () => {
    serve()
    const entry = await fetchFoundationToCache(url)
    expect(entry).toBe(join(getFoundationCacheDir(url), 'entry.js'))
    expect(cached().sort()).toEqual(Object.keys(served).sort())
  })

  it('completes a cache an older unipress left without its on-demand chunks', async () => {
    const dir = getFoundationCacheDir(url)
    for (const rel of ['entry.js', 'core.js']) {
      mkdirSync(join(dir, rel, '..'), { recursive: true })
      writeFileSync(join(dir, rel), served[rel])
    }
    const asked = serve()
    await fetchFoundationToCache(url)
    expect(asked.sort()).toEqual(['chunks/typst-render.js', 'typst.js'])
    expect(cached().sort()).toEqual(Object.keys(served).sort())
  })

  it('asks the network for nothing when the cache is whole', async () => {
    serve()
    await fetchFoundationToCache(url)
    vi.stubGlobal('fetch', async () => { throw new Error('offline') })
    await expect(fetchFoundationToCache(url)).resolves.toBe(join(getFoundationCacheDir(url), 'entry.js'))
  })

  it('says which chunk the host does not serve', async () => {
    const { 'typst.js': _, ...missing } = served
    serve(missing)
    await expect(fetchFoundationToCache(url)).rejects.toThrow(/404 Not Found\): https:\/\/foundations\.example\/book\/1\.0\.0\/typst\.js/)
  })
})

// What the fetch reads is what the bundler writes, so walk each foundation as this checkout builds
// it. CI builds the foundations before the unit tests; a checkout without a build skips this.
const foundationsDir = fileURLToPath(new URL('../foundations/', import.meta.url))
const built = readdirSync(foundationsDir).filter((name) => existsSync(join(foundationsDir, name, 'dist', 'entry.js')))

describe.skipIf(built.length === 0)('each foundation as this checkout builds it', () => {
  let cache, server, base
  beforeEach(async () => {
    cache = mkdtempSync(join(tmpdir(), 'unipress-fetch-built-'))
    vi.stubEnv('UNIPRESS_CACHE_DIR', cache)
    server = createServer((req, res) => {
      const file = join(foundationsDir, decodeURIComponent(new URL(req.url, 'http://x').pathname))
      if (!file.startsWith(foundationsDir) || !existsSync(file)) return res.writeHead(404).end()
      res.writeHead(200, { 'content-type': 'text/javascript' }).end(readFileSync(file))
    })
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
    base = `http://127.0.0.1:${server.address().port}`
  })
  afterEach(async () => {
    vi.unstubAllEnvs()
    await new Promise((resolve) => server.close(resolve))
    rmSync(cache, { recursive: true, force: true })
  })

  it.each(built)('%s downloads with every chunk its build emitted', async (name) => {
    const url = `${base}/${name}/dist/entry.js`
    await fetchFoundationToCache(url)
    const dist = join(foundationsDir, name, 'dist')
    // entry-ssr.js is the same code as one file, for a host that renders at request time.
    const emitted = readdirSync(dist, { recursive: true })
      .filter((rel) => /\.(?:js|mjs|cjs)$/.test(rel) && rel !== 'entry-ssr.js' && !rel.startsWith('meta'))
    const dir = getFoundationCacheDir(url)
    expect(emitted.filter((rel) => !existsSync(join(dir, rel)))).toEqual([])
  })
})
