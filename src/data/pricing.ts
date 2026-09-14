import type { LLMModel, STTModel, TTSModel } from '../types'

/**
 * Public standard API rates in USD, verified 2026-09-14.
 * See docs/pricing-2026-09-14.md for sources, lifecycle decisions and scope.
 * Each row links to its provider's price list. Custom rates belong in Settings.
 *
 * LLMs use text input/output rates at the base context tier. Cache values are
 * read rates only; cache writes/storage, tools and higher context tiers are extra.
 * Free credits, taxes, volume/priority/batch discounts are excluded unless noted.
 * Announced retirements remain selectable until their shutdown date.
 *
 * Derived speech rates are estimates, rounded to six decimals:
 * - Gemini transcription: 32 audio tokens/s + 175 transcript tokens/min.
 *   Dedicated Transcribe models use the provider's published minute estimate.
 * - Gemini TTS: 250 text tokens + (1000 / 15) * 25 audio tokens per 1k chars.
 * - OpenAI mini TTS: same text/speech assumptions, with 20 audio tokens/s.
 * - Soniox: provider token conversions, including transcript/text input costs.
 * - Cartesia: effective Scale subscription rate ($299 / 8M credits), assuming
 *   full utilization; minimum monthly charge and overages are not modeled.
 * - Sarvam: native INR prices converted at a fixed 95.3 INR/USD assumption.
 *   The Settings FX control changes display currency only, not these USD rates.
 */
export const PRICING_AS_OF = '2026-09-14'

