// Pulls the SixEyes docs, status table and BOM from the studiosanka/sixeyes repo.
//
//   pnpm sync                run it by hand; fail loudly
//   pnpm build               runs it with --soft: if GitHub is unreachable, keep the committed copies
//   node scripts/sync-sixeyes.mjs --from ../sixeyes   read from a local clone instead of GitHub
//
// Writes:
//   src/content/guides/*.md   the build guides (links rewritten, H1 moved to frontmatter)
//   src/data/status.json      the README status table
//   src/data/bom.json         the LCSC BOM as rows + totals
// All three are committed, so the site always builds even offline.

import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = 'studiosanka/sixeyes'
const BRANCH = 'main'
const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}`
const BLOB = `https://github.com/${REPO}/blob/${BRANCH}`
const TREE = `https://github.com/${REPO}/tree/${BRANCH}`

// repo doc file -> build-guide slug. The slug is what shows up in /sixeyes/build/<slug>.
// Keep in sync with `stages` in src/data/sixeyes.ts.
const GUIDES = [
  { file: '01-overview.md', slug: 'overview' },
  { file: '02-parts-and-bom.md', slug: 'order' },
  { file: '03-print-the-mechanics.md', slug: 'print' },
  { file: '04-build-the-pcb.md', slug: 'solder' },
  { file: '05-flash-the-firmware.md', slug: 'flash' },
  { file: '06-assemble-and-test.md', slug: 'assemble' },
]
const BOM_DIR = 'hardware/pcb/bom'
const BOM_NAME = /^v(\d+(?:\.\d+)*)_BOM_LCSC\.csv$/ // e.g. v1.3_BOM_LCSC.csv; the newest version wins, so a board revision never breaks the link

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const soft = args.includes('--soft')
const fromIdx = args.indexOf('--from')
const localDir = fromIdx >= 0 ? path.resolve(args[fromIdx + 1]) : null

async function read(repoPath) {
  if (localDir) return readFile(path.join(localDir, repoPath), 'utf8')
  const res = await fetch(`${RAW}/${repoPath}`)
  if (!res.ok) throw new Error(`${res.status} fetching ${repoPath}`)
  return res.text()
}

// Resolve a link found in docs/<file> to something that works on the website.
function rewriteTarget(target) {
  if (/^(https?:|mailto:|#)/.test(target)) return target
  const [pathPart, hash = ''] = target.split('#')
  const suffix = hash ? `#${hash}` : ''
  const resolved = path.posix.normalize(path.posix.join('docs', pathPart))
  const guide = GUIDES.find((g) => resolved === `docs/${g.file}`)
  if (guide) return `/sixeyes/build/${guide.slug}${suffix}`
  if (resolved === 'docs/README.md') return `/sixeyes/build${suffix}`
  if (/\.(png|jpe?g|gif|svg|webp)$/i.test(resolved)) return `${RAW}/${resolved}`
  const isDir = resolved.endsWith('/') || !path.posix.extname(resolved)
  return `${isDir ? TREE : BLOB}/${resolved.replace(/\/$/, '')}${suffix}`
}

function rewriteLinks(md) {
  // [text](target) and ![alt](target); targets with spaces or parentheses are not used in the docs.
  md = md.replace(/(!?\[[^\]]*\])\(([^)\s]+)\)/g, (_, label, target) => `${label}(${rewriteTarget(target)})`)
  // HTML <img src="..."> (used in image tables)
  return md.replace(/(<img[^>]*?\ssrc=)"([^"]+)"/g, (_, pre, target) => `${pre}"${rewriteTarget(target)}"`)
}

