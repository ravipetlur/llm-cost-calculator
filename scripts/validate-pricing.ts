/**
 * Sanity-checks the price catalog in src/data/pricing.ts.
 *
 *   npm run pricing:validate               # errors fail, warnings are printed
 *   npm run pricing:validate -- --strict   # warnings fail too (use after a refresh)
 *   npm run pricing:validate -- --today=2027-01-01
 *
 * Errors are data that is wrong on its face (duplicate ids, unit slips, bad
 * dates). Warnings are data that has gone stale: shutdown dates that have
 * passed, promotions that have ended, notes that disagree with retiresOn.
 */
import { DEFAULT_SELECTION, LLM_MODELS, PRICING_AS_OF, STT_MODELS, TTS_MODELS } from '../src/data/pricing.ts'
import type { ModelBase } from '../src/types.ts'

const args = process.argv.slice(2)
const strict = args.includes('--strict')
const today = args.find((a) => a.startsWith('--today='))?.slice('--today='.length) ?? new Date().toISOString().slice(0, 10)

const errors: string[] = []
const warnings: string[] = []

const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const isDate = (s: string) => DATE_RE.test(s) && !Number.isNaN(Date.parse(s + 'T00:00:00Z'))

/** Upper bounds that catch unit slips (e.g. $/1M chars entered as $/1k chars). */
const MAX = { tokenPerM: 1000, perMinute: 0.5, per1kChars: 1 }

type Category = 'llm' | 'stt' | 'tts'

function checkPrice(where: string, field: string, v: unknown, max: number, optional = false) {
  if (v === undefined && optional) return
  if (typeof v !== 'number' || !Number.isFinite(v)) return errors.push(`${where}: ${field} must be a finite number (got ${String(v)})`)
  if (v < 0 || (!optional && v === 0)) return errors.push(`${where}: ${field} must be > 0 (got ${v})`)
  if (v > max) errors.push(`${where}: ${field} = ${v} exceeds ${max} — likely a unit error`)
}

function checkCommon(cat: Category, rows: ModelBase[]) {
  const ids = new Set<string>()
  const names = new Map<string, string>()
  for (const m of rows) {
    const where = `${cat}:${m.id}`
    if (!ID_RE.test(m.id)) errors.push(`${where}: id must be lowercase-hyphenated`)
    if (ids.has(m.id)) errors.push(`${where}: duplicate id`)
    ids.add(m.id)
    if (!m.provider?.trim()) errors.push(`${where}: missing provider`)
    if (!m.name?.trim()) errors.push(`${where}: missing name`)
    if (!m.sourceUrl?.startsWith('https://')) errors.push(`${where}: sourceUrl must be an https:// provider link`)
    if (m.preview !== undefined && typeof m.preview !== 'boolean') errors.push(`${where}: preview must be boolean`)

    const key = `${m.provider}|${m.name}`.toLowerCase()
    if (names.has(key)) warnings.push(`${where}: same provider+name as ${names.get(key)}`)
    names.set(key, m.id)

    if (m.retiresOn !== undefined) {
      if (!isDate(m.retiresOn)) errors.push(`${where}: retiresOn must be YYYY-MM-DD (got ${m.retiresOn})`)
      else if (m.retiresOn <= today) warnings.push(`${where}: retired on ${m.retiresOn} — remove the row`)
    }

    const notes = m.notes ?? ''
    const shutdown = notes.match(/(?:shutdown|retire[sd]?|retirement|deprecat\w*)\D{0,20}(\d{4}-\d{2}-\d{2})/i)
    if (shutdown && m.retiresOn !== shutdown[1]) {
      warnings.push(`${where}: notes mention shutdown ${shutdown[1]} but retiresOn is ${m.retiresOn ?? 'unset'}`)
    }
    for (const promo of notes.matchAll(/(?:through|until)(?: at least)? (\d{4}-\d{2}-\d{2})/gi)) {
      if (promo[1] < today) warnings.push(`${where}: notes say a rate applies through ${promo[1]}, which has passed — re-check the price`)
    }
  }
  return ids
}

const llmIds = checkCommon('llm', LLM_MODELS)
for (const m of LLM_MODELS) {
  const where = `llm:${m.id}`
  checkPrice(where, 'inputPerM', m.inputPerM, MAX.tokenPerM)
  checkPrice(where, 'outputPerM', m.outputPerM, MAX.tokenPerM)
  checkPrice(where, 'cachedInputPerM', m.cachedInputPerM, MAX.tokenPerM, true)
  if (m.cachedInputPerM !== undefined && m.cachedInputPerM > m.inputPerM) {
    errors.push(`${where}: cachedInputPerM (${m.cachedInputPerM}) is above inputPerM (${m.inputPerM})`)
  }
}

const sttIds = checkCommon('stt', STT_MODELS)
for (const m of STT_MODELS) checkPrice(`stt:${m.id}`, 'perMinute', m.perMinute, MAX.perMinute)

const ttsIds = checkCommon('tts', TTS_MODELS)
for (const m of TTS_MODELS) checkPrice(`tts:${m.id}`, 'per1kChars', m.per1kChars, MAX.per1kChars)

if (!isDate(PRICING_AS_OF)) errors.push(`PRICING_AS_OF must be YYYY-MM-DD (got ${PRICING_AS_OF})`)
else if (PRICING_AS_OF > today) errors.push(`PRICING_AS_OF ${PRICING_AS_OF} is in the future`)

const defaults: [string, string, Set<string>, ModelBase[]][] = [
  ['llmId', DEFAULT_SELECTION.llmId, llmIds, LLM_MODELS],
  ['sttId', DEFAULT_SELECTION.sttId, sttIds, STT_MODELS],
  ['ttsId', DEFAULT_SELECTION.ttsId, ttsIds, TTS_MODELS],
]
for (const [key, id, ids, rows] of defaults) {
  if (!ids.has(id)) errors.push(`DEFAULT_SELECTION.${key}: '${id}' is not in the catalog`)
  else if (rows.find((m) => m.id === id)?.retiresOn) errors.push(`DEFAULT_SELECTION.${key}: '${id}' has a shutdown date — pick a model without one`)
}

const total = LLM_MODELS.length + STT_MODELS.length + TTS_MODELS.length
console.log(`Catalog as of ${PRICING_AS_OF}: ${LLM_MODELS.length} LLM, ${STT_MODELS.length} STT, ${TTS_MODELS.length} TTS (${total} total); checked against ${today}`)
for (const w of warnings) console.log(`  warn   ${w}`)
for (const e of errors) console.log(`  ERROR  ${e}`)

const failed = errors.length > 0 || (strict && warnings.length > 0)
console.log(failed ? `FAILED: ${errors.length} error(s), ${warnings.length} warning(s)${strict ? ' (strict)' : ''}` : `OK: ${warnings.length} warning(s)`)
process.exit(failed ? 1 : 0)