export const LLM_MODELS: LLMModel[] = [
  // OpenAI
  { id: 'openai-gpt-6-astra', provider: 'OpenAI', name: 'GPT-6 Astra', inputPerM: 10, outputPerM: 50, cachedInputPerM: 1, notes: '≤272k input tokens; long context $20/$75; cache writes extra', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-6-sol', provider: 'OpenAI', name: 'GPT-5.6 Sol', inputPerM: 4, outputPerM: 20, cachedInputPerM: 0.4, notes: 'Promotional rate through at least 2026-11-21; ≤272k input tokens; long context $8/$30; cache writes extra', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5.6-sol' },
  { id: 'openai-gpt-5-6-terra', provider: 'OpenAI', name: 'GPT-5.6 Terra', inputPerM: 2, outputPerM: 12, cachedInputPerM: 0.2, notes: '≤272k input tokens; long context $4/$18; cache writes extra', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5.6-terra' },
  { id: 'openai-gpt-5-6-luna', provider: 'OpenAI', name: 'GPT-5.6 Luna', inputPerM: 0.2, outputPerM: 1.2, cachedInputPerM: 0.02, notes: '≤272k input tokens; long context $0.40/$1.80; cache writes extra', sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-5.6-luna' },
  { id: 'openai-gpt-5-5', provider: 'OpenAI', name: 'GPT-5.5', inputPerM: 5, outputPerM: 30, cachedInputPerM: 0.5, notes: '≤272k input tokens; long context $10/$45', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-5-pro', provider: 'OpenAI', name: 'GPT-5.5 pro', inputPerM: 30, outputPerM: 180, sourceUrl: 'https://developers.openai.com/api/docs/pricing', notes: '≤272k input tokens; long context $60/$270' },
  { id: 'openai-gpt-5-4', provider: 'OpenAI', name: 'GPT-5.4', inputPerM: 2.5, outputPerM: 15, cachedInputPerM: 0.25, sourceUrl: 'https://developers.openai.com/api/docs/pricing', notes: '≤272k input tokens; long context $5/$22.50' },
  { id: 'openai-gpt-5-4-mini', provider: 'OpenAI', name: 'GPT-5.4 mini', inputPerM: 0.75, outputPerM: 4.5, cachedInputPerM: 0.075, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-4-nano', provider: 'OpenAI', name: 'GPT-5.4 nano', inputPerM: 0.2, outputPerM: 1.25, cachedInputPerM: 0.02, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-4-pro', provider: 'OpenAI', name: 'GPT-5.4 pro', inputPerM: 30, outputPerM: 180, sourceUrl: 'https://developers.openai.com/api/docs/pricing', notes: '≤272k input tokens; long context $60/$270' },
  { id: 'openai-gpt-5-3-codex', provider: 'OpenAI', name: 'GPT-5.3-Codex', inputPerM: 1.75, outputPerM: 14, cachedInputPerM: 0.175, notes: 'Agentic coding model', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-chat-latest', provider: 'OpenAI', name: 'chat-latest', inputPerM: 5, outputPerM: 30, cachedInputPerM: 0.5, notes: 'Alias for the ChatGPT production model; independently published text rates', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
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
  { id: 'openai-gpt-5-2', provider: 'OpenAI', name: 'GPT-5.2', inputPerM: 1.75, outputPerM: 14, cachedInputPerM: 0.175, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-2-pro', provider: 'OpenAI', name: 'GPT-5.2 pro', inputPerM: 21, outputPerM: 168, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-1', provider: 'OpenAI', name: 'GPT-5.1', inputPerM: 1.25, outputPerM: 10, cachedInputPerM: 0.125, sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-5-pro', provider: 'OpenAI', name: 'GPT-5 pro', inputPerM: 15, outputPerM: 120, notes: 'API shutdown 2026-12-11', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-o1', provider: 'OpenAI', name: 'o1', inputPerM: 15, outputPerM: 60, cachedInputPerM: 7.5, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-o1-pro', provider: 'OpenAI', name: 'o1-pro', inputPerM: 150, outputPerM: 600, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-o3-mini', provider: 'OpenAI', name: 'o3-mini', inputPerM: 1.1, outputPerM: 4.4, cachedInputPerM: 0.55, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-4-turbo', provider: 'OpenAI', name: 'GPT-4 Turbo', inputPerM: 10, outputPerM: 30, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-4', provider: 'OpenAI', name: 'GPT-4', inputPerM: 30, outputPerM: 60, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-3-5-turbo', provider: 'OpenAI', name: 'GPT-3.5 Turbo', inputPerM: 0.5, outputPerM: 1.5, notes: 'API shutdown 2026-10-23', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },

  // Google Gemini
  { id: 'google-gemini-3-8-flash', provider: 'Google Gemini', name: 'Gemini 3.8 Flash', inputPerM: 0.75, outputPerM: 3.75, cachedInputPerM: 0.075, notes: 'Introductory rate through 2026-12-31; $1.50 input / $7.50 output / $0.15 cached from 2027-01-01', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-7-flash', provider: 'Google Gemini', name: 'Gemini 3.7 Flash', inputPerM: 0.75, outputPerM: 3.75, cachedInputPerM: 0.075, notes: 'Introductory rate through 2026-12-31; $1.50 input / $7.50 output / $0.15 cached from 2027-01-01', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-omni-1-1-flash', provider: 'Google Gemini', name: 'Gemini Omni 1.1 Flash', inputPerM: 1.5, outputPerM: 9, notes: 'Text rates only; video output billed separately', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-6-flash', provider: 'Google Gemini', name: 'Gemini 3.6 Flash', inputPerM: 0.75, outputPerM: 3.75, cachedInputPerM: 0.075, notes: 'Introductory rate through 2026-12-31; $1.50 input / $7.50 output / $0.15 cached from 2027-01-01', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-5-flash', provider: 'Google Gemini', name: 'Gemini 3.5 Flash', inputPerM: 1.5, outputPerM: 9, cachedInputPerM: 0.15, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-5-flash-lite', provider: 'Google Gemini', name: 'Gemini 3.5 Flash-Lite', inputPerM: 0.3, outputPerM: 2.5, cachedInputPerM: 0.03, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-omni-flash-preview', provider: 'Google Gemini', name: 'Gemini Omni Flash Preview', inputPerM: 1.5, outputPerM: 9, preview: true, notes: 'API shutdown 2026-09-30; text rates only', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-pro-preview', preview: true, provider: 'Google Gemini', name: 'Gemini 3.1 Pro Preview', inputPerM: 2, outputPerM: 12, cachedInputPerM: 0.2, notes: 'Prompts ≤200k tokens; $4/$18 above', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-flash-lite', provider: 'Google Gemini', name: 'Gemini 3.1 Flash-Lite', inputPerM: 0.25, outputPerM: 1.5, cachedInputPerM: 0.025, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing', notes: 'Earliest announced shutdown 2027-05-07' },
  { id: 'google-gemini-3-flash-preview', preview: true, provider: 'Google Gemini', name: 'Gemini 3 Flash Preview', inputPerM: 0.5, outputPerM: 3, cachedInputPerM: 0.05, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-pro', provider: 'Google Gemini', name: 'Gemini 2.5 Pro', inputPerM: 1.25, outputPerM: 10, cachedInputPerM: 0.125, notes: 'Prompts ≤200k tokens; $2.50/$15 above', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash', provider: 'Google Gemini', name: 'Gemini 2.5 Flash', inputPerM: 0.3, outputPerM: 2.5, cachedInputPerM: 0.03, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-lite', provider: 'Google Gemini', name: 'Gemini 2.5 Flash-Lite', inputPerM: 0.1, outputPerM: 0.4, cachedInputPerM: 0.01, sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-computer-use-preview', provider: 'Google Gemini', name: 'Gemini 2.5 Computer Use', inputPerM: 1.25, outputPerM: 10, preview: true, notes: 'Browser/computer-use agent; ≤200k tokens, $2.50/$15 above', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },

  // Anthropic
  { id: 'anthropic-claude-fable-5-1', provider: 'Anthropic', name: 'Claude Fable 5.1', inputPerM: 10, outputPerM: 50, cachedInputPerM: 0.25, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-opus-5', provider: 'Anthropic', name: 'Claude Opus 5', inputPerM: 5, outputPerM: 25, cachedInputPerM: 0.5, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-sonnet-5', provider: 'Anthropic', name: 'Claude Sonnet 5', inputPerM: 2, outputPerM: 10, cachedInputPerM: 0.2, notes: 'Launch pricing is now permanent; planned September increase cancelled; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-haiku-4-5', provider: 'Anthropic', name: 'Claude Haiku 4.5', inputPerM: 1, outputPerM: 5, cachedInputPerM: 0.1, notes: 'Cheap tier with strong cache-read economics for repeated system prompts', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-fable-5', provider: 'Anthropic', name: 'Claude Fable 5', inputPerM: 10, outputPerM: 50, cachedInputPerM: 1, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-opus-4-8', provider: 'Anthropic', name: 'Claude Opus 4.8', inputPerM: 5, outputPerM: 25, cachedInputPerM: 0.5, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-opus-4-7', provider: 'Anthropic', name: 'Claude Opus 4.7', inputPerM: 5, outputPerM: 25, cachedInputPerM: 0.5, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-opus-4-6', provider: 'Anthropic', name: 'Claude Opus 4.6', inputPerM: 5, outputPerM: 25, cachedInputPerM: 0.5, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-opus-4-5', provider: 'Anthropic', name: 'Claude Opus 4.5', inputPerM: 5, outputPerM: 25, cachedInputPerM: 0.5, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-sonnet-4-6', provider: 'Anthropic', name: 'Claude Sonnet 4.6', inputPerM: 3, outputPerM: 15, cachedInputPerM: 0.3, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { id: 'anthropic-claude-sonnet-4-5', provider: 'Anthropic', name: 'Claude Sonnet 4.5', inputPerM: 3, outputPerM: 15, cachedInputPerM: 0.3, notes: 'Global API rate; cache writes extra', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing' },

  // Cerebras
  { id: 'cerebras-qwen-3-8-27b', provider: 'Cerebras', name: 'Qwen 3.8 27B', inputPerM: 0.99, outputPerM: 1.49, notes: 'Public endpoint; no cached-input discount; developer plan minimum applies', sourceUrl: 'https://inference-docs.cerebras.ai/models/qwen-3.8-27b' },
  { id: 'cerebras-gpt-oss-120b', provider: 'Cerebras', name: 'GPT-OSS 120B', inputPerM: 0.35, outputPerM: 0.75, notes: '~3,000 tok/s; production; 131k context on paid tier', sourceUrl: 'https://www.cerebras.ai/pricing' },

  // Groq
  { id: 'groq-gpt-oss-20b', provider: 'Groq', name: 'GPT-OSS 20B', inputPerM: 0.075, outputPerM: 0.3, notes: '~1,000 tok/s; production', sourceUrl: 'https://console.groq.com/docs/models' },
  { id: 'groq-gpt-oss-120b', provider: 'Groq', name: 'GPT-OSS 120B', inputPerM: 0.15, outputPerM: 0.6, notes: '~500 tok/s; production', sourceUrl: 'https://console.groq.com/docs/models' },
  { id: 'groq-qwen3-6-27b', preview: true, provider: 'Groq', name: 'Qwen 3.6 27B', inputPerM: 0.6, outputPerM: 3, notes: 'Preview model on GroqCloud; ~500 tok/s', sourceUrl: 'https://console.groq.com/docs/models' },
  { id: 'groq-qwen3-8-27b', provider: 'Groq', name: 'Qwen 3.8 27B', inputPerM: 0.8, outputPerM: 4, preview: true, sourceUrl: 'https://console.groq.com/docs/models' },

  // Together AI
  { id: 'together-deepseek-v4-flash', provider: 'Together AI', name: 'DeepSeek V4 Flash (0731)', inputPerM: 0.14, outputPerM: 0.28, cachedInputPerM: 0.03, sourceUrl: 'https://www.together.ai/pricing', notes: 'Current 0731 serverless version' },
  { id: 'together-minimax-m3', provider: 'Together AI', name: 'MiniMax M3', inputPerM: 0.3, outputPerM: 1.2, cachedInputPerM: 0.06, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-kimi-k3', provider: 'Together AI', name: 'Kimi K3', inputPerM: 3, outputPerM: 15, cachedInputPerM: 0.3, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-qwen3-8-2-4t-a95b', provider: 'Together AI', name: 'Qwen3.8 2.4T A95B', inputPerM: 2, outputPerM: 6, cachedInputPerM: 0.25, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-muse-glimmer-30b', provider: 'Together AI', name: 'Muse Glimmer 30B', inputPerM: 0.35, outputPerM: 1.5, cachedInputPerM: 0.04, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-deepseek-v4-pro-0813', provider: 'Together AI', name: 'DeepSeek V4 Pro (0813)', inputPerM: 1.32, outputPerM: 3.96, cachedInputPerM: 0.13, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-glm-5-3', provider: 'Together AI', name: 'GLM 5.3', inputPerM: 1.4, outputPerM: 4.4, cachedInputPerM: 0.26, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-glm-5-3-flash', provider: 'Together AI', name: 'GLM 5.3 Flash', inputPerM: 0.15, outputPerM: 0.5, cachedInputPerM: 0.03, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-deepseek-v4-1-flash', provider: 'Together AI', name: 'DeepSeek V4.1 Flash', inputPerM: 0.3, outputPerM: 1.2, cachedInputPerM: 0.006, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-qwen3-7-plus', provider: 'Together AI', name: 'Qwen3.7 Plus', inputPerM: 0.32, outputPerM: 1.28, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-glm-5-2', provider: 'Together AI', name: 'GLM 5.2', inputPerM: 1.4, outputPerM: 4.4, cachedInputPerM: 0.26, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-qwen3-8-flash', provider: 'Together AI', name: 'Qwen3.8 Flash', inputPerM: 0.15, outputPerM: 0.47, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-qwen3-7-max', provider: 'Together AI', name: 'Qwen3.7 Max', inputPerM: 2, outputPerM: 6, cachedInputPerM: 0.25, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-gpt-oss-120b', provider: 'Together AI', name: 'GPT-OSS 120B', inputPerM: 0.15, outputPerM: 0.6, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-qwen3-5-9b', provider: 'Together AI', name: 'Qwen3.5 9B', inputPerM: 0.17, outputPerM: 0.25, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-rnj-1-instruct', provider: 'Together AI', name: 'Rnj-1 Instruct', inputPerM: 0.15, outputPerM: 0.15, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-llama-3-3-70b', provider: 'Together AI', name: 'Llama 3.3 70B', inputPerM: 1.04, outputPerM: 1.04, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-minimax-m2-7', provider: 'Together AI', name: 'MiniMax M2.7', inputPerM: 0.3, outputPerM: 1.2, cachedInputPerM: 0.06, sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-qwen3-6-plus', provider: 'Together AI', name: 'Qwen3.6 Plus', inputPerM: 0.5, outputPerM: 3, sourceUrl: 'https://www.together.ai/pricing' },

  // Fireworks
  { id: 'fireworks-deepseek-v4-flash', provider: 'Fireworks', name: 'DeepSeek V4 Flash (0731)', inputPerM: 0.22, outputPerM: 0.66, cachedInputPerM: 0.007, notes: 'Current 0731 serverless version; standard global tier', sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-kimi-k3', provider: 'Fireworks', name: 'Kimi K3', inputPerM: 3, outputPerM: 15, cachedInputPerM: 0.3, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-kimi-k2-7-code', provider: 'Fireworks', name: 'Kimi K2.7 Code', inputPerM: 0.95, outputPerM: 4, cachedInputPerM: 0.19, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-kimi-k2-6', provider: 'Fireworks', name: 'Kimi K2.6', inputPerM: 0.95, outputPerM: 4, cachedInputPerM: 0.16, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-deepseek-v4-1-flash', provider: 'Fireworks', name: 'DeepSeek V4.1 Flash', inputPerM: 0.22, outputPerM: 0.66, cachedInputPerM: 0.007, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-deepseek-v4-pro-0813', provider: 'Fireworks', name: 'DeepSeek V4 Pro (0813)', inputPerM: 1.32, outputPerM: 3.96, cachedInputPerM: 0.044, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-deepseek-v4-flash-vision-exp', provider: 'Fireworks', name: 'DeepSeek V4 Flash Vision Exp', inputPerM: 0.22, outputPerM: 0.66, cachedInputPerM: 0.007, preview: true, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-glm-5-3-flash', provider: 'Fireworks', name: 'GLM 5.3 Flash', inputPerM: 0.15, outputPerM: 0.5, cachedInputPerM: 0.03, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-glm-5-3', provider: 'Fireworks', name: 'GLM 5.3', inputPerM: 1.4, outputPerM: 4.4, cachedInputPerM: 0.26, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-glm-5-2', provider: 'Fireworks', name: 'GLM 5.2', inputPerM: 1.4, outputPerM: 4.4, cachedInputPerM: 0.14, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-qwen3-8-max', provider: 'Fireworks', name: 'Qwen3.8 Max', inputPerM: 2, outputPerM: 6, cachedInputPerM: 0.25, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-minimax-m3', provider: 'Fireworks', name: 'MiniMax M3', inputPerM: 0.3, outputPerM: 1.2, cachedInputPerM: 0.06, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-gpt-oss-120b', provider: 'Fireworks', name: 'GPT-OSS 120B', inputPerM: 0.15, outputPerM: 0.6, cachedInputPerM: 0.015, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-muse-glimmer-30b', provider: 'Fireworks', name: 'Muse Glimmer 30B', inputPerM: 0.35, outputPerM: 1.5, cachedInputPerM: 0.04, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-nvidia-nemotron-3-5-lightning-30b-a3b', provider: 'Fireworks', name: 'NVIDIA Nemotron 3.5 Lightning 30B A3B', inputPerM: 0.05, outputPerM: 0.2, cachedInputPerM: 0.01, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },
  { id: 'fireworks-nvidia-nemotron-3-ultra', provider: 'Fireworks', name: 'NVIDIA Nemotron 3 Ultra', inputPerM: 0.6, outputPerM: 2.4, cachedInputPerM: 0.12, preview: true, sourceUrl: 'https://docs.fireworks.ai/serverless/pricing' },

  // DeepInfra
  { id: 'deepinfra-llama-3-1-8b-turbo', provider: 'DeepInfra', name: 'Meta-Llama-3.1-8B-Instruct-Turbo', inputPerM: 0.02, outputPerM: 0.04, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-mistral-nemo-12b', provider: 'DeepInfra', name: 'Mistral-Nemo-Instruct-2407', inputPerM: 0.019, outputPerM: 0.03, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-mistral-small-24b', provider: 'DeepInfra', name: 'Mistral-Small-24B-Instruct-2501', inputPerM: 0.05, outputPerM: 0.08, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v4-flash', provider: 'DeepInfra', name: 'DeepSeek-V4-Flash', inputPerM: 0.09, outputPerM: 0.18, cachedInputPerM: 0.018, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-5-27b', provider: 'DeepInfra', name: 'Qwen3.5-27B', inputPerM: 0.26, outputPerM: 2.6, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-5-9b', provider: 'DeepInfra', name: 'Qwen3.5-9B', inputPerM: 0.1, outputPerM: 0.15, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-max-thinking', provider: 'DeepInfra', name: 'Qwen3-Max-Thinking', inputPerM: 1.2, outputPerM: 6, cachedInputPerM: 0.24, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-max', provider: 'DeepInfra', name: 'Qwen3-Max', inputPerM: 1.2, outputPerM: 6, cachedInputPerM: 0.24, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-next-80b-a3b-instruct', provider: 'DeepInfra', name: 'Qwen3-Next-80B-A3B-Instruct', inputPerM: 0.09, outputPerM: 1.1, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-coder-480b-a35b-instruct-turbo', provider: 'DeepInfra', name: 'Qwen3-Coder-480B-A35B-Instruct-Turbo', inputPerM: 0.3, outputPerM: 1, cachedInputPerM: 0.1, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-235b-a22b-instruct-2507', provider: 'DeepInfra', name: 'Qwen3-235B-A22B-Instruct-2507', inputPerM: 0.09, outputPerM: 0.55, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-32b', provider: 'DeepInfra', name: 'Qwen3-32B', inputPerM: 0.08, outputPerM: 0.28, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-30b-a3b', provider: 'DeepInfra', name: 'Qwen3-30B-A3B', inputPerM: 0.12, outputPerM: 0.5, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-14b', provider: 'DeepInfra', name: 'Qwen3-14B', inputPerM: 0.12, outputPerM: 0.24, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen2-5-72b-instruct', provider: 'DeepInfra', name: 'Qwen2.5-72B-Instruct', inputPerM: 0.36, outputPerM: 0.4, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-llama-4-scout-17b-16e', provider: 'DeepInfra', name: 'Llama-4-Scout-17B-16E', inputPerM: 0.1, outputPerM: 0.3, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-llama-4-maverick-17b-128e', provider: 'DeepInfra', name: 'Llama-4-Maverick-17B-128E', inputPerM: 0.2, outputPerM: 0.8, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-llama-3-3-70b-instruct-turbo', provider: 'DeepInfra', name: 'Llama-3.3-70B-Instruct-Turbo', inputPerM: 0.1, outputPerM: 0.32, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-meta-llama-3-1-70b-instruct-turbo', provider: 'DeepInfra', name: 'Meta-Llama-3.1-70B-Instruct-Turbo', inputPerM: 0.4, outputPerM: 0.4, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemini-3-5-flash', provider: 'DeepInfra', name: 'gemini-3.5-flash', inputPerM: 1.5, outputPerM: 9, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-gemini-3-1-flash-lite', provider: 'DeepInfra', name: 'gemini-3.1-flash-lite', inputPerM: 0.25, outputPerM: 1.5, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-gemini-3-1-pro', provider: 'DeepInfra', name: 'gemini-3.1-pro', inputPerM: 2, outputPerM: 12, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-gemini-2-5-pro', provider: 'DeepInfra', name: 'gemini-2.5-pro', inputPerM: 1.25, outputPerM: 10, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-gemini-2-5-flash', provider: 'DeepInfra', name: 'gemini-2.5-flash', inputPerM: 0.3, outputPerM: 2.5, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-gemma-4-e4b-it', provider: 'DeepInfra', name: 'gemma-4-E4B-it', inputPerM: 0.02, outputPerM: 0.1, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemma-4-31b-it-ultra', provider: 'DeepInfra', name: 'gemma-4-31B-it-Ultra', inputPerM: 0.27, outputPerM: 0.76, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemma-4-31b-it-turbo', provider: 'DeepInfra', name: 'gemma-4-31B-it-turbo', inputPerM: 0.09, outputPerM: 0.34, cachedInputPerM: 0.05, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemma-4-31b-it', provider: 'DeepInfra', name: 'gemma-4-31B-it', inputPerM: 0.13, outputPerM: 0.38, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemma-4-26b-a4b-it', provider: 'DeepInfra', name: 'gemma-4-26B-A4B-it', inputPerM: 0.07, outputPerM: 0.34, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemma-3-27b-it', provider: 'DeepInfra', name: 'gemma-3-27b-it', inputPerM: 0.08, outputPerM: 0.16, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemma-3-12b-it', provider: 'DeepInfra', name: 'gemma-3-12b-it', inputPerM: 0.05, outputPerM: 0.15, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-gemma-3-4b-it', provider: 'DeepInfra', name: 'gemma-3-4b-it', inputPerM: 0.05, outputPerM: 0.1, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-nvidia-nemotron-3-5-lightning', provider: 'DeepInfra', name: 'NVIDIA-Nemotron-3.5-Lightning', inputPerM: 0.08, outputPerM: 0.2, cachedInputPerM: 0.04, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-nvidia-nemotron-3-ultra-550b-a55b', provider: 'DeepInfra', name: 'NVIDIA-Nemotron-3-Ultra-550B-A55B', inputPerM: 0.5, outputPerM: 2.2, cachedInputPerM: 0.1, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-nvidia-nemotron-3-super-120b-a12b', provider: 'DeepInfra', name: 'NVIDIA-Nemotron-3-Super-120B-A12B', inputPerM: 0.085, outputPerM: 0.4, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-nemotron-3-nano-30b-a3b', provider: 'DeepInfra', name: 'Nemotron-3-Nano-30B-A3B', inputPerM: 0.05, outputPerM: 0.2, cachedInputPerM: 0.025, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-claude-opus-5', provider: 'DeepInfra', name: 'claude-opus-5', inputPerM: 5, outputPerM: 25, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-claude-fable-5', provider: 'DeepInfra', name: 'claude-fable-5', inputPerM: 10, outputPerM: 50, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-claude-sonnet-5', provider: 'DeepInfra', name: 'claude-sonnet-5', inputPerM: 3, outputPerM: 15, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-claude-haiku-4-5', provider: 'DeepInfra', name: 'claude-haiku-4-5', inputPerM: 1, outputPerM: 5, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-claude-sonnet-4-6', provider: 'DeepInfra', name: 'claude-sonnet-4-6', inputPerM: 3, outputPerM: 15, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-claude-opus-4-7', provider: 'DeepInfra', name: 'claude-opus-4-7', inputPerM: 5, outputPerM: 25, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-claude-opus-4-8', provider: 'DeepInfra', name: 'claude-opus-4-8', inputPerM: 5, outputPerM: 25, sourceUrl: 'https://deepinfra.com/pricing', notes: 'DeepInfra-hosted rate; base context tier; cache discount not published' },
  { id: 'deepinfra-phi-4', provider: 'DeepInfra', name: 'phi-4', inputPerM: 0.07, outputPerM: 0.14, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-mistral-small-3-2-24b-instruct-2506', provider: 'DeepInfra', name: 'Mistral-Small-3.2-24B-Instruct-2506', inputPerM: 0.075, outputPerM: 0.2, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-mythomax-l2-13b', provider: 'DeepInfra', name: 'MythoMax-L2-13b', inputPerM: 0.4, outputPerM: 0.4, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v4-flash-0731', provider: 'DeepInfra', name: 'DeepSeek-V4-Flash-0731', inputPerM: 0.06, outputPerM: 0.18, cachedInputPerM: 0.015, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v4-pro', provider: 'DeepInfra', name: 'DeepSeek-V4-Pro', inputPerM: 1.3, outputPerM: 2.6, cachedInputPerM: 0.1, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v3-2', provider: 'DeepInfra', name: 'DeepSeek-V3.2', inputPerM: 0.26, outputPerM: 0.38, cachedInputPerM: 0.13, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v3-1', provider: 'DeepInfra', name: 'DeepSeek-V3.1', inputPerM: 0.25, outputPerM: 0.95, cachedInputPerM: 0.13, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v3-0324', provider: 'DeepInfra', name: 'DeepSeek-V3-0324', inputPerM: 0.24, outputPerM: 0.9, cachedInputPerM: 0.135, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v3', provider: 'DeepInfra', name: 'DeepSeek-V3', inputPerM: 0.32, outputPerM: 0.89, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-r1-0528', provider: 'DeepInfra', name: 'DeepSeek-R1-0528', inputPerM: 0.5, outputPerM: 2.15, cachedInputPerM: 0.35, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-kimi-k3', provider: 'DeepInfra', name: 'Kimi-K3', inputPerM: 2.85, outputPerM: 14.25, cachedInputPerM: 0.285, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-kimi-k2-7-code', provider: 'DeepInfra', name: 'Kimi-K2.7-Code', inputPerM: 0.68, outputPerM: 3.4, cachedInputPerM: 0.136, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-kimi-k2-6', provider: 'DeepInfra', name: 'Kimi-K2.6', inputPerM: 0.75, outputPerM: 3.5, cachedInputPerM: 0.15, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-6-27b', provider: 'DeepInfra', name: 'Qwen3.6-27B', inputPerM: 0.32, outputPerM: 3.2, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-6-35b-a3b', provider: 'DeepInfra', name: 'Qwen3.6-35B-A3B', inputPerM: 0.1, outputPerM: 0.95, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-5-397b-a17b', provider: 'DeepInfra', name: 'Qwen3.5-397B-A17B', inputPerM: 0.45, outputPerM: 3, cachedInputPerM: 0.22, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-5-122b-a10b', provider: 'DeepInfra', name: 'Qwen3.5-122B-A10B', inputPerM: 0.29, outputPerM: 2.4, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-5-35b-a3b', provider: 'DeepInfra', name: 'Qwen3.5-35B-A3B', inputPerM: 0.14, outputPerM: 1, cachedInputPerM: 0.05, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-8-max', provider: 'DeepInfra', name: 'Qwen3.8-Max', inputPerM: 1.65, outputPerM: 4.951, cachedInputPerM: 0.206, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-7-max', provider: 'DeepInfra', name: 'Qwen3.7-Max', inputPerM: 2.5, outputPerM: 7.5, cachedInputPerM: 0.5, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-vl-30b-a3b-instruct', provider: 'DeepInfra', name: 'Qwen3-VL-30B-A3B-Instruct', inputPerM: 0.15, outputPerM: 0.6, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-qwen3-vl-235b-a22b-instruct', provider: 'DeepInfra', name: 'Qwen3-VL-235B-A22B-Instruct', inputPerM: 0.2, outputPerM: 0.88, cachedInputPerM: 0.11, sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-deepseek-v4-flash-vision-exp', provider: 'DeepInfra', name: 'DeepSeek V4 Flash Vision Exp', inputPerM: 0.2156, outputPerM: 0.6468, cachedInputPerM: 0.0069, preview: true, sourceUrl: 'https://deepinfra.com/pricing' },

  // Mistral
  { id: 'mistral-ministral-3-8b', provider: 'Mistral', name: 'Ministral 3 8B', inputPerM: 0.15, outputPerM: 0.15, cachedInputPerM: 0.015, sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-small-4', provider: 'Mistral', name: 'Mistral Small 4', inputPerM: 0.15, outputPerM: 0.6, cachedInputPerM: 0.015, sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-medium-3-5', provider: 'Mistral', name: 'Mistral Medium 3.5', inputPerM: 1.5, outputPerM: 7.5, cachedInputPerM: 0.15, sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-large-3', provider: 'Mistral', name: 'Mistral Large 3', inputPerM: 0.5, outputPerM: 1.5, cachedInputPerM: 0.05, sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-ministral-3-3b', provider: 'Mistral', name: 'Ministral 3 3B', inputPerM: 0.1, outputPerM: 0.1, cachedInputPerM: 0.01, sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-ministral-3-14b', provider: 'Mistral', name: 'Ministral 3 14B', inputPerM: 0.2, outputPerM: 0.2, cachedInputPerM: 0.02, sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-codestral', provider: 'Mistral', name: 'Codestral', inputPerM: 0.3, outputPerM: 0.9, cachedInputPerM: 0.03, sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-glm-5-2', provider: 'Mistral', name: 'GLM 5.2 (hosted)', inputPerM: 1.4, outputPerM: 4.4, cachedInputPerM: 0.14, sourceUrl: 'https://mistral.ai/pricing/api/' },

  // Sarvam
  { id: 'sarvam-105b', provider: 'Sarvam', name: 'Sarvam-105B', inputPerM: 0.30724, outputPerM: 0.768101, cachedInputPerM: 0.115215, notes: '₹29.28 input / ₹73.2 output / ₹10.98 cached per 1M tokens; converted at ₹95.3/USD', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-gemma-4-31b', provider: 'Sarvam', name: 'Gemma 4 31B (hosted)', inputPerM: 0.38405, outputPerM: 0.960126, cachedInputPerM: 0.144071, preview: true, notes: '₹36.6 input / ₹91.5 output / ₹13.73 cached per 1M tokens; converted at ₹95.3/USD; beta', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-105b-conversations', provider: 'Sarvam', name: 'Sarvam-105B Chat', inputPerM: 0.30724, outputPerM: 0.768101, cachedInputPerM: 0.115215, notes: '₹29.28 input / ₹73.2 output / ₹10.98 cached per 1M tokens; converted at ₹95.3/USD', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-glm-5-2', provider: 'Sarvam', name: 'GLM 5.2 (hosted)', inputPerM: 1.344176, outputPerM: 4.224554, cachedInputPerM: 0.249633, preview: true, notes: '₹128.1 input / ₹402.6 output / ₹23.79 cached per 1M tokens; converted at ₹95.3/USD', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-glm-5-3', provider: 'Sarvam', name: 'GLM 5.3 (hosted)', inputPerM: 1.322141, outputPerM: 4.155299, cachedInputPerM: 0.24554, preview: true, notes: '₹126 input / ₹396 output / ₹23.4 cached per 1M tokens; converted at ₹95.3/USD', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-glm-5-3-flash', provider: 'Sarvam', name: 'GLM 5.3 Flash (hosted)', inputPerM: 0.141658, outputPerM: 0.472193, cachedInputPerM: 0.028332, preview: true, notes: '₹13.5 input / ₹45 output / ₹2.7 cached per 1M tokens; converted at ₹95.3/USD', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-deepseek-v4-flash', provider: 'Sarvam', name: 'DeepSeek V4 Flash (hosted)', inputPerM: 0.207765, outputPerM: 0.623295, cachedInputPerM: 0.006611, preview: true, notes: '₹19.8 input / ₹59.4 output / ₹0.63 cached per 1M tokens; converted at ₹95.3/USD', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
]

export const STT_MODELS: STTModel[] = [
  // OpenAI
  { id: 'openai-gpt-live-transcribe', provider: 'OpenAI', name: 'GPT-Live Transcribe', perMinute: 0.017, notes: '$0.017/audio minute; gpt-realtime-whisper is an alias', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-transcribe', provider: 'OpenAI', name: 'GPT-Transcribe', perMinute: 0.0045, notes: '$0.0045/audio minute', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-4o-transcribe', provider: 'OpenAI', name: 'GPT-4o Transcribe (legacy)', perMinute: 0.006, notes: 'Provider estimate including transcript output; API shutdown 2027-02-26', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-4o-mini-transcribe', provider: 'OpenAI', name: 'GPT-4o mini Transcribe (legacy)', perMinute: 0.003, notes: 'Provider estimate including transcript output; API shutdown 2027-02-26', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-4o-transcribe-diarize', provider: 'OpenAI', name: 'GPT-4o Transcribe Diarize (legacy)', perMinute: 0.006, notes: 'Provider estimate including transcript output; API shutdown 2027-02-26', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-whisper-1', provider: 'OpenAI', name: 'Whisper-1 (legacy)', perMinute: 0.006, notes: '$0.006/min; API shutdown 2027-02-26', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },

  // Google Gemini
  { id: 'google-gemini-3-5-flash-stt', provider: 'Google Gemini', name: 'Gemini 3.5 Flash transcription', perMinute: 0.004455, notes: 'Estimate includes audio at $1.5/1M input tokens (32 tokens/s) and 175 transcript tokens/min at $9/1M; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-flash-preview-stt', provider: 'Google Gemini', name: 'Gemini 3 Flash transcription', perMinute: 0.002445, preview: true, notes: 'Estimate includes audio at $1/1M input tokens (32 tokens/s) and 175 transcript tokens/min at $3/1M; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-flash-lite-stt', provider: 'Google Gemini', name: 'Gemini 3.1 Flash-Lite transcription', perMinute: 0.001223, notes: 'Estimate includes audio at $0.5/1M input tokens (32 tokens/s) and 175 transcript tokens/min at $1.5/1M; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-stt', provider: 'Google Gemini', name: 'Gemini 2.5 Flash transcription', perMinute: 0.002358, notes: 'Estimate includes audio at $1/1M input tokens (32 tokens/s) and 175 transcript tokens/min at $2.5/1M; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-lite-stt', provider: 'Google Gemini', name: 'Gemini 2.5 Flash-Lite transcription', perMinute: 0.000646, notes: 'Estimate includes audio at $0.3/1M input tokens (32 tokens/s) and 175 transcript tokens/min at $0.4/1M; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-8-flash-stt', provider: 'Google Gemini', name: 'Gemini 3.8 Flash transcription', perMinute: 0.002096, notes: 'Estimate: 32 audio tokens/s + 175 transcript tokens/min; 50% promotional rates through 2026-12-31; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-7-flash-stt', provider: 'Google Gemini', name: 'Gemini 3.7 Flash transcription', perMinute: 0.002096, notes: 'Estimate: 32 audio tokens/s + 175 transcript tokens/min; 50% promotional rates through 2026-12-31; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-6-flash-stt', provider: 'Google Gemini', name: 'Gemini 3.6 Flash transcription', perMinute: 0.002096, notes: 'Estimate: 32 audio tokens/s + 175 transcript tokens/min; 50% promotional rates through 2026-12-31; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-5-flash-lite-stt', provider: 'Google Gemini', name: 'Gemini 3.5 Flash-Lite transcription', perMinute: 0.001014, notes: 'Estimate includes 32 audio tokens/s at $0.30/M and 175 transcript tokens/min at $2.50/M; prompts/reasoning extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-5-transcribe', provider: 'Google Gemini', name: 'Gemini 3.5 Transcribe', perMinute: 0.005, notes: 'Provider estimate including transcript output; actual billing uses audio/text tokens', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-5-transcribe-live', provider: 'Google Gemini', name: 'Gemini 3.5 Transcribe Live', perMinute: 0.009, notes: 'Provider estimate including transcript output; actual billing uses audio/text tokens', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },

  // Groq
  { id: 'groq-whisper-large-v3', provider: 'Groq', name: 'Whisper Large v3', perMinute: 0.00185, notes: '$0.111/hr; minimum billed duration 10 seconds/request', sourceUrl: 'https://console.groq.com/docs/models' },
  { id: 'groq-whisper-large-v3-turbo', provider: 'Groq', name: 'Whisper Large v3 Turbo', perMinute: 0.000667, notes: '$0.04/hr; minimum billed duration 10 seconds/request', sourceUrl: 'https://console.groq.com/docs/models' },

  // Together AI
  { id: 'together-nemotron-3-asr-streaming', provider: 'Together AI', name: 'NVIDIA Nemotron 3 ASR Streaming', perMinute: 0.0015, notes: 'Serverless audio transcription', sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-parakeet-tdt-0-6b-v3', provider: 'Together AI', name: 'Parakeet TDT 0.6B v3', perMinute: 0.0015, notes: 'Serverless audio transcription', sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-nemotron-3-5-asr', provider: 'Together AI', name: 'NVIDIA Nemotron 3.5 ASR', perMinute: 0.0045, notes: 'Serverless audio transcription', sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-whisper-large-v3', provider: 'Together AI', name: 'Whisper Large v3', perMinute: 0.0015, notes: 'Serverless file transcription', sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-whisper-large-v3-streaming', provider: 'Together AI', name: 'Whisper Large v3 (streaming)', perMinute: 0.0035, notes: 'Serverless streaming transcription', sourceUrl: 'https://www.together.ai/pricing' },

  // DeepInfra
  { id: 'deepinfra-voxtral-small-24b', provider: 'DeepInfra', name: 'Voxtral Small 24B', perMinute: 0.003, notes: 'DeepInfra-hosted audio transcription', sourceUrl: 'https://deepinfra.com/pricing' },
  { id: 'deepinfra-voxtral-mini-3b', provider: 'DeepInfra', name: 'Voxtral Mini 3B', perMinute: 0.001, notes: 'DeepInfra-hosted audio transcription', sourceUrl: 'https://deepinfra.com/pricing' },

  // Mistral
  { id: 'mistral-voxtral-mini-transcribe-2', provider: 'Mistral', name: 'Voxtral Mini Transcribe 2', perMinute: 0.003, notes: 'Batch transcription; voxtral-mini-latest', sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-voxtral-mini-realtime', provider: 'Mistral', name: 'Voxtral Mini Transcribe Realtime', perMinute: 0.006, notes: 'voxtral-mini-transcribe-realtime-2602', sourceUrl: 'https://mistral.ai/pricing/api/' },
  { id: 'mistral-voxtral-small-stt', provider: 'Mistral', name: 'Voxtral Small transcription', perMinute: 0.00407, notes: 'Estimate: $0.004/audio minute + 175 transcript tokens/min at $0.40/M; prompts extra', sourceUrl: 'https://mistral.ai/pricing/api/' },

  // Sarvam
  { id: 'sarvam-saaras-v4', provider: 'Sarvam', name: 'Saaras v4 (STT)', perMinute: 0.005247, notes: '₹30/hr; fixed conversion ₹95.3/USD; streaming and batch', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-saaras-v3', provider: 'Sarvam', name: 'Saaras v3 (STT)', perMinute: 0.005247, notes: '₹30/hr; fixed conversion ₹95.3/USD; billed per second', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-saarika-v2-5', provider: 'Sarvam', name: 'Saarika v2.5 (STT, legacy)', perMinute: 0.005247, notes: '₹30/hr; fixed conversion ₹95.3/USD; billed per second; legacy but still available', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-stt-diarization', provider: 'Sarvam', name: 'STT + Diarization', perMinute: 0.00787, notes: '₹45/hr with speaker identification; fixed conversion ₹95.3/USD', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-saaras-translate', provider: 'Sarvam', name: 'Saaras STT-translate', perMinute: 0.005247, notes: '₹30/hr; fixed conversion ₹95.3/USD; billed per second', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },
  { id: 'sarvam-stt-translate-diarization', provider: 'Sarvam', name: 'STT + Translate + Diarization', perMinute: 0.00787, notes: '₹45/hr; fixed conversion ₹95.3/USD; billed per second', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },

  // Google
  { id: 'google-chirp-2', provider: 'Google', name: 'Chirp 2 (Speech-to-Text v2)', perMinute: 0.016, notes: 'First 500k min/mo; volume tiers down to $0.004/min', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-chirp-3', provider: 'Google', name: 'Chirp 3 (Speech-to-Text v2)', perMinute: 0.016, notes: 'Same V2 standard recognition rate as Chirp 2', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-chirp', provider: 'Google', name: 'Chirp (first-gen)', perMinute: 0.016, notes: 'Billed under the same V2 standard recognition SKU and volume tiers', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-stt-v2-dynamic-batch', provider: 'Google', name: 'STT v2 Dynamic Batch', perMinute: 0.003, notes: 'Non-realtime (~24h) batch for any v2 standard model incl. Chirp', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },
  { id: 'google-stt-v1-standard', provider: 'Google', name: 'STT v1 Standard (legacy)', perMinute: 0.024, notes: '$0.016/min with data-logging opt-in; first 60 min/mo free', sourceUrl: 'https://cloud.google.com/speech-to-text/pricing' },

  // Azure
  { id: 'azure-stt-standard', provider: 'Azure', name: 'Azure STT (standard realtime)', perMinute: 0.016667, notes: '$1.00 per audio hour, East US; commitment tiers cheaper', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-fast-transcription', provider: 'Azure', name: 'Fast Transcription (file)', perMinute: 0.006, notes: '$0.36/hr; synchronous faster-than-realtime file transcription', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-batch-transcription', provider: 'Azure', name: 'Batch transcription', perMinute: 0.003, notes: '$0.18/hr; async batch of stored audio', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-custom-speech-realtime', provider: 'Azure', name: 'Custom Speech (realtime)', perMinute: 0.02, notes: '$1.20/hr + endpoint hosting ~$1.29/day', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-mai-transcribe-2', provider: 'Azure', name: 'MAI-Transcribe-2', perMinute: 0.001667, notes: '$0.10/hr launch price through 2026-12-31; fast file transcription', sourceUrl: 'https://microsoft.ai/news/mai-transcribe-2-is-the-fastest-most-accurate-and-cheapest-speech-recognition-model-in-the-world/' },
  { id: 'azure-custom-speech-fast', provider: 'Azure', name: 'Custom Speech (fast file)', perMinute: 0.0075, notes: '$0.45/hr, East US; training/hosting extra', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-custom-speech-batch', provider: 'Azure', name: 'Custom Speech (batch)', perMinute: 0.00375, notes: '$0.225/hr, East US; training/hosting extra', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },

  // Deepgram
  { id: 'deepgram-nova-3', provider: 'Deepgram', name: 'Nova-3 (streaming)', perMinute: 0.0048, notes: 'Current PAYG discount; regular $0.0077/min; Growth $0.0042/min', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-nova-3-multilingual', provider: 'Deepgram', name: 'Nova-3 Multilingual (streaming)', perMinute: 0.0058, notes: 'Current PAYG discount; regular $0.0092/min; Growth $0.0050/min', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-flux', provider: 'Deepgram', name: 'Flux (conversational, English)', perMinute: 0.0065, notes: 'Current PAYG discount; regular $0.0077/min; Growth $0.0057/min; built-in turn detection', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-flux-multilingual', provider: 'Deepgram', name: 'Flux Multilingual (conversational)', perMinute: 0.0078, notes: 'Pay-as-you-go; Growth plan $0.0068/min; turn detection + interruption handling', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-nova-3-prerecorded', provider: 'Deepgram', name: 'Nova-3 (pre-recorded/batch)', perMinute: 0.0043, notes: 'PAYG pre-recorded rate; add-ons extra', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-nova-3-multilingual-prerecorded', provider: 'Deepgram', name: 'Nova-3 Multilingual (pre-recorded/batch)', perMinute: 0.0052, notes: 'PAYG pre-recorded multilingual rate; add-ons extra', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-whisper-large', provider: 'Deepgram', name: 'Whisper Large (pre-recorded)', perMinute: 0.0048, notes: 'Deepgram-hosted Whisper; PAYG pre-recorded rate', sourceUrl: 'https://deepgram.com/pricing' },

  // ElevenLabs
  { id: 'elevenlabs-scribe-v2', provider: 'ElevenLabs', name: 'Scribe v2', perMinute: 0.003667, notes: '$0.22/hr API rate; entity detection and keyterm add-ons extra', sourceUrl: 'https://elevenlabs.io/pricing/api' },
  { id: 'elevenlabs-scribe-v2-realtime', provider: 'ElevenLabs', name: 'Scribe v2 Realtime', perMinute: 0.0065, notes: '$0.39/hr API rate', sourceUrl: 'https://elevenlabs.io/pricing/api' },

  // Cartesia
  { id: 'cartesia-ink-2', provider: 'Cartesia', name: 'Ink 2 (realtime)', perMinute: 0.006728, notes: 'Scale plan effective rate: $299/mo for 8M credits; 180 credits/audio minute including silence; overages may differ', sourceUrl: 'https://docs.cartesia.ai/pricing' },
  { id: 'cartesia-ink-whisper-realtime', provider: 'Cartesia', name: 'Ink Whisper (realtime, legacy)', perMinute: 0.002243, notes: 'Scale plan effective rate: $299/mo for 8M credits; 60 credits/audio minute including silence; overages may differ', sourceUrl: 'https://docs.cartesia.ai/pricing' },
  { id: 'cartesia-ink-whisper-batch', provider: 'Cartesia', name: 'Ink Whisper (batch, legacy)', perMinute: 0.001121, notes: 'Scale plan effective rate: $299/mo for 8M credits; 30 credits/audio minute including silence; overages may differ', sourceUrl: 'https://docs.cartesia.ai/pricing' },

  // Soniox
  { id: 'soniox-stt-rt-v5', provider: 'Soniox', name: 'stt-rt-v5 (real-time streaming)', perMinute: 0.002, notes: 'Estimated $0.12/hr: 30k audio-in + 15k text-out tokens/hr; context and translation output can add cost', sourceUrl: 'https://soniox.com/pricing' },
  { id: 'soniox-stt-async-v5', provider: 'Soniox', name: 'stt-async-v5 (batch/file)', perMinute: 0.001625, notes: 'Estimated $0.0975/hr: 30k audio-in + 15k text-out tokens/hr; context and translation output can add cost', sourceUrl: 'https://soniox.com/pricing' },
]

export const TTS_MODELS: TTSModel[] = [
  // OpenAI
  { id: 'openai-tts-1', provider: 'OpenAI', name: 'TTS-1', per1kChars: 0.015, notes: '$15/1M characters', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-tts-1-hd', provider: 'OpenAI', name: 'TTS-1 HD', per1kChars: 0.03, notes: '$30/1M characters', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },
  { id: 'openai-gpt-4o-mini-tts', provider: 'OpenAI', name: 'GPT-4o mini TTS', per1kChars: 0.01615, notes: 'Estimate assuming 15 chars/s, 250 text tokens at $0.60/M and 1,333 audio tokens at $12/M per 1k chars; prompts extra', sourceUrl: 'https://developers.openai.com/api/docs/pricing' },

  // Google Gemini
  { id: 'google-gemini-3-1-flash-tts-preview', provider: 'Google Gemini', name: 'Gemini 3.1 Flash TTS', per1kChars: 0.033583, preview: true, notes: 'Estimate at 15 chars/s: 250 text tokens ($1/M) + 1,667 audio tokens ($20/M) per 1k chars; style prompts extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-pro-tts', provider: 'Google Gemini', name: 'Gemini 2.5 Pro TTS', per1kChars: 0.033583, preview: true, notes: 'Estimate at 15 chars/s: 250 text tokens ($1/M) + 1,667 audio tokens ($20/M) per 1k chars; style prompts extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-tts', provider: 'Google Gemini', name: 'Gemini 2.5 Flash TTS', per1kChars: 0.016792, preview: true, notes: 'Estimate at 15 chars/s: 250 text tokens ($0.5/M) + 1,667 audio tokens ($10/M) per 1k chars; style prompts extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-2-5-flash-lite-tts', provider: 'Google Gemini', name: 'Gemini 2.5 Flash-Lite TTS', per1kChars: 0.016792, preview: true, notes: 'Estimate at 15 chars/s: 250 text tokens ($0.5/M) + 1,667 audio tokens ($10/M) per 1k chars; style prompts extra', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-gemini-2-5-flash-native-audio', provider: 'Google Gemini', name: 'Gemini 2.5 Flash Native Audio (Live)', per1kChars: 0.020125, preview: true, notes: 'Estimate at 15 chars/s: 250 text tokens ($0.5/M) + 1,667 audio tokens ($12/M) per 1k chars; Live output estimate only; audio input/session costs extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { id: 'google-gemini-3-1-flash-live', provider: 'Google Gemini', name: 'Gemini 3.1 Flash Live', per1kChars: 0.020188, preview: true, notes: 'Estimate at 15 chars/s: 250 text tokens ($0.75/M) + 1,667 audio tokens ($12/M) per 1k chars; Live output estimate only; audio input/session costs extra', sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing' },

  // Groq
  { id: 'groq-orpheus-english', provider: 'Groq', name: 'Orpheus English', per1kChars: 0.022, preview: true, notes: '$22/1M characters; canopylabs/orpheus-v1-english', sourceUrl: 'https://console.groq.com/docs/models' },
  { id: 'groq-orpheus-arabic-saudi', provider: 'Groq', name: 'Orpheus Arabic Saudi', per1kChars: 0.04, preview: true, notes: '$40/1M characters; canopylabs/orpheus-arabic-saudi', sourceUrl: 'https://console.groq.com/docs/models' },

  // Together AI
  { id: 'together-sonic-3', provider: 'Together AI', name: 'Cartesia Sonic 3', per1kChars: 0.065, notes: 'Together-hosted; $65/1M characters', sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-sonic-2', provider: 'Together AI', name: 'Cartesia Sonic 2', per1kChars: 0.065, notes: 'Together-hosted; $65/1M characters; older model', sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-orpheus', provider: 'Together AI', name: 'Orpheus TTS', per1kChars: 0.015, notes: 'Together-hosted; $15/1M characters', sourceUrl: 'https://www.together.ai/pricing' },
  { id: 'together-kokoro-82m', provider: 'Together AI', name: 'Kokoro 82M', per1kChars: 0.004, notes: 'Together-hosted; $4/1M characters', sourceUrl: 'https://www.together.ai/pricing' },

  // Mistral
  { id: 'mistral-voxtral-mini-tts', provider: 'Mistral', name: 'Voxtral Mini TTS', per1kChars: 0.016, notes: '$0.016/1k characters; voxtral-mini-tts-latest', sourceUrl: 'https://mistral.ai/pricing/api/' },

  // Sarvam
  { id: 'sarvam-bulbul-v3', provider: 'Sarvam', name: 'Bulbul v3', per1kChars: 0.03148, notes: '₹30/10k chars; fixed conversion ₹95.3/USD; standard API rate', sourceUrl: 'https://docs.sarvam.ai/api/getting-started/pricing' },

  // Azure
  { id: 'azure-neural', provider: 'Azure', name: 'Azure Neural TTS', per1kChars: 0.015, notes: '$15/1M chars, East US; commitment tiers down to $6/1M', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-neural-hd', provider: 'Azure', name: 'Azure Neural HD TTS', per1kChars: 0.022, notes: '$22/1M chars, East US (cut from $30 in Mar 2026)', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },
  { id: 'azure-neural-hd-flash', provider: 'Azure', name: 'Azure Neural HD Flash TTS', per1kChars: 0.015, notes: 'East US; billed under the Neural TTS SKU at $15/1M characters', sourceUrl: 'https://azure.microsoft.com/en-us/pricing/details/speech/' },

  // Deepgram
  { id: 'deepgram-aura-1', provider: 'Deepgram', name: 'Aura-1', per1kChars: 0.015, notes: 'PAYG; Growth plan $0.0135/1k chars', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-aura-2', provider: 'Deepgram', name: 'Aura-2', per1kChars: 0.03, notes: 'PAYG; Growth plan $0.027/1k chars', sourceUrl: 'https://deepgram.com/pricing' },
  { id: 'deepgram-flux-tts', provider: 'Deepgram', name: 'Flux TTS', per1kChars: 0.045, notes: 'Standard PAYG rate from 2026-09-15; free launch trial through 2026-09-14; Growth $0.0405/1k chars', sourceUrl: 'https://deepgram.com/pricing' },

  // ElevenLabs
  { id: 'elevenlabs-flash', provider: 'ElevenLabs', name: 'ElevenLabs Flash v2.5 / Turbo v2.5', per1kChars: 0.05, notes: '$0.05/1k chars, direct API rate', sourceUrl: 'https://elevenlabs.io/pricing/api' },
  { id: 'elevenlabs-multilingual', provider: 'ElevenLabs', name: 'ElevenLabs Multilingual v2', per1kChars: 0.1, notes: '$0.10/1k chars, direct API rate', sourceUrl: 'https://elevenlabs.io/pricing/api' },
  { id: 'elevenlabs-v3', provider: 'ElevenLabs', name: 'Eleven v3', per1kChars: 0.1, notes: '$0.10/1k chars, direct API rate', sourceUrl: 'https://elevenlabs.io/pricing/api' },
  { id: 'elevenlabs-v3-conversational', provider: 'ElevenLabs', name: 'Eleven v3 Conversational', per1kChars: 0.05, notes: '$0.05/1k chars, direct API rate', sourceUrl: 'https://elevenlabs.io/pricing/api' },

  // Cartesia
  { id: 'cartesia-sonic-3-6', provider: 'Cartesia', name: 'Cartesia Sonic 3.6', per1kChars: 0.037375, notes: 'Scale plan effective rate: $299/mo for 8M credits, ~1 credit/char; full allotment used; overages may differ', sourceUrl: 'https://www.cartesia.ai/pricing' },
  { id: 'cartesia-sonic', provider: 'Cartesia', name: 'Cartesia Sonic 3.5', per1kChars: 0.037375, notes: 'Scale plan effective rate: $299/mo for 8M credits, ~1 credit/char; full allotment used; overages may differ', sourceUrl: 'https://www.cartesia.ai/pricing' },
  { id: 'cartesia-sonic-turbo', provider: 'Cartesia', name: 'Cartesia Sonic Turbo (legacy)', per1kChars: 0.037375, notes: 'Scale plan effective rate: $299/mo for 8M credits, ~1 credit/char; full allotment used; overages may differ; scheduled shutdown 2026-10-20', sourceUrl: 'https://www.cartesia.ai/pricing' },
  { id: 'cartesia-sonic-3', provider: 'Cartesia', name: 'Cartesia Sonic 3', per1kChars: 0.037375, notes: 'Scale plan effective rate: $299/mo for 8M credits, ~1 credit/char; full allotment used; overages may differ', sourceUrl: 'https://www.cartesia.ai/pricing' },
  { id: 'cartesia-sonic-2', provider: 'Cartesia', name: 'Cartesia Sonic 2 (legacy)', per1kChars: 0.037375, notes: 'Scale plan effective rate: $299/mo for 8M credits, ~1 credit/char; full allotment used; overages may differ; scheduled shutdown 2026-10-20', sourceUrl: 'https://www.cartesia.ai/pricing' },

  // Google Cloud
  { id: 'google-cloud-tts-chirp3-hd', provider: 'Google Cloud', name: 'Chirp 3: HD voices', per1kChars: 0.03, notes: '$30/1M chars; free tier 1M chars/mo; current flagship voice line', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-instant-custom', provider: 'Google Cloud', name: 'Instant custom voice', per1kChars: 0.06, notes: '$60/1M chars; instantly-cloned custom voices; no free tier', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-studio', provider: 'Google Cloud', name: 'Studio voices (legacy)', per1kChars: 0.16, notes: '$160/1M chars; free tier 1M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-neural2', provider: 'Google Cloud', name: 'Neural2 voices (legacy)', per1kChars: 0.016, notes: '$16/1M chars; free tier 1M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-polyglot', provider: 'Google Cloud', name: 'Polyglot voices', per1kChars: 0.016, preview: true, notes: 'Same $16/1M rate as Neural2', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-wavenet', provider: 'Google Cloud', name: 'WaveNet voices (legacy)', per1kChars: 0.004, notes: '$4/1M chars; free tier 4M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },
  { id: 'google-cloud-tts-standard', provider: 'Google Cloud', name: 'Standard voices (legacy)', per1kChars: 0.004, notes: '$4/1M chars; cheapest Google TTS; free tier 4M chars/mo', sourceUrl: 'https://cloud.google.com/text-to-speech/pricing' },

  // Soniox
  { id: 'soniox-tts-rt-v2', provider: 'Soniox', name: 'tts-rt-v2 (real-time)', per1kChars: 0.0141, notes: 'Estimate: 300 text-in tokens at $4/M + 600 audio-out tokens at $21.50/M per 1k chars; replaces retired tts-rt-v1', sourceUrl: 'https://soniox.com/pricing' },
]

export const DEFAULT_SELECTION = {
  llmId: 'openai-gpt-5-4-mini',
  sttId: 'deepgram-nova-3',
  ttsId: 'elevenlabs-flash',
}
