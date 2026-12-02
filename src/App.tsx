import { useEffect, useState } from 'react'
import { AssumptionsCard } from './components/AssumptionsCard'
import { ConfigPanel } from './components/ConfigPanel'
import { Results } from './components/Results'
import { SettingsPane } from './components/SettingsPane'
import { UseCaseStrip } from './components/UseCaseStrip'
import { DEFAULT_SELECTION, LLM_MODELS, PRICING_AS_OF, STT_MODELS, TTS_MODELS } from './data/pricing'
import { calculate } from './lib/calc'
import { isAvailable } from './lib/lifecycle'
import { buildShareUrl } from './lib/share'
import { useStoredState } from './lib/store'
import type { PriceOverrides } from './types'
import { DEFAULT_ASSUMPTIONS, EMPTY_OVERRIDES } from './types'

export default function App() {
  const [selection, setSelection] = useStoredState('selection', DEFAULT_SELECTION)
  const [assumptions, setAssumptions] = useStoredState('assumptions', DEFAULT_ASSUMPTIONS)
  const [overrides, setOverrides] = useStoredState<PriceOverrides>('overrides', EMPTY_OVERRIDES)
  const [usdInr, setUsdInr] = useStoredState('usdInr', 95.3)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // migrate the stale pre-July-2026 default FX rate; only touches the old default, not custom values
  useEffect(() => {
    if (usdInr === 88) setUsdInr(95.3)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // drop models past their shutdown date, then apply price overrides on top of list prices
  const llms = LLM_MODELS.filter((m) => isAvailable(m)).map((m) => ({ ...m, ...overrides.llm[m.id] }))
  const stts = STT_MODELS.filter((m) => isAvailable(m)).map((m) => ({ ...m, ...overrides.stt[m.id] }))
  const ttss = TTS_MODELS.filter((m) => isAvailable(m)).map((m) => ({ ...m, ...overrides.tts[m.id] }))

  // fall back to defaults if a stored id no longer exists (removed or retired) after a pricing update
  const llm = llms.find((m) => m.id === selection.llmId) ?? llms.find((m) => m.id === DEFAULT_SELECTION.llmId) ?? llms[0]
  const stt = stts.find((m) => m.id === selection.sttId) ?? stts.find((m) => m.id === DEFAULT_SELECTION.sttId) ?? stts[0]
  const tts = ttss.find((m) => m.id === selection.ttsId) ?? ttss.find((m) => m.id === DEFAULT_SELECTION.ttsId) ?? ttss[0]

  const breakdown = calculate(llm, stt, tts, assumptions)

  const share = async () => {
    const url = buildShareUrl({ llmId: llm.id, sttId: stt.id, ttsId: tts.id }, assumptions, usdInr, overrides)
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <div>
            <h1 className="text-lg font-bold tracking-tight">Voice AI Cost Calculator</h1>
            <p className="text-xs text-slate-400">
              Per-minute cost of a voice bot call · list prices as of {PRICING_AS_OF}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={share}
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium shadow-sm transition-colors ${
                copied
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {copied ? (
                <>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  Link copied
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
                    />
                  </svg>
                  Share
                </>
              )}
            </button>
            <button
              onClick={() => setSettingsOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.559.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.894.149c-.424.07-.764.383-.929.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.398.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894Z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
              Settings
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-4 px-6 py-6">
        <UseCaseStrip assumptions={assumptions} onAssumptions={setAssumptions} />
        <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
          <ConfigPanel
            llms={llms}
            stts={stts}
            ttss={ttss}
            llmId={llm.id}
            sttId={stt.id}
            ttsId={tts.id}
            onSelect={(kind, id) => setSelection({ ...selection, [kind]: id })}
            assumptions={assumptions}
            onAssumptions={setAssumptions}
          />
          <Results breakdown={breakdown} llm={llm} stt={stt} tts={tts} assumptions={assumptions} usdInr={usdInr} />
        </div>
        <AssumptionsCard assumptions={assumptions} onAssumptions={setAssumptions} />
      </main>

      <footer className="mx-auto max-w-7xl px-6 pb-8 text-[11px] text-slate-400">
        Estimates only. Defaults use public API rates, with subscription and token-based estimates where noted.
        Check model notes for discounts, shutdown dates and billing assumptions; use Settings for your contracted rates.
      </footer>

      <SettingsPane
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        overrides={overrides}
        onOverrides={setOverrides}
        usdInr={usdInr}
        onUsdInr={setUsdInr}
      />
    </div>
  )
}
