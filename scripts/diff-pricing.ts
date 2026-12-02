/**
 * Markdown summary of catalog changes between a git ref and the working tree.
 *
 *   npm run pricing:diff                 # vs HEAD
 *   npm run pricing:diff -- origin/main  # vs another ref
 *
 * Used for refresh PR descriptions and the docs/pricing-*.md review notes.
 */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as current from '../src/data/pricing.ts'

type Row = Record<string, unknown> & { id: string; provider: string; name: string }
type Catalog = { PRICING_AS_OF: string; LLM_MODELS: Row[]; STT_MODELS: Row[]; TTS_MODELS: Row[] }

const ref = process.argv[2] ?? 'HEAD'
const source = execFileSync('git', ['show', `${ref}:src/data/pricing.ts`], { encoding: 'utf8' })
const dir = mkdtempSync(join(tmpdir(), 'pricing-diff-'))
let before: Catalog
try {
  const file = join(dir, 'pricing.ts')
  writeFileSync(file, source)
  before = (await import(pathToFileURL(file).href)) as Catalog
} finally {
  rmSync(dir, { recursive: true, force: true })
}
const after = current as unknown as Catalog

const CATEGORIES = [
  { key: 'LLM_MODELS', label: 'LLM', prices: ['inputPerM', 'outputPerM', 'cachedInputPerM'] },
  { key: 'STT_MODELS', label: 'STT', prices: ['perMinute'] },
  { key: 'TTS_MODELS', label: 'TTS', prices: ['per1kChars'] },
] as const

const fmt = (v: unknown) => (v === undefined ? '—' : String(v))
const priceOf = (r: Row, fields: readonly string[]) => fields.filter((f) => r[f] !== undefined).map((f) => `${f}=${r[f]}`).join(', ')

const added: string[] = []
const removed: string[] = []
const priced: string[] = []
const other: string[] = []

for (const c of CATEGORIES) {
  const old = new Map(before[c.key].map((r) => [r.id, r]))
  const now = new Map(after[c.key].map((r) => [r.id, r]))
  for (const [id, r] of now) {
    const o = old.get(id)
    if (!o) {
      added.push(`| ${c.label} | \`${id}\` | ${r.provider} | ${r.name} | ${priceOf(r, c.prices)}${r.retiresOn ? ` · retires ${r.retiresOn}` : ''} |`)
      continue
    }
    for (const f of c.prices) {
      if (o[f] === r[f]) continue
      const a = o[f] as number | undefined
      const b = r[f] as number | undefined
      const pct = a && b ? ((b - a) / a) * 100 : undefined
      const flag = pct !== undefined && Math.abs(pct) >= 50 ? ' ⚠️' : ''
      priced.push(`| ${c.label} | \`${id}\` | ${f} | ${fmt(a)} | ${fmt(b)} | ${pct === undefined ? '—' : `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`}${flag} |`)
    }
    const changed = ['name', 'provider', 'preview', 'retiresOn', 'sourceUrl', 'notes'].filter((f) => o[f] !== r[f])
    if (changed.length) {
      const detail = changed.map((f) => (f === 'notes' ? 'notes' : `${f}: ${fmt(o[f])} → ${fmt(r[f])}`)).join('; ')
      other.push(`| ${c.label} | \`${id}\` | ${detail} |`)
    }
  }
  for (const [id, o] of old) {
    if (!now.has(id)) removed.push(`| ${c.label} | \`${id}\` | ${o.provider} | ${o.name} |`)
  }
}

const counts = (k: Catalog) => `${k.LLM_MODELS.length} LLM / ${k.STT_MODELS.length} STT / ${k.TTS_MODELS.length} TTS`
const out = [
  `### Catalog diff vs \`${ref}\``,
  '',
  `As-of ${before.PRICING_AS_OF} → ${after.PRICING_AS_OF} · ${counts(before)} → ${counts(after)} · ${added.length} added, ${removed.length} removed, ${priced.length} price changes, ${other.length} rows with other edits`,
]
const section = (title: string, header: string, rows: string[]) => {
  if (!rows.length) return
  const cols = header.split('|').length - 2
  out.push('', `#### ${title} (${rows.length})`, '', header, `|${' --- |'.repeat(cols)}`, ...rows)
}
section('Price changes', '| Cat | ID | Field | Old | New | Change |', priced)
section('Added', '| Cat | ID | Provider | Name | Price |', added)
section('Removed', '| Cat | ID | Provider | Name |', removed)
section('Other edits', '| Cat | ID | Fields |', other)
if (priced.some((r) => r.includes('⚠️'))) out.push('', '⚠️ = price moved by 50% or more; double-check the source.')
console.log(out.join('\n'))
