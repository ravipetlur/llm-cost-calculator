import type { LLMModel, STTModel, TTSModel } from '../types'

/**
 * Default list prices in USD, standard pay-as-you-go public rates,
 * researched and cross-verified against official vendor pricing pages.
 * Override any of these in Settings for enterprise/contracted rates.
 *
 * Excluded: models with no published price (GPT-5.4-cyber, Qwen3-VL 32B),
 * out-of-scope verticals (Gemini Robotics-ER, Google medical STT), and
 * legacy existing-deployments-only rates (Deepgram Enhanced/Base).
 *
 * Gemini TTS is token-billed; per-1k-char rates are derived assuming
 * 1k chars ≈ 250 text tokens ≈ 66.7s of speech ≈ 1,667 audio tokens
 * (Google: 25 audio tokens/sec). Gemini STT rates are derived from
 * audio-input tokens (32 tokens/sec); transcript output tokens add
 * roughly $0.0001–0.002/min extra depending on the model.
 *
 * Sarvam quotes INR-native prices (kept in notes); USD figures are
 * converted at 95.3 INR/USD (spot was 95.35 on 2026-08-08).
 */
export const PRICING_AS_OF = '2026-08-08'

export const LLM_MODELS: LLMModel[] = [
  // OpenAI — https://developers.openai.com/api/docs/pricing
  { id: 'openai-gpt-5-6-sol', provider: 'OpenAI', name: 'GPT-5.6 Sol', inputPerM: 5, outputPerM: 30, cachedInputPerM: 0.5, notes: 'Current flagship (gpt-5.6 alias); 1M-token context', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5.6-sol' },
  { id: 'openai-gpt-5-6-terra', provider: 'OpenAI', name: 'GPT-5.6 Terra', inputPerM: 2, outputPerM: 12, cachedInputPerM: 0.2, notes: 'Mid-tier of the 5.6 family; 1M-token context; 20% price cut 2026-07-30', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5.6-terra' },
  { id: 'openai-gpt-5-6-luna', provider: 'OpenAI', name: 'GPT-5.6 Luna', inputPerM: 0.2, outputPerM: 1.2, cachedInputPerM: 0.02, notes: 'High-volume tier of the 5.6 family; 1M-token context; 80% price cut 2026-07-30', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5.6-luna' },
  { id: 'openai-gpt-5-5', provider: 'OpenAI', name: 'GPT-5.5', inputPerM: 5, outputPerM: 30, cachedInputPerM: 0.5, notes: 'Superseded as flagship by GPT-5.6 Sol; same rates', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-5-pro', provider: 'OpenAI', name: 'GPT-5.5 pro', inputPerM: 30, outputPerM: 180, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-4', provider: 'OpenAI', name: 'GPT-5.4', inputPerM: 2.5, outputPerM: 15, cachedInputPerM: 0.25, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-4-mini', provider: 'OpenAI', name: 'GPT-5.4 mini', inputPerM: 0.75, outputPerM: 4.5, cachedInputPerM: 0.075, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-4-nano', provider: 'OpenAI', name: 'GPT-5.4 nano', inputPerM: 0.2, outputPerM: 1.25, cachedInputPerM: 0.02, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-4-pro', provider: 'OpenAI', name: 'GPT-5.4 pro', inputPerM: 30, outputPerM: 180, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-3-codex', provider: 'OpenAI', name: 'GPT-5.3-Codex', inputPerM: 1.75, outputPerM: 14, cachedInputPerM: 0.175, notes: 'Agentic coding model', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-chat-latest', provider: 'OpenAI', name: 'chat-latest', inputPerM: 5, outputPerM: 30, cachedInputPerM: 0.5, notes: 'Alias tracking the ChatGPT production model; same rates as GPT-5.5', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5', provider: 'OpenAI', name: 'GPT-5', inputPerM: 1.25, outputPerM: 10, cachedInputPerM: 0.125, notes: 'API shutdown 2026-12-11', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5' },
  { id: 'openai-gpt-5-mini', provider: 'OpenAI', name: 'GPT-5 mini', inputPerM: 0.25, outputPerM: 2, cachedInputPerM: 0.025, notes: 'API shutdown 2026-12-11', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5-mini' },
  { id: 'openai-gpt-5-nano', provider: 'OpenAI', name: 'GPT-5 nano', inputPerM: 0.05, outputPerM: 0.4, cachedInputPerM: 0.005, notes: 'API shutdown 2026-12-11', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5-nano' },
  { id: 'openai-gpt-4-1', provider: 'OpenAI', name: 'GPT-4.1', inputPerM: 2, outputPerM: 8, cachedInputPerM: 0.5, sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-4.1' },
  { id: 'openai-gpt-4-1-mini', provider: 'OpenAI', name: 'GPT-4.1 mini', inputPerM: 0.4, outputPerM: 1.6, cachedInputPerM: 0.1, sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-4.1-mini' },
  { id: 'openai-gpt-4-1-nano', provider: 'OpenAI', name: 'GPT-4.1 nano', inputPerM: 0.1, outputPerM: 0.4, cachedInputPerM: 0.025, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-4.1-nano' },
  { id: 'openai-gpt-4o', provider: 'OpenAI', name: 'GPT-4o', inputPerM: 2.5, outputPerM: 10, cachedInputPerM: 1.25, sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-4o' },
  { id: 'openai-gpt-4o-mini', provider: 'OpenAI', name: 'GPT-4o mini', inputPerM: 0.15, outputPerM: 0.6, cachedInputPerM: 0.075, sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-4o-mini' },
  { id: 'openai-o3', provider: 'OpenAI', name: 'o3', inputPerM: 2, outputPerM: 8, cachedInputPerM: 0.5, notes: 'API shutdown 2026-12-11', sourceUrl: 'https://developers.openai.com/api/docs/models/o3' },
  { id: 'openai-o3-pro', provider: 'OpenAI', name: 'o3-pro', inputPerM: 20, outputPerM: 80, notes: 'API shutdown 2026-12-11', sourceUrl: 'https://developers.openai.com/api/docs/models/o3-pro' },
  { id: 'openai-o4-mini', provider: 'OpenAI', name: 'o4-mini', inputPerM: 1.1, outputPerM: 4.4, cachedInputPerM: 0.275, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/models/o4-mini' },

  // Google Gemini — https://ai.google.dev/gemini-api/docs/pricing (paid tier, text; base ≤200k tier)
  { id: 'google-gemini-3-6-flash', provider: 'Google Gemini', name: 'Gemini 3.6 Flash', inputPerM: 1.5, outputPerM: 7.5, cachedInputPerM: 0.15, notes: 'Newest Flash; cheaper output than 3.5 Flash', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-5-flash', provider: 'Google Gemini', name: 'Gemini 3.5 Flash', inputPerM: 1.5, outputPerM: 9, cachedInputPerM: 0.15, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-5-flash-lite', provider: 'Google Gemini', name: 'Gemini 3.5 Flash-Lite', inputPerM: 0.3, outputPerM: 2.5, cachedInputPerM: 0.03, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-omni-flash-preview', provider: 'Google Gemini', name: 'Gemini Omni Flash', inputPerM: 1.5, outputPerM: 9, preview: true, notes: 'Omni multimodal; video output $17.50/1M priced separately', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-pro-preview', preview: true, provider: 'Google Gemini', name: 'Gemini 3.1 Pro Preview', inputPerM: 2, outputPerM: 12, cachedInputPerM: 0.2, notes: 'Prompts ≤200k tokens; $4/$18 above', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-flash-lite', provider: 'Google Gemini', name: 'Gemini 3.1 Flash-Lite', inputPerM: 0.25, outputPerM: 1.5, cachedInputPerM: 0.025, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-flash-preview', preview: true, provider: 'Google Gemini', name: 'Gemini 3 Flash Preview', inputPerM: 0.5, outputPerM: 3, cachedInputPerM: 0.05, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-pro', provider: 'Google Gemini', name: 'Gemini 2.5 Pro', inputPerM: 1.25, outputPerM: 10, cachedInputPerM: 0.125, notes: 'Prompts ≤200k tokens; $2.50/$15 above', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash', provider: 'Google Gemini', name: 'Gemini 2.5 Flash', inputPerM: 0.3, outputPerM: 2.5, cachedInputPerM: 0.03, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-lite', provider: 'Google Gemini', name: 'Gemini 2.5 Flash-Lite', inputPerM: 0.1, outputPerM: 0.4, cachedInputPerM: 0.01, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-computer-use-preview', provider: 'Google Gemini', name: 'Gemini 2.5 Computer Use', inputPerM: 1.25, outputPerM: 10, preview: true, notes: 'Browser/computer-use agent; ≤200k tokens, $2.50/$15 above', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },

  // Anthropic — https://platform.claude.com/docs/en/about-claude/pricing (cache reads 0.1x input; 5-min cache writes billed extra at 1.25x input, not modeled here)
  { id: 'anthropic-claude-sonnet-5', provider: 'Anthropic', name: 'Claude Sonnet 5', inputPerM: 3, outputPerM: 15, cachedInputPerM: 0.3, notes: 'Standard rate from 2026-09-01; intro $2/$10/$0.20 through 2026-08-31', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-haiku-4-5', provider: 'Anthropic', name: 'Claude Haiku 4.5', inputPerM: 1, outputPerM: 5, cachedInputPerM: 0.1, notes: 'Cheap tier with strong cache-read economics for repeated system prompts', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },

  // Cerebras — https://www.cerebras.ai/pricing (fastest inference; caching is free but cached tokens bill at the standard input rate)
  { id: 'cerebras-gemma-4-31b', provider: 'Cerebras', name: 'Gemma 4 31B', inputPerM: 0.99, outputPerM: 1.49, preview: true, notes: '~1,800 tok/s; multimodal (text+image in); public preview; no prompt caching', sourceUrl: 'https://www.cerebras.ai/pricing' },
  { id: 'cerebras-gpt-oss-120b', provider: 'Cerebras', name: 'GPT-OSS 120B', inputPerM: 0.35, outputPerM: 0.75, notes: '~3,000 tok/s; production; 131k context on paid tier', sourceUrl: 'https://www.cerebras.ai/pricing' },

  // Groq — https://groq.com/pricing (production models; Qwen is Preview on GroqCloud)
  { id: 'groq-llama-3-1-8b-instant', provider: 'Groq', name: 'Llama 3.1 8B Instant', inputPerM: 0.05, outputPerM: 0.08, notes: '~560 tok/s; production; 131k context', sourceUrl: 'https://groq.com/pricing' },
  { id: 'groq-gpt-oss-20b', provider: 'Groq', name: 'GPT-OSS 20B', inputPerM: 0.075, outputPerM: 0.3, notes: '~1,000 tok/s; production', sourceUrl: 'https://groq.com/pricing' },
  { id: 'groq-gpt-oss-120b', provider: 'Groq', name: 'GPT-OSS 120B', inputPerM: 0.15, outputPerM: 0.6, notes: '~500 tok/s; production', sourceUrl: 'https://groq.com/pricing' },
  { id: 'groq-qwen3-6-27b', preview: true, provider: 'Groq', name: 'Qwen 3.6 27B', inputPerM: 0.6, outputPerM: 3, notes: 'Preview model on GroqCloud; ~500 tok/s', sourceUrl: 'https://groq.com/pricing' },

  // Together AI — https://www.together.ai/pricing
  { id: 'together-gpt-oss-20b', provider: 'Together AI', name: 'GPT-OSS 20B', inputPerM: 0.05, outputPerM: 0.2, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-deepseek-v4-flash', provider: 'Together AI', name: 'DeepSeek V4 Flash', inputPerM: 0.14, outputPerM: 0.28, cachedInputPerM: 0.03, sourceUrl: 'https://www.together.ai/pricing' },

  // Fireworks AI — https://docs.fireworks.ai/serverless/pricing (standard tier; Priority tier costs more for lower latency; batch 50% off)
  { id: 'fireworks-gpt-oss-20b', provider: 'Fireworks', name: 'GPT-OSS 20B', inputPerM: 0.07, outputPerM: 0.3, cachedInputPerM: 0.035, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-deepseek-v4-flash', provider: 'Fireworks', name: 'DeepSeek V4 Flash', inputPerM: 0.14, outputPerM: 0.28, cachedInputPerM: 0.028, notes: 'Priority tier $0.21/$0.42 for lower latency', sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },

  // DeepInfra — https://deepinfra.com/pricing (cheapest floor; Priority tier 1.5x for lower latency, Flex 0.8x)
  { id: 'deepinfra-llama-3-1-8b-turbo', provider: 'DeepInfra', name: 'Llama 3.1 8B Turbo', inputPerM: 0.02, outputPerM: 0.04, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-mistral-nemo-12b', provider: 'DeepInfra', name: 'Mistral Nemo 12B', inputPerM: 0.019, outputPerM: 0.03, notes: 'Cheapest hosted model in this list', sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-mistral-small-24b', provider: 'DeepInfra', name: 'Mistral Small 24B', inputPerM: 0.05, outputPerM: 0.08, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v4-flash', provider: 'DeepInfra', name: 'DeepSeek V4 Flash', inputPerM: 0.09, outputPerM: 0.18, cachedInputPerM: 0.018, sourceUrl: 'https://deepinfra.com/pricing' },

  // Mistral — https://mistral.ai/pricing (cached input −90%; batch −50%)
  { id: 'mistral-ministral-3-8b', provider: 'Mistral', name: 'Ministral 3 8B', inputPerM: 0.15, outputPerM: 0.15, cachedInputPerM: 0.015, sourceUrl: 'https://mistral.ai/pricing' },
  { id: 'mistral-small-4', provider: 'Mistral', name: 'Mistral Small 4', inputPerM: 0.15, outputPerM: 0.6, cachedInputPerM: 0.015, sourceUrl: 'https://mistral.ai/pricing' },

  // Sarvam AI — https://docs.sarvam.ai/api/getting-started/pricing (INR-native, converted at 95.3; repriced sharply upward and 30B deprecated, Jul/Aug 2026)
  { id: 'sarvam-105b', provider: 'Sarvam', name: 'Sarvam-105B', inputPerM: 0.307, outputPerM: 0.768, cachedInputPerM: 0.115, notes: '₹29.28 in / ₹73.2 out / ₹10.98 cached per 1M tokens; repriced ~7x up from ₹4/₹16 (Jul 2026)', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-gemma-4-31b', provider: 'Sarvam', name: 'Gemma 4 31B (hosted)', inputPerM: 0.384, outputPerM: 0.96, cachedInputPerM: 0.144, preview: true, notes: '₹36.6 in / ₹91.5 out / ₹13.73 cached per 1M tokens; beta', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
]

export const STT_MODELS: STTModel[] = [
  // Google Cloud Speech-to-Text — https://cloud.google.com/speech-to-text/pricing
  { id: 'google-chirp-2', provider: 'Google', name: 'Chirp 2 (Speech-to-Text v2)', perMinute: 0.016, notes: 'First 500k min/mo; volume tiers down to $0.004/min', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-chirp-3', provider: 'Google', name: 'Chirp 3 (Speech-to-Text v2)', perMinute: 0.016, notes: 'Same V2 standard recognition rate as Chirp 2', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-chirp', provider: 'Google', name: 'Chirp (first-gen)', perMinute: 0.016, notes: 'Billed under the same V2 standard recognition SKU and volume tiers', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-stt-v2-dynamic-batch', provider: 'Google', name: 'STT v2 Dynamic Batch', perMinute: 0.003, notes: 'Non-realtime (~24h) batch for any v2 standard model incl. Chirp', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-stt-v1-standard', provider: 'Google', name: 'STT v1 Standard (legacy)', perMinute: 0.024, notes: '$0.016/min with data-logging opt-in; first 60 min/mo free', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },

  // Gemini API audio transcription — derived from audio-input token rates (32 tok/s); output tokens extra
  { id: 'google-gemini-3-5-flash-stt', provider: 'Google Gemini', name: 'Gemini 3.5 Flash transcription', perMinute: 0.00288, notes: 'Derived: $1.50/1M audio-in tokens; transcript output adds ~$0.0018/min', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-flash-preview-stt', provider: 'Google Gemini', name: 'Gemini 3 Flash transcription', perMinute: 0.00192, preview: true, notes: 'Derived: $1.00/1M audio-in tokens; output extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-flash-lite-stt', provider: 'Google Gemini', name: 'Gemini 3.1 Flash-Lite transcription', perMinute: 0.00096, notes: 'Derived: $0.50/1M audio-in tokens; cheapest current-gen Gemini STT', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-stt', provider: 'Google Gemini', name: 'Gemini 2.5 Flash transcription', perMinute: 0.00192, notes: 'Derived: $1.00/1M audio-in tokens; output extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-lite-stt', provider: 'Google Gemini', name: 'Gemini 2.5 Flash-Lite transcription', perMinute: 0.000576, notes: 'Derived: $0.30/1M audio-in tokens; output extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },

  // Deepgram — https://deepgram.com/pricing (pay-as-you-go rates; cheaper Growth-plan rates in notes; Nova-2 and Whisper delisted Aug 2026)
  { id: 'deepgram-nova-3', provider: 'Deepgram', name: 'Nova-3 (streaming)', perMinute: 0.0048, notes: 'Pay-as-you-go; Growth plan $0.0042/min', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-nova-3-multilingual', provider: 'Deepgram', name: 'Nova-3 Multilingual (streaming)', perMinute: 0.0058, notes: 'Pay-as-you-go; Growth plan $0.0050/min; auto language detection', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-flux', provider: 'Deepgram', name: 'Flux (conversational, English)', perMinute: 0.0065, notes: 'Pay-as-you-go; Growth plan $0.0057/min; built for voice agents', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-flux-multilingual', provider: 'Deepgram', name: 'Flux Multilingual (conversational)', perMinute: 0.0078, notes: 'Pay-as-you-go; Growth plan $0.0068/min; turn detection + interruption handling', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-nova-3-prerecorded', provider: 'Deepgram', name: 'Nova-3 (pre-recorded/batch)', perMinute: 0.0043, notes: 'Multilingual pre-recorded $0.0052/min; rate ambiguous on the restructured Aug-2026 pricing page — verify before quoting', sourceUrl: 'https://deepgram.com/pricing' },

  // Azure AI Speech — https://azure.microsoft.com/en-us/pricing/details/speech/ (East US)
  { id: 'azure-stt-standard', provider: 'Azure', name: 'Azure STT (standard realtime)', perMinute: 0.0167, notes: '$1.00 per audio hour, East US; commitment tiers cheaper', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-fast-transcription', provider: 'Azure', name: 'Fast Transcription (file)', perMinute: 0.006, notes: '$0.36/hr; synchronous faster-than-realtime file transcription', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-batch-transcription', provider: 'Azure', name: 'Batch transcription', perMinute: 0.003, notes: '$0.18/hr; async batch of stored audio', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-custom-speech-realtime', provider: 'Azure', name: 'Custom Speech (realtime)', perMinute: 0.02, notes: '$1.20/hr + endpoint hosting ~$1.29/day', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },

  // Sarvam AI — endpoint-priced ₹30/hr regardless of model; billed per second
  { id: 'sarvam-saaras-v3', provider: 'Sarvam', name: 'Saaras v3 (STT)', perMinute: 0.0052, notes: '₹30/hr billed per second; same price for streaming and batch', sourceUrl: 'https://www.sarvam.ai/api-pricing' },
  { id: 'sarvam-saarika-v2-5', provider: 'Sarvam', name: 'Saarika v2.5 (STT, legacy)', perMinute: 0.0052, notes: '₹30/hr; deprecation announced — Sarvam recommends Saaras v3', sourceUrl: 'https://docs.sarvam.ai/api-reference-docs/speech-to-text/transcribe' },
  { id: 'sarvam-stt-diarization', provider: 'Sarvam', name: 'STT + Diarization', perMinute: 0.0079, notes: '₹45/hr (+₹15/hr for speaker identification)', sourceUrl: 'https://www.sarvam.ai/api-pricing' },
  { id: 'sarvam-saaras-translate', provider: 'Sarvam', name: 'Saaras STT-translate', perMinute: 0.0052, notes: '₹30/hr; transcribe + translate in one call; ₹45/hr with diarization', sourceUrl: 'https://www.sarvam.ai/api-pricing' },

  // Soniox — token-billed; per-minute derived from Soniox's published conversions (30k audio-in + 15k text-out tokens/hr)
  { id: 'soniox-stt-rt-v5', provider: 'Soniox', name: 'stt-rt-v5 (real-time streaming)', perMinute: 0.002, notes: '$0.12/hr exact; diarization, language ID and 60+ language translation bundled', sourceUrl: 'https://soniox.com/pricing' },
  { id: 'soniox-stt-async-v5', provider: 'Soniox', name: 'stt-async-v5 (batch/file)', perMinute: 0.00167, notes: '$0.10/hr; diarization and translation included', sourceUrl: 'https://soniox.com/pricing' },
]

export const TTS_MODELS: TTSModel[] = [
  // Azure AI Speech — East US
  { id: 'azure-neural', provider: 'Azure', name: 'Azure Neural TTS', per1kChars: 0.015, notes: '$15/1M chars, East US; commitment tiers down to $6/1M', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-neural-hd', provider: 'Azure', name: 'Azure Neural HD TTS', per1kChars: 0.022, notes: '$22/1M chars, East US (cut from $30 in Mar 2026)', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },

  // ElevenLabs — direct API usage-based rates
  { id: 'elevenlabs-flash', provider: 'ElevenLabs', name: 'ElevenLabs Flash / Turbo', per1kChars: 0.05, notes: 'Flat $0.05/1k API rate at every plan tier (billed in USD, not credits)', sourceUrl: 'https://elevenlabs.io/pricing/api' },
  { id: 'elevenlabs-multilingual', provider: 'ElevenLabs', name: 'ElevenLabs Multilingual v2/v3', per1kChars: 0.1, notes: 'Flat $0.10/1k API rate at every plan tier; Eleven v3 same rate', sourceUrl: 'https://elevenlabs.io/pricing/api' },

  // Cartesia — effective Scale-plan rates (1 credit/char); plans reshuffled Aug 2026: Pro $5/mo (100k credits), new Startup $49/mo (1.25M ≈ $0.0392/1k)
  { id: 'cartesia-sonic', provider: 'Cartesia', name: 'Cartesia Sonic 3.5', per1kChars: 0.0374, notes: 'Scale plan effective rate ($299/mo ÷ 8M credits); Startup ~$0.0392/1k, Pro $0.05/1k', sourceUrl: 'https://www.cartesia.ai/pricing' },
  { id: 'cartesia-sonic-turbo', provider: 'Cartesia', name: 'Cartesia Sonic Turbo', per1kChars: 0.0374, notes: 'Ultra-low latency (~40ms); same 1 credit/char rate as Sonic 3.5; no longer shown on the Aug-2026 pricing page — verify availability', sourceUrl: 'https://www.cartesia.ai/pricing' },

  // Gemini TTS — token-billed; effective $/1k chars derived (see file header)
  { id: 'google-gemini-3-1-flash-tts-preview', provider: 'Google Gemini', name: 'Gemini 3.1 Flash TTS', per1kChars: 0.0336, preview: true, notes: 'Derived: $1/1M text-in + $20/1M audio-out tokens; batch mode 50% off', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-pro-tts', provider: 'Google Gemini', name: 'Gemini 2.5 Pro TTS', per1kChars: 0.0336, preview: true, notes: 'Derived: $1/1M text-in + $20/1M audio-out tokens; multi-speaker capable', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-tts', provider: 'Google Gemini', name: 'Gemini 2.5 Flash TTS', per1kChars: 0.0168, preview: true, notes: 'Derived: $0.50/1M text-in + $10/1M audio-out tokens', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-lite-tts', provider: 'Google Gemini', name: 'Gemini 2.5 Flash-Lite TTS', per1kChars: 0.0168, preview: true, notes: 'Same token rates as 2.5 Flash TTS', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-gemini-2-5-flash-native-audio', provider: 'Google Gemini', name: 'Gemini 2.5 Flash Native Audio (Live)', per1kChars: 0.0201, preview: true, notes: 'Conversational Live API model, not batch TTS; $12/1M audio-out tokens', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-flash-live', provider: 'Google Gemini', name: 'Gemini 3.1 Flash Live', per1kChars: 0.0202, preview: true, notes: 'Conversational Live API model; $0.75/1M text-in + $12/1M audio-out tokens', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },

  // Google Cloud Text-to-Speech — per-character billing
  { id: 'google-cloud-tts-chirp3-hd', provider: 'Google Cloud', name: 'Chirp 3: HD voices', per1kChars: 0.03, notes: '$30/1M chars; free tier 1M chars/mo; current flagship voice line', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-instant-custom', provider: 'Google Cloud', name: 'Instant custom voice', per1kChars: 0.06, notes: '$60/1M chars; instantly-cloned custom voices; no free tier', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-studio', provider: 'Google Cloud', name: 'Studio voices (legacy)', per1kChars: 0.16, notes: '$160/1M chars; free tier 1M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-neural2', provider: 'Google Cloud', name: 'Neural2 voices (legacy)', per1kChars: 0.016, notes: '$16/1M chars; free tier 1M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-polyglot', provider: 'Google Cloud', name: 'Polyglot voices', per1kChars: 0.016, preview: true, notes: 'Same $16/1M rate as Neural2', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-wavenet', provider: 'Google Cloud', name: 'WaveNet voices (legacy)', per1kChars: 0.004, notes: '$4/1M chars; free tier 4M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-standard', provider: 'Google Cloud', name: 'Standard voices (legacy)', per1kChars: 0.004, notes: '$4/1M chars; cheapest Google TTS; free tier 4M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },

  // Sarvam AI — INR-native, converted at 95.3
  { id: 'sarvam-bulbul-v2', provider: 'Sarvam', name: 'Bulbul v2', per1kChars: 0.0157, notes: '₹15/10k chars; REST + WebSocket streaming at the same price', sourceUrl: 'https://www.sarvam.ai/api-pricing' },
  { id: 'sarvam-bulbul-v3', provider: 'Sarvam', name: 'Bulbul v3', per1kChars: 0.0315, preview: true, notes: '₹30/10k chars, beta pricing; 11 Indian languages', sourceUrl: 'https://docs.sarvam.ai/api-reference-docs/pricing' },

  // Soniox — token-billed; derived at Soniox's own conversions (1 char ≈ 0.3 text tokens, 1k chars ≈ 600 audio-out tokens)
  { id: 'soniox-tts-rt-v1', provider: 'Soniox', name: 'tts-rt-v1 (real-time)', per1kChars: 0.0141, notes: 'Derived: $4/1M text-in + $21.50/1M audio-out tokens (~$0.70/hr of speech); 60+ languages', sourceUrl: 'https://soniox.com/pricing' },
]

export const DEFAULT_SELECTION = {
  llmId: 'openai-gpt-5-4-mini',
  sttId: 'deepgram-nova-3',
  ttsId: 'elevenlabs-flash',
}
