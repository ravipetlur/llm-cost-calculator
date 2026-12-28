# Pricing changelog

Newest first. Each entry records one catalog refresh: what changed, the provider evidence for it, what could not be verified, and the shutdown and promotion dates coming up. The rules every refresh follows are in [pricing-methodology.md](pricing-methodology.md). Entries before December 2026 are in [pricing-2026-09-14.md](pricing-2026-09-14.md) and the git history.

## 2026-12-28

**Partial refresh: 0 repriced, 2 added, 0 removed.** Same network limits as the previous runs: only Anthropic and Google Cloud hosts were reachable through the agent proxy (all others returned proxy 403), so subagent fan-out was not useful and the reachable providers were checked directly. All other rows are unchanged and unverified. `PRICING_AS_OF` is deliberately not bumped.

### Added
- Anthropic `Claude Opus 5.6` (`anthropic-claude-opus-5-6`): $4 input / $20 output / $0.20 cache read per 1M. https://platform.claude.com/docs/en/about-claude/pricing ("Claude Opus 5.6 ... $4 / MTok $20 / MTok ... $0.20 / MTok")
- Anthropic `Claude Sonnet 5.6` (`anthropic-claude-sonnet-5-6`): $2 / $10 / $0.10 cache read per 1M. Same page.

### Verified, no change
- Anthropic: all 14 existing rows match https://platform.claude.com/docs/en/about-claude/pricing. Opus 4.5 `retiresOn` 2027-01-22 matches https://platform.claude.com/docs/en/about-claude/model-deprecations.
- Google Cloud Text-to-Speech (all 7 rows) and Speech-to-Text (Chirp v2 $0.016, dynamic batch $0.003, v1) match https://cloud.google.com/text-to-speech/pricing and https://cloud.google.com/speech-to-text/pricing.

### Unverified (official hosts unreachable)
- OpenAI, Google Gemini API, Mistral, Cerebras, Groq, Together, Fireworks, DeepInfra, Azure, Deepgram, ElevenLabs, Cartesia, Soniox, Sarvam: all rows. No new-model discovery was possible.

### Candidate providers / models
- Anthropic lists Claude Mythos 5.2 / 5.1 / 5 (limited availability), not in the catalog. Left for a product decision.

### Upcoming dates
- 2026-12-31: Mistral Codestral shutdown; DeepInfra phi-4 deprecation; Sarvam introductory pricing; Gemini 3.6/3.8 Flash and Flash-Lite TTS promos end (rates double 2027-01-01); Azure MAI-Transcribe-2 launch price
- 2027-01-06: OpenAI TTS-1 / TTS-1 HD / GPT-4o mini TTS shutdown; 2027-01-14: GPT-4.1 / 4o family shutdown
- 2027-01-22: Anthropic Opus 4.5 shutdown (replacements: Opus 5.6 or 5.5)
- 2027-02-13: Deepgram Nova-3/Flux PAYG promo end

## 2026-12-21

**Partial refresh: 3 rows removed, 0 repriced, 0 added.** Same network limits as the previous two runs: only Anthropic and Google Cloud hosts were reachable through the agent proxy. All other official hosts returned proxy 403, so those rows are unchanged and unverified. `PRICING_AS_OF` is deliberately not bumped.

### Verified, no change
- Anthropic: all 14 rows match https://platform.claude.com/docs/en/about-claude/pricing (Opus 4.5 `retiresOn` 2027-01-22 still applies).
- Google Cloud Speech-to-Text (Chirp 2/3, Chirp, v2 dynamic batch, v1 standard): match https://cloud.google.com/speech-to-text/pricing.
- Google Cloud Text-to-Speech (Chirp 3 HD, Instant custom, Studio, Neural2, Polyglot, WaveNet, Standard): match https://cloud.google.com/text-to-speech/pricing.

### Removed (announced shutdown dates passed, previously recorded in `retiresOn`)
- Soniox `stt-rt-v5`, `stt-async-v5`: shutdown 2026-12-15. Not re-confirmed on soniox.com (host blocked).
- Google Gemini API `Gemini 3.1 Flash TTS` preview: shutdown 2026-12-18. Not re-confirmed on ai.google.dev (host blocked).

### Unverified (official hosts unreachable)
- OpenAI, Google Gemini API, Mistral, Cerebras, Groq, Together, Fireworks, DeepInfra, Azure, Deepgram, ElevenLabs, Cartesia, Soniox, Sarvam: all remaining rows. No new-model discovery was possible for these.

### Candidate providers / models
- Anthropic's pricing page lists Claude Mythos 5.2 / 5.1 / 5 (limited availability), not in the catalog. Left for a product decision.

### Upcoming dates
- 2026-12-31: Mistral Codestral shutdown; Sarvam introductory pricing; Gemini 3.8 Flash/Flash-Lite TTS promo ends (Google Cloud page confirms: rates double from 2027-01-01); Azure MAI-Transcribe-2 launch price; Deepgram Flux TTS credit match
- 2027-01-22: Anthropic Opus 4.5 shutdown
- 2027-02-13: Deepgram Nova-3/Flux PAYG promo

## 2026-12-14

**Partial refresh: 8 rows removed, 0 repriced, 0 added.** Same network limits as the 2026-12-07 run: only Anthropic and Google Cloud hosts were reachable. All other official hosts were blocked by the proxy, so those rows are unchanged and unverified. `PRICING_AS_OF` is deliberately not bumped.

### Verified, no change
- Anthropic: all 14 rows match https://platform.claude.com/docs/en/about-claude/pricing (Opus 4.5 `retiresOn` 2027-01-22 matches https://platform.claude.com/docs/en/about-claude/model-deprecations).