async function syncGuides() {
  const outDir = path.join(root, 'src/content/guides')
  await mkdir(outDir, { recursive: true })
  for (const g of GUIDES) {
    const raw = await read(`docs/${g.file}`)
    const h1 = raw.match(/^#\s+(.+)$/m)
    const title = (h1 ? h1[1] : g.slug).replace(/^\d+\.\s*/, '').trim()
    const statusLine = raw.match(/\*\*Status:\s*([^*]+?)\*\*/i)
    const status = statusLine ? statusLine[1].replace(/\.$/, '').trim() : ''
    const body = rewriteLinks(raw.replace(/^#\s+.+\n+/, '')).trim()
    const front = [
      '---',
      `title: ${JSON.stringify(title)}`,
      `slug: ${g.slug}`,
      `status: ${JSON.stringify(status)}`,
      `source: ${JSON.stringify(`${BLOB}/docs/${g.file}`)}`,
      '---',
      '',
    ].join('\n')
    const banner =
      '<!-- AUTO-SYNCED from the SixEyes repo by scripts/sync-sixeyes.mjs. Edit the doc in the repo, not here. -->\n\n'
    await writeFile(path.join(outDir, `${g.file}`), front + banner + body + '\n')
  }
  console.log(`guides: ${GUIDES.length} written`)
}

async function syncStatus() {
  const readme = await read('README.md')
  const section = readme.split(/^## Status\s*$/m)[1]?.split(/^## /m)[0] ?? ''
  const rows = section
    .split('\n')
    .filter((l) => l.startsWith('|') && !/^\|\s*(Part|---)/.test(l))
    .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()))
    .filter((c) => c.length >= 2)
    .map(([part, state]) => ({
      part: part.replace(/`/g, ''),
      level: state.includes('✅') ? 'done' : state.includes('🚧') ? 'wip' : 'todo',
      note: state.replace(/[✅🚧⬜]\s*/gu, '').trim(),
    }))
  if (!rows.length) throw new Error('could not find the README status table')
  await writeFile(
    path.join(root, 'src/data/status.json'),
    JSON.stringify({ syncedFrom: `${BLOB}/README.md#status`, rows }, null, 2) + '\n',
  )
  console.log(`status: ${rows.length} rows`)
}

// Minimal CSV parser (handles quoted fields with commas).
function parseCsv(text) {
  const rows = []
  let row = [], field = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++ }
      else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') { row.push(field); field = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(field); field = ''
      if (row.some((x) => x !== '')) rows.push(row)
      row = []
    } else field += c
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  return rows
}

/** Finds the newest LCSC BOM in the repo: { path, version } (version like "v1.3"). */
async function findBom() {
  let names
  if (localDir) names = await readdir(path.join(localDir, BOM_DIR))
  else {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'studio-sanka-website' }
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${BOM_DIR}?ref=${BRANCH}`, { headers })
    if (!res.ok) throw new Error(`${res.status} listing ${BOM_DIR}`)
    names = (await res.json()).map((f) => f.name)
  }
  const key = (n) => BOM_NAME.exec(n)[1].split('.').map(Number)
  const newer = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] ?? 0) - (b[i] ?? 0); if (d) return d } return 0 }
  const best = names.filter((n) => BOM_NAME.test(n)).sort((a, b) => newer(key(b), key(a)))[0]
  if (!best) throw new Error(`no vX_BOM_LCSC.csv in ${BOM_DIR}`)
  return { path: `${BOM_DIR}/${best}`, version: `v${BOM_NAME.exec(best)[1]}` }
}

async function syncBom() {
  const { path: BOM_PATH, version } = await findBom()
  const csv = await read(BOM_PATH)
  const [header, ...body] = parseCsv(csv)
  const idx = (name) => header.findIndex((h) => h.toLowerCase().startsWith(name))
  const iLcsc = idx('lcsc'), iQty = idx('quantity'), iUnit = idx('unit price'), iComment = idx('comment')
  const lines = body.map((r) => ({
    lcsc: r[iLcsc],
    qty: Number(r[iQty]),
    unitUsd: Number(r[iUnit]),
    comment: r[iComment],
  }))
  const totalUsd = lines.reduce((s, l) => s + l.qty * l.unitUsd, 0)
  const data = {
    syncedFrom: `${BLOB}/${BOM_PATH}`,
    rawUrl: `${RAW}/${BOM_PATH}`,
    version,
    bytes: Buffer.byteLength(csv),
    lineCount: lines.length,
    partCount: lines.reduce((s, l) => s + l.qty, 0),
    totalUsd: Math.round(totalUsd * 100) / 100,
    lines,
  }
  await writeFile(path.join(root, 'src/data/bom.json'), JSON.stringify(data, null, 2) + '\n')
  console.log(`bom: ${lines.length} lines, US$${data.totalUsd}`)
}

try {
  await syncGuides()
  await syncStatus()
  await syncBom()
} catch (err) {
  if (soft) {
    console.warn(`[sync] skipped (${err.message}). Using the committed copies.`)
  } else {
    console.error(err)
    process.exit(1)
  }
}