### Removed (announced shutdown dates passed, previously recorded in `retiresOn`)
- OpenAI `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `o3`, `o3-pro`, `gpt-5-pro`: shutdown 2026-12-11. The date was not re-confirmed on developers.openai.com this week (host blocked).
- Together `deepseek-v4-pro-0813`, `gpt-oss-120b`: shutdown 2026-12-09. Not re-confirmed on docs.together.ai (host blocked).

### Unverified (official hosts unreachable)
- OpenAI, Google Gemini API, Mistral, Cerebras, Groq, Together, Fireworks, DeepInfra, Azure, Deepgram, ElevenLabs, Cartesia, Soniox, Sarvam: all remaining rows. Google Cloud STT/TTS pages were not re-read this run either. No new-model discovery was possible.

### Candidate providers / models
- Anthropic's pricing page lists Claude Mythos 5.2 / 5.1 / 5, which are not in the catalog. Left for a product decision.

### Upcoming dates
- 2026-12-15: Soniox stt-rt-v5, stt-async-v5
- 2026-12-18: Gemini 3.1 Flash TTS preview and Gemini 2.5 TTS preview endpoints
- 2026-12-31: Mistral Codestral shutdown; Sarvam introductory pricing; Gemini 3.8 Flash/Flash-Lite TTS promo ends; Azure MAI-Transcribe-2 launch price; Deepgram Flux TTS credit match
- 2027-01-22: Anthropic Opus 4.5 shutdown
- 2027-02-13: Deepgram Nova-3/Flux PAYG promo

## 2026-12-07

**Partial refresh: 1 row removed, 0 repriced, 0 added.** The weekly run could reach only Anthropic's pricing/deprecation pages and the Google Cloud Speech-to-Text and Text-to-Speech pricing pages. Every other official host failed DNS or proxy checks, so those rows were left unchanged and are unverified. `PRICING_AS_OF` is deliberately not bumped, because most of the catalog was not re-verified.

### Verified, no change
- Anthropic: all 14 rows match https://platform.claude.com/docs/en/about-claude/pricing; Opus 4.5 `retiresOn` 2027-01-22 confirmed at https://platform.claude.com/docs/en/about-claude/model-deprecations.
- Google Cloud TTS (7 rows) and STT (5 rows), plus the Gemini TTS token rates published on https://cloud.google.com/text-to-speech/pricing.

### Removed
- `google-gemini-omni-1-1-flash`: `retiresOn` 2026-12-03 has passed (the row's note says requests route to Omni 1.2 Flash from that date). The shutdown date was recorded in the 2026-12-02 refresh. It was not re-confirmed against ai.google.dev this week because that host is unreachable.

### Unverified (official hosts unreachable)
- OpenAI (all rows): developers.openai.com
- Google Gemini API rows (LLM, STT, Live, `google-gemini-*-tts` lifecycle): ai.google.dev
- Mistral, Cerebras, Groq (all rows): docs.mistral.ai, inference-docs.cerebras.ai, console.groq.com
- Together, Fireworks, DeepInfra (all rows): docs.together.ai, docs.fireworks.ai, deepinfra.com
- Azure, Deepgram, ElevenLabs (all rows): azure.microsoft.com, deepgram.com, elevenlabs.io
- Cartesia, Soniox, Sarvam (all rows): docs.cartesia.ai, soniox.com, docs.sarvam.ai
- No new-model discovery was possible for any of these providers.

### Upcoming dates
- 2026-12-09: Together `deepseek-v4-pro-0813`, `gpt-oss-120b`
- 2026-12-11: OpenAI GPT-5, GPT-5 mini, GPT-5 nano, o3, o3-pro (and GPT-5 pro)
- 2026-12-15: Soniox stt-rt-v5, stt-async-v5
- 2026-12-18: Gemini 3.1 Flash TTS preview and Gemini 2.5 TTS preview endpoints
- 2026-12-31: Mistral Codestral shutdown; Sarvam introductory pricing (105B, 105B conversations, DeepSeek V4.1 Flash 1017); Gemini 3.8 Flash/Flash-Lite TTS promo ends (rates become $1/$18 and $1/$12 per 1M, i.e. 0.03025 and 0.02025 per 1k chars); Azure MAI-Transcribe-2 launch price; Deepgram Flux TTS credit match
- 2027-02-13: Deepgram Nova-3/Flux PAYG promo

## 2026-12-02

**335 rows (201 LLM, 78 STT, 56 TTS), up from 281.** All 16 providers were re-checked against official sources: 105 rows added, 51 removed, 26 repriced, and 70 others edited for notes, lifecycle dates or source links. This refresh also adds a structured `retiresOn` date (models hide themselves on their shutdown day), a catalog validator, and the weekly refresh playbook.

### Highlights

- **New flagship families:** OpenAI GPT-6 Sol/Luna, GPT-6.1 Sol/Terra and GPT-6.2 Astra/Sol. Google Gemini 4 Carbon, Argon, Neon and Hydrogen, plus transcription estimates for each. Anthropic Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5. Mistral Large 4 and the Voxtral 3 family (preview). ElevenLabs Eleven v4 / v4 Turbo and Scribe v3 / v3 Live. Soniox stt-rt/async-v6. Sarvam Bulbul v4 Flash.
- **Price increases:** OpenAI GPT-5.6 Sol's promotion ended, so it is back to $5/$30. Groq GPT-OSS 20B and 120B more than doubled their input price (the model pages and the models table both show the new rate; Groq's changelog does not mention it). Fireworks DeepSeek V4.1 Flash went to $0.30/$1.20. Together Qwen3.7 Max went to $2.50/$7.50.
- **Price cuts:** ElevenLabs TTS is down 20% (Flash $0.04/1k, which changes the default TTS) and its realtime STT is down 44%. Sarvam-105B is down about 66% at an introductory rate through 2026-12-31. Several DeepInfra models are cheaper.
- **Retired and removed:** OpenAI's Oct 23 batch (o1, o3-mini, o4-mini, GPT-4/4 Turbo/3.5 Turbo, GPT-4.1 nano). Gemini 2.5 Pro and 2.5 Flash (Dec 1). Gemini 3.5 Flash and 3.7 Flash, which now route to newer models. Claude Sonnet 4.5 (Nov 30). Cartesia Sonic 2 and Sonic Turbo (Oct 20). Fireworks dropped 11 serverless models (Sep 25, Nov 7). Together and DeepInfra each retired a batch of endpoints.
- **Judgment calls:** Gemini 2.5 Pro and Flash TTS now point to Cloud Text-to-Speech, where they are GA at the same price, because their Gemini API preview endpoints end on 2026-12-18. Azure MAI-Transcribe-1.5 and DeepInfra `gemini-3.7-flash` were not added: the first is deprecated on 2026-12-19, and the second is an upstream alias that has been deprecated. Together still lists Cartesia Sonic 2 even though Cartesia has sunset it; the row is kept with a caveat in its notes.

### Price changes

| Cat | ID | Field | Old | New | Change |
| --- | --- | --- | --- | --- | --- |
| LLM | `openai-gpt-5-6-sol` | inputPerM | 4 | 5 | +25.0% |
| LLM | `openai-gpt-5-6-sol` | outputPerM | 20 | 30 | +50.0% ⚠️ |
| LLM | `openai-gpt-5-6-sol` | cachedInputPerM | 0.4 | 0.5 | +25.0% |
| LLM | `groq-gpt-oss-20b` | inputPerM | 0.075 | 0.17 | +126.7% ⚠️ |
| LLM | `groq-gpt-oss-20b` | outputPerM | 0.3 | 0.36 | +20.0% |
| LLM | `groq-gpt-oss-20b` | cachedInputPerM | — | 0.09 | — |
| LLM | `groq-gpt-oss-120b` | inputPerM | 0.15 | 0.33 | +120.0% ⚠️ |
| LLM | `groq-gpt-oss-120b` | outputPerM | 0.6 | 0.71 | +18.3% |
| LLM | `groq-gpt-oss-120b` | cachedInputPerM | — | 0.17 | — |
| LLM | `together-qwen3-7-max` | inputPerM | 2 | 2.5 | +25.0% |
| LLM | `together-qwen3-7-max` | outputPerM | 6 | 7.5 | +25.0% |
| LLM | `together-qwen3-7-max` | cachedInputPerM | 0.25 | 0.5 | +100.0% ⚠️ |
| LLM | `fireworks-deepseek-v4-1-flash` | inputPerM | 0.22 | 0.3 | +36.4% |
| LLM | `fireworks-deepseek-v4-1-flash` | outputPerM | 0.66 | 1.2 | +81.8% ⚠️ |
| LLM | `fireworks-deepseek-v4-1-flash` | cachedInputPerM | 0.007 | 0.006 | -14.3% |
| LLM | `deepinfra-mistral-nemo-12b` | inputPerM | 0.019 | 0.029 | +52.6% ⚠️ |
| LLM | `deepinfra-gemma-4-31b-it` | inputPerM | 0.13 | 0.2 | +53.8% ⚠️ |
| LLM | `deepinfra-gemma-4-31b-it` | outputPerM | 0.38 | 0.4 | +5.3% |
| LLM | `deepinfra-nvidia-nemotron-3-5-lightning` | inputPerM | 0.08 | 0.06 | -25.0% |
| LLM | `deepinfra-nvidia-nemotron-3-5-lightning` | outputPerM | 0.2 | 0.16 | -20.0% |
| LLM | `deepinfra-nvidia-nemotron-3-5-lightning` | cachedInputPerM | 0.04 | 0.03 | -25.0% |
| LLM | `deepinfra-nvidia-nemotron-3-super-120b-a12b` | inputPerM | 0.085 | 0.075 | -11.8% |
| LLM | `sarvam-105b` | inputPerM | 0.30724 | 0.104932 | -65.8% ⚠️ |
| LLM | `sarvam-105b` | outputPerM | 0.768101 | 0.262329 | -65.8% ⚠️ |
| LLM | `sarvam-105b` | cachedInputPerM | 0.115215 | 0.002623 | -97.7% ⚠️ |
| LLM | `sarvam-gemma-4-31b` | inputPerM | 0.38405 | 0.367261 | -4.4% |
| LLM | `sarvam-gemma-4-31b` | outputPerM | 0.960126 | 0.944386 | -1.6% |
| LLM | `sarvam-gemma-4-31b` | cachedInputPerM | 0.144071 | 0.104932 | -27.2% |
| LLM | `sarvam-105b-conversations` | inputPerM | 0.30724 | 0.104932 | -65.8% ⚠️ |
| LLM | `sarvam-105b-conversations` | outputPerM | 0.768101 | 0.262329 | -65.8% ⚠️ |
| LLM | `sarvam-105b-conversations` | cachedInputPerM | 0.115215 | 0.002623 | -97.7% ⚠️ |
| LLM | `sarvam-glm-5-3` | outputPerM | 4.155299 | 4.09234 | -1.5% |
| LLM | `sarvam-glm-5-3` | cachedInputPerM | 0.24554 | 0.209864 | -14.5% |
| LLM | `sarvam-glm-5-3-flash` | cachedInputPerM | 0.028332 | 0.026233 | -7.4% |
| STT | `mistral-voxtral-small-stt` | perMinute | 0.00407 | 0.004053 | -0.4% |
| STT | `sarvam-saaras-v4` | perMinute | 0.005247 | 0.005142 | -2.0% |
| STT | `sarvam-saaras-v3` | perMinute | 0.005247 | 0.005142 | -2.0% |
| STT | `sarvam-stt-diarization` | perMinute | 0.00787 | 0.006191 | -21.3% |
| STT | `sarvam-saaras-translate` | perMinute | 0.005247 | 0.005142 | -2.0% |
| STT | `sarvam-stt-translate-diarization` | perMinute | 0.00787 | 0.006191 | -21.3% |
| STT | `elevenlabs-scribe-v2` | perMinute | 0.003667 | 0.003333 | -9.1% |
| STT | `elevenlabs-scribe-v2-realtime` | perMinute | 0.0065 | 0.003667 | -43.6% |
| TTS | `elevenlabs-flash` | per1kChars | 0.05 | 0.04 | -20.0% |
| TTS | `elevenlabs-multilingual` | per1kChars | 0.1 | 0.08 | -20.0% |
| TTS | `elevenlabs-v3` | per1kChars | 0.1 | 0.08 | -20.0% |
| TTS | `elevenlabs-v3-conversational` | per1kChars | 0.05 | 0.04 | -20.0% |

Evidence per repriced row:

| ID | Evidence |
| --- | --- |
| `openai-gpt-5-6-sol` | https://developers.openai.com/api/docs/pricing.md — Standard: 'gpt-5.6-sol \| $5.00 \| $30.00 \| $0.50 \| ... \| $10.00 \| $45.00'; model page: 'Input $5 / Cached input $0.5 / Output $30', with no promo note. The promo ('at lea… |
| `mistral-voxtral-small-stt` | https://docs.mistral.ai/inference/pricing — audio table 'Voxtral Small \| $0.004 /Min \| - \| $0.3'. The card gives input $0.1/M and output $0.3/M tokens. 0.004 + 175×0.3/1e6 = 0.0040525, rounded half-up to 0.004053 (binary flo… |
| `groq-gpt-oss-20b` | https://console.groq.com/docs/model/openai/gpt-oss-20b — 'Input $0.17 … Cached Input $0.09 … Output $0.36'. The models table also shows '$0.17 input$0.36 output'. The prompt-caching doc says 50% off; the model page's $0.09 is t… |
| `groq-gpt-oss-120b` | https://console.groq.com/docs/model/openai/gpt-oss-120b — 'Input $0.33 … Cached Input $0.17 … Output $0.71'. The models table also shows '$0.33 input$0.71 output'. An exact 50% would be $0.165, which an older indexed copy of th… |
| `together-qwen3-7-max` | https://docs.together.ai/docs/serverless/models — 'Qwen3.7 Max \| $2.50 \| $0.50 \| $7.50'; changelog 2026-10-06: '$1.50 → $2.50 (input), $4.50 → $7.50 (output)' |
| `fireworks-deepseek-v4-1-flash` | https://docs.fireworks.ai/updates/changelog (2026-10-01) — 'Standard: $0.22 / $0.007 / $0.66 → $0.30 / $0.006 / $1.20'; pricing table 'DeepSeek V4.1 Flash \| $0.30 / $0.006 / $1.20' |
| `deepinfra-mistral-nemo-12b` | https://deepinfra.com/pricing — 'Mistral-Nemo-Instruct-2407 \| 128k \| $0.029 \| $0.03'. The model page and the API show the same $0.029 in / $0.03 out |
| `deepinfra-gemma-4-31b-it` | https://deepinfra.com/pricing — 'gemma-4-31B-it \| 256k \| $0.20 \| $0.40'. The model page https://deepinfra.com/google/gemma-4-31B-it shows '$0.20 in $0.40 out' |
| `deepinfra-nvidia-nemotron-3-5-lightning` | https://deepinfra.com/pricing — 'NVIDIA-Nemotron-3.5-Lightning \| 256k \| $0.06 / $0.03 cached \| $0.16' |
| `deepinfra-nvidia-nemotron-3-super-120b-a12b` | https://deepinfra.com/pricing — 'NVIDIA-Nemotron-3-Super-120B-A12B \| 256k \| $0.075 \| $0.40' |
| `elevenlabs-scribe-v2` | https://elevenlabs.io/pricing/api — 'Scribe v2 $0.20 Price per hour'; changelog 2026-11-17 'Lower Speech to Text prices'; 0.20/60 = 0.003333 |
| `elevenlabs-scribe-v2-realtime` | https://elevenlabs.io/pricing/api — 'Scribe v2 Realtime $0.22 Price per hour'; 0.22/60 = 0.003667 |
| `elevenlabs-flash` | https://elevenlabs.io/pricing/api — 'Flash / Turbo $0.04 Price per 1K characters'; FAQ '$0.04 on ... Flash and Turbo models' |
| `elevenlabs-multilingual` | https://elevenlabs.io/pricing/api — 'v2 Multilingual $0.08 Price per 1K characters' |
| `elevenlabs-v3` | https://elevenlabs.io/pricing/api — 'v3 $0.08 Price per 1K characters' |
| `elevenlabs-v3-conversational` | https://elevenlabs.io/pricing/api — 'v3 Conversational $0.04 Price per 1K characters' |
| `sarvam-105b` | https://docs.sarvam.ai/api/getting-started/pricing — 'Sarvam 105B \| ₹10 \| ₹0.25 \| ₹25 \| Introductory pricing'; 'through the end of 2026'. 10/95.3=0.104932; 25/95.3=0.262329; 0.25/95.3=0.002623. The post-promo rate is not pu… |
| `sarvam-105b-conversations` | https://docs.sarvam.ai/api/getting-started/pricing — 'Sarvam 105B Chat (sarvam-105b-conversations) \| ₹10 \| ₹0.25 \| ₹25 \| Introductory pricing'. Same arithmetic as sarvam-105b |
| `sarvam-gemma-4-31b` | https://docs.sarvam.ai/api/getting-started/pricing — 'Gemma 4 31B (gemma4) \| ₹35 \| ₹10 \| ₹90 \| Serverless'. The changelog of 2026-10-22 lists Gemma 4 31B as 'Generally Available', so the preview flag and the 'beta' note are… |
| `sarvam-glm-5-3` | https://docs.sarvam.ai/api/getting-started/pricing — 'GLM-5.3 (glm5.3) \| ₹126 \| ₹20 \| ₹390 \| Serverless'. Input is unchanged at 126/95.3=1.322141. 390/95.3=4.092340; 20/95.3=0.209864. GA per the 2026-10-20/22 changelog, so … |
| `sarvam-glm-5-3-flash` | https://docs.sarvam.ai/api/getting-started/pricing — 'GLM-5.3 Flash (glm5.3-flash) \| ₹13.5 \| ₹2.5 \| ₹45 \| Serverless'. 2.5/95.3=0.026233. Input and output are unchanged. The changelog of 2026-10-20 lists glm5.3-flash under … |
| `sarvam-saaras-v4` | https://docs.sarvam.ai/api/getting-started/pricing — 'Speech to Text (REST, realtime streaming, batch) \| ₹0.49' (pay as you go; 'Priced per minute, billed per second'). 0.49/95.3=0.005142. Pay-as-you-go is the same tier as Bul… |
| `sarvam-saaras-v3` | https://docs.sarvam.ai/api-reference/speech-to-text/transcribe — 'saaras:v3 (legacy; use saaras:v4)'. The pricing page has one STT rate, ₹0.49/min; 0.49/95.3=0.005142 |
| `sarvam-stt-diarization` | https://docs.sarvam.ai/api/getting-started/pricing — 'Speech to Text with Diarization (batch) \| ₹0.59'. 0.59/95.3=0.006191 |
| `sarvam-saaras-translate` | https://docs.sarvam.ai/api/api-guides-tutorials/models/saaras — 'All five modes work on saaras:v4 and on the legacy saaras:v3' (translate is one of the modes). The pricing page has one STT rate of ₹0.49/min. 0.49/95.3=0.005142 |
| `sarvam-stt-translate-diarization` | https://docs.sarvam.ai/api/getting-started/pricing — 'Speech to Text with Diarization (batch) \| ₹0.59'. Diarization is available through the batch API in any mode. 0.59/95.3=0.006191 |

### Removed

| ID | Reason | Evidence |
| --- | --- | --- |
| `openai-gpt-4-1-nano` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `openai-o4-mini` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `openai-o1` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `openai-o1-pro` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `openai-o3-mini` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `openai-gpt-4-turbo` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `openai-gpt-4` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `openai-gpt-3-5-turbo` | API shutdown 2026-10-23 has passed; no longer on the pricing page | https://developers.openai.com/api/docs/deprecations.md |
| `google-gemini-omni-flash-preview` | Shut down on 2026-10-22 (deprecations page; the earlier notice said 2026-09-30). Model page lists it as 'Shut down: gemini-omni-flash-preview' | https://ai.google.dev/gemini-api/docs/deprecations |
| `google-gemini-2-5-pro` | Shutdown date 2026-12-01 has passed. Requests now route to gemini-3.8-flash and are billed at 3.8 Flash rates. Removed from the pricing page | https://ai.google.dev/gemini-api/docs/deprecations |
| `google-gemini-2-5-flash` | Shutdown date 2026-12-01 has passed. Requests now route to gemini-3.5-flash-lite and are billed at 3.5 Flash-Lite rates. Removed from the pricing page | https://ai.google.dev/gemini-api/docs/deprecations |
| `google-gemini-2-5-flash-stt` | Derived from gemini-2.5-flash, which shut down on 2026-12-01 (now routed to 3.5 Flash-Lite) | https://ai.google.dev/gemini-api/docs/deprecations |
| `google-gemini-2-5-computer-use-preview` | gemini-2.5-computer-use-preview-10-2025 shut down on 2026-07-28. The models page marks it '(Shut down)' | https://ai.google.dev/gemini-api/docs/deprecations |
| `google-gemini-3-7-flash` | Deprecated 2026-10-08. 'API requests to gemini-3.7-flash are automatically routed to gemini-3.8-flash'. No longer its own model or price: not on the pricing page and now just an alias of the existing 3.8 Flash row | https://ai.google.dev/gemini-api/docs/changelog#10-08-2026 |
| `google-gemini-3-7-flash-stt` | Derived from gemini-3.7-flash, which now routes to gemini-3.8-flash. Duplicates google-gemini-3-8-flash-stt | https://ai.google.dev/gemini-api/docs/deprecations |
| `google-gemini-3-5-flash` | Deprecated 2026-10-08. 'API requests to gemini-3.5-flash are automatically routed to gemini-3.6-flash'. Its $1.50/$9 rate is no longer published (not on the pricing page) | https://ai.google.dev/gemini-api/docs/changelog#10-08-2026 |
| `google-gemini-3-5-flash-stt` | Derived from gemini-3.5-flash, which is deprecated and routed to gemini-3.6-flash. Its source rate is no longer published | https://ai.google.dev/gemini-api/docs/deprecations |
| `anthropic-claude-sonnet-4-5` | claude-sonnet-4-5-20250929 retired 2026-11-30 on the Claude API. The pricing page marks it 'retired, except on Amazon Bedrock (bedrock-runtime)'. | https://platform.claude.com/docs/en/about-claude/model-deprecations |
| `mistral-glm-5-2` | Third-party GLM 5.2 was deprecated 2026-09-29 and retired 2026-10-31. Replaced by GLM 5.3 at the same price, which is added as mistral-glm-5-3. The GLM 5.2 card's embedded data shows a conflicting 2027-04-30 retirement, but its… | https://docs.mistral.ai/models |
| `groq-qwen3-6-27b` | qwen/qwen3.6-27b was shut down 2026-09-14 for free and developer tiers. Its successor qwen/qwen3.8-27b is already in the catalog. | https://console.groq.com/docs/deprecations |
| `together-deepseek-v4-flash` | Serverless endpoint (DeepSeek-V4-Flash-0731) retired October 22, 2026 | https://docs.together.ai/docs/deprecations |
| `together-llama-3-3-70b` | Serverless endpoint (Llama-3.3-70B-Instruct-Turbo) retired October 22, 2026 | https://docs.together.ai/docs/deprecations |
| `together-minimax-m3` | Serverless endpoint retired November 7, 2026; replacement MiniMax M3.1 Flash | https://docs.together.ai/docs/deprecations |
| `together-qwen3-8-2-4t-a95b` | Scheduled serverless removal date of November 4, 2026 has passed; absent from the serverless catalog and its model page returns 404 | https://docs.together.ai/docs/deprecations |
| `together-minimax-m2-7` | Deprecated and no longer available on serverless since July 28, 2026; absent from the catalog and pricing page | https://docs.together.ai/docs/changelog |
| `together-rnj-1-instruct` | Model page says it is not available on Together's Serverless API; absent from the serverless catalog and pricing page | https://www.together.ai/models/rnj-1-instruct |
| `fireworks-deepseek-v4-flash` | DeepSeek V4 Flash (0731) retired from serverless on September 25, 2026; model page says serverless is unsupported | https://docs.fireworks.ai/updates/changelog |
| `fireworks-deepseek-v4-pro-0813` | Retired from serverless on September 25, 2026; model page says serverless is unsupported | https://docs.fireworks.ai/updates/changelog |
| `fireworks-deepseek-v4-flash-vision-exp` | Retired from serverless on September 25, 2026; model page says serverless is unsupported | https://docs.fireworks.ai/updates/changelog |
| `fireworks-glm-5-2` | Retired from serverless on September 25, 2026 (including Fast/US variants); model page says serverless is unsupported | https://docs.fireworks.ai/updates/changelog |
| `fireworks-muse-glimmer-30b` | Retired from serverless on September 25, 2026; model page says serverless is unsupported | https://docs.fireworks.ai/updates/changelog |
| `fireworks-kimi-k2-6` | Retired from serverless on September 25, 2026; model page says serverless is unsupported | https://docs.fireworks.ai/updates/changelog |
| `fireworks-kimi-k2-7-code` | Retired from serverless on September 25, 2026; model page says serverless is unsupported | https://docs.fireworks.ai/updates/changelog |
| `fireworks-gpt-oss-120b` | Retired from serverless on November 7, 2026 (dedicated deployment only); model page shows deprecationDate 2026-11-07 and says serverless is unsupported. The fireworks.ai/pricing highlight table is stale | https://docs.fireworks.ai/updates/changelog |
| `fireworks-nvidia-nemotron-3-5-lightning-30b-a3b` | Retired from serverless on November 7, 2026; model page shows deprecationDate 2026-11-07 and says serverless is unsupported. The docs pricing table still lists it (stale) | https://app.fireworks.ai/models/fireworks/nemotron-lightning-3p5-30b-a3b |
| `fireworks-nvidia-nemotron-3-ultra` | Retired from serverless on November 7, 2026; model page shows deprecationDate 2026-11-07 and says serverless is unsupported. The docs pricing table still lists it (stale) | https://app.fireworks.ai/models/fireworks/nemotron-3-ultra-nvfp4 |
| `deepinfra-qwen3-max` | Deprecated 2026-10-10, replaced by Qwen3.8-Max. Gone from the pricing page and /v1/openai/models. Model page returns 404 | https://deepinfra.com/Qwen/Qwen3-Max |
| `deepinfra-qwen3-max-thinking` | Deprecated 2026-10-10, replaced by Qwen3.8-Max. Gone from the pricing page and /v1/openai/models. Model page returns 404 | https://deepinfra.com/Qwen/Qwen3-Max-Thinking |
| `deepinfra-llama-4-maverick-17b-128e` | Both the FP8 and Turbo Maverick endpoints were deprecated 2026-10-01, replaced by gemma-4-31B-it-turbo. Gone from the Llama 4 pricing table. Both model pages return 404 | https://deepinfra.com/meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8 |
| `deepinfra-meta-llama-3-1-70b-instruct-turbo` | Deprecated 2026-11-03, replaced by Llama-3.3-70B-Instruct-Turbo. Gone from the Llama 3 pricing table. Model page returns 404 | https://deepinfra.com/meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo |
| `deepinfra-gemma-4-e4b-it` | Deprecated 2026-10-01, replaced by gemma-4-31B-it-turbo. Gone from the Gemma pricing table. Model page returns 404 | https://deepinfra.com/google/gemma-4-E4B-it |
| `deepinfra-nemotron-3-nano-30b-a3b` | Deprecated 2026-10-08, replaced by NVIDIA-Nemotron-3.5-Lightning. Gone from the Nemotron pricing table. Model page returns 404 | https://deepinfra.com/nvidia/Nemotron-3-Nano-30B-A3B |
| `deepinfra-mythomax-l2-13b` | Deprecated 2026-12-01, replaced by Meta-Llama-3.1-8B-Instruct-Turbo. Model page returns 404 | https://deepinfra.com/Gryphe/MythoMax-L2-13b |
| `deepinfra-deepseek-v3-0324` | Deprecated 2026-09-29, replaced by DeepSeek-V4.1-Flash. Gone from the DeepSeek pricing table. Model page returns 404 | https://deepinfra.com/deepseek-ai/DeepSeek-V3-0324 |
| `deepinfra-kimi-k2-7-code` | Deprecated 2026-09-29, replaced by Kimi-K3. Gone from the Kimi pricing table. Model page returns 404 | https://deepinfra.com/moonshotai/Kimi-K2.7-Code |
| `deepinfra-qwen3-5-122b-a10b` | Deprecated 2026-10-01, replaced by Qwen3.5-397B-A17B. Gone from the Qwen pricing table. Model page returns 404 | https://deepinfra.com/Qwen/Qwen3.5-122B-A10B |
| `cartesia-sonic-2` | Scheduled shutdown 2026-10-20 has passed ('sonic-2 and all sonic-2-* snapshots will stop working after October 20, 2026'). No extension was announced, and the model is absent from 'Stable offerings'. | https://docs.cartesia.ai/build-with-cartesia/tts-models/older-models |
| `cartesia-sonic-turbo` | Scheduled shutdown 2026-10-20 has passed ('sonic-turbo and all sonic-turbo-* snapshots will stop working after October 20, 2026'). No extension was announced. | https://docs.cartesia.ai/build-with-cartesia/tts-models/api-changes |
| `sarvam-glm-5-2` | No longer offered. It is absent from the pricing and model pages, and its model page returns Page Not Found. The migration guide maps 'Earlier GLM (GLM-5.2, ...)' to glm5.3. No dated shutdown was published. | https://docs.sarvam.ai/api/token-factory/migrations/from-openrouter/overview |
| `sarvam-deepseek-v4-flash` | No longer offered. It is replaced by DeepSeek V4.1 Flash 1017, which is added above. The migration guide maps 'DeepSeek V4 Flash (any snapshot)' to deepseekv4.1-flash-1017, 'The DeepSeek Flash model Sarvam serves'. The model pa… | https://docs.sarvam.ai/api/token-factory/migrations/from-openrouter/overview |
| `sarvam-saarika-v2-5` | Deprecated ('Saarika v2.5 is deprecated. Do not use it.'). It is no longer an accepted `model` value in the current STT API references (REST, batch, realtime and legacy WS), which list only saaras:v4 and saaras:v3. No dated shu… | https://docs.sarvam.ai/api/getting-started/models/saarika |

### Added

The `sourceUrl` on each row is its evidence.

| Cat | ID | Provider | Name | Price |
| --- | --- | --- | --- | --- |
| LLM | `openai-gpt-6-2-astra` | OpenAI | GPT-6.2 Astra | inputPerM=8, outputPerM=40, cachedInputPerM=0.4 |
| LLM | `openai-gpt-6-2-sol` | OpenAI | GPT-6.2 Sol | inputPerM=2, outputPerM=10, cachedInputPerM=0.1 |
| LLM | `openai-gpt-6-1-sol` | OpenAI | GPT-6.1 Sol | inputPerM=2, outputPerM=10, cachedInputPerM=0.1 |
| LLM | `openai-gpt-6-1-terra` | OpenAI | GPT-6.1 Terra | inputPerM=1, outputPerM=5, cachedInputPerM=0.05 |
| LLM | `openai-gpt-6-sol` | OpenAI | GPT-6 Sol | inputPerM=2, outputPerM=10, cachedInputPerM=0.2 |
| LLM | `openai-gpt-6-luna` | OpenAI | GPT-6 Luna | inputPerM=0.1, outputPerM=0.5, cachedInputPerM=0.01 |
| LLM | `google-gemini-4-carbon` | Google Gemini | Gemini 4 Carbon | inputPerM=4, outputPerM=20, cachedInputPerM=0.2 |
| LLM | `google-gemini-4-argon` | Google Gemini | Gemini 4 Argon | inputPerM=4, outputPerM=20, cachedInputPerM=0.2 |
| LLM | `google-gemini-4-neon` | Google Gemini | Gemini 4 Neon | inputPerM=3, outputPerM=15, cachedInputPerM=0.15 |
| LLM | `google-gemini-4-hydrogen` | Google Gemini | Gemini 4 Hydrogen | inputPerM=1.5, outputPerM=7.5, cachedInputPerM=0.075 |
| LLM | `google-gemini-omni-1-2-flash` | Google Gemini | Gemini Omni 1.2 Flash | inputPerM=1.5, outputPerM=9 |
| LLM | `anthropic-claude-fable-5-2` | Anthropic | Claude Fable 5.2 | inputPerM=8, outputPerM=40, cachedInputPerM=0.2 |
| LLM | `anthropic-claude-opus-5-5` | Anthropic | Claude Opus 5.5 | inputPerM=4, outputPerM=20, cachedInputPerM=0.2 |
| LLM | `anthropic-claude-sonnet-5-5` | Anthropic | Claude Sonnet 5.5 | inputPerM=2, outputPerM=10, cachedInputPerM=0.1 |
| LLM | `anthropic-claude-haiku-5-5` | Anthropic | Claude Haiku 5.5 | inputPerM=0.1, outputPerM=0.5, cachedInputPerM=0.01 |
| LLM | `together-kimi-k3-1-pro` | Together AI | Kimi K3.1 Pro | inputPerM=2, outputPerM=10, cachedInputPerM=0.2 |
| LLM | `together-inkling-2-small` | Together AI | Inkling 2 Small | inputPerM=0.3, outputPerM=1, cachedInputPerM=0.03 |
| LLM | `together-muse-spark-open-816b-a42b` | Together AI | Muse Spark Open 816B A42B | inputPerM=1.25, outputPerM=4.25, cachedInputPerM=0.15 |
| LLM | `together-minimax-m3-1-flash` | Together AI | MiniMax M3.1 Flash | inputPerM=0.15, outputPerM=0.6, cachedInputPerM=0.015 |
| LLM | `together-qwen4-max` | Together AI | Qwen4 Max | inputPerM=1.5, outputPerM=4.5, cachedInputPerM=0.075 |
| LLM | `together-hy4` | Together AI | Tencent Hy4 | inputPerM=0.834, outputPerM=2.501, cachedInputPerM=0.042 |
| LLM | `together-beam-1-0-501b-a23b` | Together AI | Reflection Beam 1.0 501B A23B | inputPerM=0.4, outputPerM=1.2, cachedInputPerM=0.04 |
| LLM | `together-nemotron-3-5-super-vl` | Together AI | NVIDIA Nemotron 3.5 Super VL | inputPerM=0.15, outputPerM=0.5, cachedInputPerM=0.02 |
| LLM | `fireworks-kimi-k3-1-pro` | Fireworks | Kimi K3.1 Pro | inputPerM=2, outputPerM=10, cachedInputPerM=0.2 |
| LLM | `fireworks-ember-1` | Fireworks | Ember-1 | inputPerM=3, outputPerM=15, cachedInputPerM=0.3 |
| LLM | `fireworks-muse-spark-open` | Fireworks | Muse Spark Open | inputPerM=1.25, outputPerM=4.25, cachedInputPerM=0.15 |
| LLM | `fireworks-inkling-2-small` | Fireworks | Inkling 2 Small | inputPerM=0.3, outputPerM=1, cachedInputPerM=0.03 |
| LLM | `fireworks-inkling-2-mini` | Fireworks | Inkling 2 Mini | inputPerM=0.15, outputPerM=0.5, cachedInputPerM=0.015 |
| LLM | `fireworks-minimax-m3-1-flash` | Fireworks | MiniMax M3.1 Flash | inputPerM=0.15, outputPerM=0.6, cachedInputPerM=0.015 |
| LLM | `fireworks-qwen4-max` | Fireworks | Qwen 4 Max | inputPerM=1.5, outputPerM=4.5, cachedInputPerM=0.075 |
| LLM | `fireworks-hy4-flash` | Fireworks | Tencent Hy4 Flash | inputPerM=0.07, outputPerM=0.281, cachedInputPerM=0.003 |
| LLM | `deepinfra-claude-opus-5-5` | DeepInfra | claude-opus-5-5 | inputPerM=4, outputPerM=20, cachedInputPerM=0.2 |
| LLM | `deepinfra-claude-sonnet-5-5` | DeepInfra | claude-sonnet-5-5 | inputPerM=2, outputPerM=10 |
| LLM | `deepinfra-deepseek-v4-1-flash` | DeepInfra | DeepSeek-V4.1-Flash | inputPerM=0.14, outputPerM=0.42, cachedInputPerM=0.0042 |
| LLM | `deepinfra-deepseek-v4-1-flash-1017` | DeepInfra | DeepSeek-V4.1-Flash-1017 | inputPerM=0.098, outputPerM=0.294, cachedInputPerM=0.00294 |
| LLM | `deepinfra-kimi-k3-1-pro` | DeepInfra | Kimi-K3.1-Pro | inputPerM=1.9, outputPerM=9.5, cachedInputPerM=0.19 |
| LLM | `deepinfra-glm-5-3` | DeepInfra | GLM-5.3 | inputPerM=0.5625, outputPerM=2.5, cachedInputPerM=0.125 |
| LLM | `deepinfra-glm-5-3-flash` | DeepInfra | GLM-5.3-Flash | inputPerM=0.09, outputPerM=0.3, cachedInputPerM=0.018 |
| LLM | `deepinfra-glm-5-2` | DeepInfra | GLM-5.2 | inputPerM=0.5625, outputPerM=1.8, cachedInputPerM=0.105 |
| LLM | `deepinfra-glm-4-7` | DeepInfra | GLM-4.7 | inputPerM=0.4, outputPerM=1.75, cachedInputPerM=0.08 |
| LLM | `deepinfra-glm-4-6` | DeepInfra | GLM-4.6 | inputPerM=0.5, outputPerM=2, cachedInputPerM=0.1 |
| LLM | `deepinfra-qwen4-max` | DeepInfra | Qwen4-Max | inputPerM=1.413, outputPerM=4.24, cachedInputPerM=0.071 |
| LLM | `deepinfra-qwen3-8-flash` | DeepInfra | Qwen3.8-Flash | inputPerM=0.113, outputPerM=0.382, cachedInputPerM=0.0141 |
| LLM | `deepinfra-qwen3-8-27b` | DeepInfra | Qwen3.8-27B | inputPerM=0.15, outputPerM=1.875, cachedInputPerM=0.0375 |
| LLM | `deepinfra-nvidia-nemotron-3-5-super-vl` | DeepInfra | NVIDIA-Nemotron-3.5-Super-VL | inputPerM=0.15, outputPerM=0.5, cachedInputPerM=0.02 |
| LLM | `deepinfra-gpt-oss-120b` | DeepInfra | gpt-oss-120b | inputPerM=0.037, outputPerM=0.17, cachedInputPerM=0.0185 |
| LLM | `deepinfra-gpt-oss-20b` | DeepInfra | gpt-oss-20b | inputPerM=0.03, outputPerM=0.14, cachedInputPerM=0.015 |
| LLM | `deepinfra-gpt-oss-120b-ultra` | DeepInfra | gpt-oss-120b-Ultra | inputPerM=0.2, outputPerM=0.95 |
| LLM | `deepinfra-minimax-m3` | DeepInfra | MiniMax-M3 | inputPerM=0.28, outputPerM=1.1, cachedInputPerM=0.056 |
| LLM | `deepinfra-mimo-v2-6-pro` | DeepInfra | MiMo-V2.6-Pro | inputPerM=0.387, outputPerM=0.783, cachedInputPerM=0.00324 |
| LLM | `deepinfra-mimo-v2-6-flash` | DeepInfra | MiMo-V2.6-Flash | inputPerM=0.14, outputPerM=0.28, cachedInputPerM=0.0028 |
| LLM | `deepinfra-hy4` | DeepInfra | Hy4 | inputPerM=0.834, outputPerM=2.501, cachedInputPerM=0.042 |
| LLM | `deepinfra-hy4-flash` | DeepInfra | Hy4-flash | inputPerM=0.07, outputPerM=0.281, cachedInputPerM=0.003 |
| LLM | `deepinfra-inkling-2-small` | DeepInfra | Inkling-2-Small | inputPerM=0.285, outputPerM=0.95, cachedInputPerM=0.0285 |
| LLM | `deepinfra-inkling-2-mini` | DeepInfra | Inkling-2-Mini | inputPerM=0.075, outputPerM=0.3, cachedInputPerM=0.015 |
| LLM | `deepinfra-inkling-small` | DeepInfra | Inkling-Small | inputPerM=0.45, outputPerM=1.2, cachedInputPerM=0.1 |
| LLM | `deepinfra-seed-2-0-pro` | DeepInfra | Seed-2.0-pro | inputPerM=0.5, outputPerM=3, cachedInputPerM=0.1 |
| LLM | `deepinfra-ling-3-0-flash` | DeepInfra | Ling-3.0-flash | inputPerM=0.06, outputPerM=0.18, cachedInputPerM=0.012 |
| LLM | `deepinfra-muse-glimmer-30b` | DeepInfra | Muse-Glimmer-30B | inputPerM=0.3, outputPerM=1.2, cachedInputPerM=0.04 |
| LLM | `mistral-large-4` | Mistral | Mistral Large 4 | inputPerM=0.7, outputPerM=2.1, cachedInputPerM=0.07 |
| LLM | `mistral-glm-5-3` | Mistral | GLM 5.3 (hosted) | inputPerM=1.4, outputPerM=4.4, cachedInputPerM=0.14 |
| LLM | `mistral-glm-5-3-flash` | Mistral | GLM 5.3 Flash (hosted) | inputPerM=0.15, outputPerM=0.5, cachedInputPerM=0.03 |
| LLM | `mistral-deepseek-v4-1-flash-1017` | Mistral | DeepSeek V4.1 Flash 1017 (hosted) | inputPerM=0.3, outputPerM=1.2, cachedInputPerM=0.007 |
| LLM | `sarvam-deepseek-v4-1-flash-1017` | Sarvam | DeepSeek V4.1 Flash 1017 (hosted) | inputPerM=0.146905, outputPerM=0.577125, cachedInputPerM=0.002623 |
| LLM | `sarvam-deepseek-v4-1-flash-1017-interactive` | Sarvam | DeepSeek V4.1 Flash 1017 Interactive (hosted) | inputPerM=0.262329, outputPerM=1.101784, cachedInputPerM=0.005247 |
| LLM | `sarvam-qwen-3-8-27b` | Sarvam | Qwen 3.8 27B (hosted) | inputPerM=0.188877, outputPerM=2.413431, cachedInputPerM=0.052466 |
| STT | `google-gemini-4-carbon-stt` | Google Gemini | Gemini 4 Carbon transcription | perMinute=0.01118 |
| STT | `google-gemini-4-argon-stt` | Google Gemini | Gemini 4 Argon transcription | perMinute=0.01118 |
| STT | `google-gemini-4-neon-stt` | Google Gemini | Gemini 4 Neon transcription | perMinute=0.008385 |
| STT | `google-gemini-4-hydrogen-stt` | Google Gemini | Gemini 4 Hydrogen transcription | perMinute=0.004193 |
| STT | `together-parakeet-tdt-0-6b-v3-streaming` | Together AI | Parakeet TDT 0.6B v3 (streaming) | perMinute=0.0035 |
| STT | `deepinfra-whisper-large-v3` | DeepInfra | Whisper Large v3 | perMinute=0.00045 |
| STT | `deepinfra-whisper-large-v3-turbo` | DeepInfra | Whisper Large v3 Turbo | perMinute=0.0002 |
| STT | `deepinfra-nemotron-3-5-asr-streaming-multilingual-0-6b` | DeepInfra | Nemotron 3.5 ASR Streaming Multilingual 0.6B | perMinute=0.0002 |
| STT | `deepinfra-nemo3-asr-streaming` | DeepInfra | Nemo3 ASR Streaming (English) | perMinute=0.001 |
| STT | `deepinfra-nvidia-nemotron-3-5-transcribe-30b-a4b` | DeepInfra | Nemotron 3.5 Transcribe 30B-A4B | perMinute=0.002 |
| STT | `deepinfra-qwen3-asr-1-7b` | DeepInfra | Qwen3-ASR 1.7B | perMinute=0.00045 |
| STT | `deepinfra-qwen3-asr-0-6b` | DeepInfra | Qwen3-ASR 0.6B | perMinute=0.0002 |
| STT | `mistral-voxtral-mini-transcribe-3` | Mistral | Voxtral Mini Transcribe 3 | perMinute=0.0035 |
| STT | `mistral-voxtral-mini-transcribe-realtime-3` | Mistral | Voxtral Mini Transcribe Realtime 3 | perMinute=0.008 |
| STT | `mistral-voxtral-small-transcribe-3` | Mistral | Voxtral Small Transcribe 3 | perMinute=0.004 |
| STT | `azure-llm-speech` | Azure | LLM Speech (fast transcription, enhanced mode) | perMinute=0.006 |
| STT | `elevenlabs-scribe-v3` | ElevenLabs | Scribe v3 | perMinute=0.003333 |
| STT | `elevenlabs-scribe-v3-live` | ElevenLabs | Scribe v3 Live | perMinute=0.003667 |
| STT | `cartesia-ink-preview` | Cartesia | Ink Preview (realtime, multilingual) | perMinute=0.006728 |
| STT | `soniox-stt-rt-v6` | Soniox | stt-rt-v6 (real-time streaming) | perMinute=0.002 |
| STT | `soniox-stt-async-v6` | Soniox | stt-async-v6 (batch/file) | perMinute=0.001625 |
| TTS | `openai-gpt-realtime-2-1-mini` | OpenAI | GPT-Realtime-2.1 mini | per1kChars=0.026817 |
| TTS | `openai-gpt-realtime-2-1` | OpenAI | GPT-Realtime-2.1 | per1kChars=0.086333 |
| TTS | `google-gemini-3-8-flash-tts` | Google Gemini | Gemini 3.8 Flash TTS | per1kChars=0.015125 |
| TTS | `google-gemini-3-8-flash-lite-tts` | Google Gemini | Gemini 3.8 Flash-Lite TTS | per1kChars=0.010125 |
| TTS | `google-gemini-3-8-live` | Google Gemini | Gemini 3.8 Live | per1kChars=0.020188 |
| TTS | `together-qwen3-tts-12hz-1-7b` | Together AI | Qwen3 TTS 12Hz 1.7B | per1kChars=0.02 |
| TTS | `mistral-voxtral-mini-tts-3` | Mistral | Voxtral Mini TTS 3 | per1kChars=0.013 |
| TTS | `sarvam-bulbul-v4-flash` | Sarvam | Bulbul v4 Flash | per1kChars=0.020986 |
| TTS | `azure-mai-voice` | Azure | MAI-Voice-2.1 / 2.1-Flash | per1kChars=0.022 |
| TTS | `elevenlabs-v4` | ElevenLabs | Eleven v4 | per1kChars=0.08 |
| TTS | `elevenlabs-v4-turbo` | ElevenLabs | Eleven v4 Turbo | per1kChars=0.04 |
| TTS | `deepinfra-kokoro-82m` | DeepInfra | Kokoro 82M | per1kChars=0.00099 |
| TTS | `deepinfra-chatterbox-turbo` | DeepInfra | Chatterbox Turbo | per1kChars=0.001 |
| TTS | `deepinfra-chatterbox-multilingual` | DeepInfra | Chatterbox Multilingual | per1kChars=0.001 |
| TTS | `deepinfra-orpheus-3b` | DeepInfra | Orpheus 3B | per1kChars=0.007 |
| TTS | `deepinfra-sesame-csm-1b` | DeepInfra | Sesame CSM 1B | per1kChars=0.007 |
| TTS | `deepinfra-qwen3-tts` | DeepInfra | Qwen3-TTS | per1kChars=0.02 |
| TTS | `deepinfra-inworld-realtime-tts-2` | DeepInfra | Inworld Realtime TTS 2 | per1kChars=0.035 |

### Unverified

- `together-nemotron-3-5-asr`: Together's own sources disagree. together.ai/pricing and together.ai/models/nvidia-nemotron-35-asr say $0.0015/min; the docs serverless catalog says '$0.0045 per audio min (realtime only)' for nemotron-3.5-asr-streaming-0.6b. The catalog value of $0.0045 matches the docs only
- `together-nemotron-3-asr-streaming`: Together's own sources disagree. together.ai/pricing and together.ai/models/nemotron-3-asr-streaming-0-6b say $0.0015/min; the docs serverless catalog says '$0.0045 per audio min (realtime only)'. The catalog value of $0.0015 matches the pricing page only
- Azure MAI-Transcribe-2 stays at its $0.10/hr promotional rate through 2026-12-31. The Retail Prices API already lists a $0.54/hr MAI-Transcribe-2 meter effective 2026-10-01, which is probably the rate after the promotion, but no official page says so yet.
- Sarvam-105B's introductory rate ends 2026-12-31, and the regular rate is not published. The October changelog showed ₹15 input / ₹5 cached / ₹60 output before the promotion.

### Upcoming dates

The app hides each model on its shutdown date. The strict validator flags ended promotions so the next refresh re-prices them.

| Date | Event | Cat | Model |
| --- | --- | --- | --- |
| 2026-12-03 | Shutdown | LLM | Gemini Omni 1.1 Flash · Google Gemini (`google-gemini-omni-1-1-flash`) |
| 2026-12-09 | Shutdown | LLM | DeepSeek V4 Pro (0813) · Together AI (`together-deepseek-v4-pro-0813`) |
| 2026-12-09 | Shutdown | LLM | GPT-OSS 120B · Together AI (`together-gpt-oss-120b`) |
| 2026-12-11 | Shutdown | LLM | GPT-5 mini · OpenAI (`openai-gpt-5-mini`) |
| 2026-12-11 | Shutdown | LLM | GPT-5 nano · OpenAI (`openai-gpt-5-nano`) |
| 2026-12-11 | Shutdown | LLM | GPT-5 pro · OpenAI (`openai-gpt-5-pro`) |
| 2026-12-11 | Shutdown | LLM | GPT-5 · OpenAI (`openai-gpt-5`) |
| 2026-12-11 | Shutdown | LLM | o3 · OpenAI (`openai-o3`) |
| 2026-12-11 | Shutdown | LLM | o3-pro · OpenAI (`openai-o3-pro`) |
| 2026-12-15 | Shutdown | STT | stt-async-v5 (batch/file) · Soniox (`soniox-stt-async-v5`) |
| 2026-12-15 | Shutdown | STT | stt-rt-v5 (real-time streaming) · Soniox (`soniox-stt-rt-v5`) |
| 2026-12-18 | Shutdown | TTS | Gemini 3.1 Flash TTS · Google Gemini (`google-gemini-3-1-flash-tts-preview`) |
| 2026-12-31 | Promo/intro rate ends | LLM | DeepSeek V4.1 Flash 1017 (hosted) · Sarvam (`sarvam-deepseek-v4-1-flash-1017`) |
| 2026-12-31 | Promo/intro rate ends | LLM | Gemini 3.6 Flash · Google Gemini (`google-gemini-3-6-flash`) |
| 2026-12-31 | Promo/intro rate ends | LLM | Gemini 3.8 Flash · Google Gemini (`google-gemini-3-8-flash`) |
| 2026-12-31 | Promo/intro rate ends | LLM | Sarvam-105B Chat · Sarvam (`sarvam-105b-conversations`) |
| 2026-12-31 | Promo/intro rate ends | LLM | Sarvam-105B · Sarvam (`sarvam-105b`) |
| 2026-12-31 | Promo/intro rate ends | STT | Gemini 3.6 Flash transcription · Google Gemini (`google-gemini-3-6-flash-stt`) |
| 2026-12-31 | Promo/intro rate ends | STT | Gemini 3.8 Flash transcription · Google Gemini (`google-gemini-3-8-flash-stt`) |
| 2026-12-31 | Promo/intro rate ends | STT | MAI-Transcribe-2 · Azure (`azure-mai-transcribe-2`) |
| 2026-12-31 | Promo/intro rate ends | TTS | Gemini 3.8 Flash TTS · Google Gemini (`google-gemini-3-8-flash-tts`) |
| 2026-12-31 | Promo/intro rate ends | TTS | Gemini 3.8 Flash-Lite TTS · Google Gemini (`google-gemini-3-8-flash-lite-tts`) |
| 2026-12-31 | Shutdown | LLM | Codestral · Mistral (`mistral-codestral`) |
| 2026-12-31 | Shutdown | LLM | phi-4 · DeepInfra (`deepinfra-phi-4`) |
| 2027-01-06 | Shutdown | TTS | GPT-4o mini TTS · OpenAI (`openai-gpt-4o-mini-tts`) |
| 2027-01-06 | Shutdown | TTS | TTS-1 HD · OpenAI (`openai-tts-1-hd`) |
| 2027-01-06 | Shutdown | TTS | TTS-1 · OpenAI (`openai-tts-1`) |
| 2027-01-14 | Shutdown | LLM | GPT-4.1 mini · OpenAI (`openai-gpt-4-1-mini`) |
| 2027-01-14 | Shutdown | LLM | GPT-4.1 · OpenAI (`openai-gpt-4-1`) |
| 2027-01-14 | Shutdown | LLM | GPT-4o mini · OpenAI (`openai-gpt-4o-mini`) |
| 2027-01-14 | Shutdown | LLM | GPT-4o · OpenAI (`openai-gpt-4o`) |
| 2027-01-22 | Shutdown | LLM | Claude Opus 4.5 · Anthropic (`anthropic-claude-opus-4-5`) |
| 2027-02-13 | Promo/intro rate ends | STT | Flux (conversational, English) · Deepgram (`deepgram-flux`) |
| 2027-02-13 | Promo/intro rate ends | STT | Nova-3 (streaming) · Deepgram (`deepgram-nova-3`) |
| 2027-02-13 | Promo/intro rate ends | STT | Nova-3 Multilingual (streaming) · Deepgram (`deepgram-nova-3-multilingual`) |
| 2027-02-26 | Shutdown | STT | GPT-4o Transcribe (legacy) · OpenAI (`openai-gpt-4o-transcribe`) |
| 2027-02-26 | Shutdown | STT | GPT-4o Transcribe Diarize (legacy) · OpenAI (`openai-gpt-4o-transcribe-diarize`) |
| 2027-02-26 | Shutdown | STT | GPT-4o mini Transcribe (legacy) · OpenAI (`openai-gpt-4o-mini-transcribe`) |
| 2027-02-26 | Shutdown | STT | Whisper-1 (legacy) · OpenAI (`openai-whisper-1`) |
| 2027-03-31 | Shutdown | TTS | Gemini 2.5 Flash Native Audio (Live) · Google Gemini (`google-gemini-2-5-flash-native-audio`) |
| 2027-04-01 | Shutdown | LLM | GPT-5.1 · OpenAI (`openai-gpt-5-1`) |
| 2027-04-01 | Shutdown | LLM | GPT-5.3-Codex · OpenAI (`openai-gpt-5-3-codex`) |
| 2027-04-01 | Shutdown | LLM | GPT-5.4 nano · OpenAI (`openai-gpt-5-4-nano`) |
| 2027-04-30 | Shutdown | LLM | Mistral Large 3 · Mistral (`mistral-large-3`) |
| 2027-04-30 | Shutdown | LLM | Mistral Medium 3.5 · Mistral (`mistral-medium-3-5`) |
| 2027-04-30 | Shutdown | STT | Voxtral Mini Transcribe 2 · Mistral (`mistral-voxtral-mini-transcribe-2`) |
| 2027-04-30 | Shutdown | STT | Voxtral Mini Transcribe Realtime · Mistral (`mistral-voxtral-mini-realtime`) |
| 2027-04-30 | Shutdown | TTS | Voxtral Mini TTS · Mistral (`mistral-voxtral-mini-tts`) |
| 2027-05-07 | Shutdown | LLM | Gemini 3.1 Flash-Lite · Google Gemini (`google-gemini-3-1-flash-lite`) |
| 2027-05-07 | Shutdown | STT | Gemini 3.1 Flash-Lite transcription · Google Gemini (`google-gemini-3-1-flash-lite-stt`) |
