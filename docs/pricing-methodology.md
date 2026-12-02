# Pricing methodology

This document defines how the price catalog in [`src/data/pricing.ts`](../src/data/pricing.ts) is built: what it covers, which rate it records, and where each provider's numbers come from. The changes made by each refresh are recorded in [`pricing-changelog.md`](pricing-changelog.md). The step-by-step refresh procedure is in [`.claude/skills/refresh-pricing/SKILL.md`](../.claude/skills/refresh-pricing/SKILL.md).

## Coverage

The catalog is a snapshot of publicly priced text-generation, speech-to-text and text-to-speech APIs from the providers listed in the source index below. Each host's offering is a separate product: a model's availability or price on one host does not establish its availability or price on another.

Excluded: private, contract-only and dedicated-deployment-only products; duplicate dated snapshot aliases at the same price; free experimental endpoints; embeddings and rerankers; moderation and guard models; image and video generation; and specialized medical, robotics and restricted cybersecurity products. Integrated speech-to-speech agents are not represented as a full pipeline. The Gemini Live rows estimate only the speech-output portion, and their notes call out the other session charges.

## Which rate is recorded

- **Tier:** standard public pay-as-you-go. Not included: free credits, taxes, LLM batch, flex and priority tiers, regional premiums, tool calls, cache writes and storage, fine-tuning, hosting, and volume commitments, unless a row's notes say so.
- **LLMs:** text input and output $/1M tokens at the lowest context band. `cachedInputPerM` is the cache-read price, and only when the provider publishes one. A model without a published cache price gets no cache discount in the calculator.
- **Promotions:** a promotional rate is used while it runs, with its end date in `notes` ("through YYYY-MM-DD"). Once a promotion ends, the strict validator flags the row.
- **Lifecycle:** a model stays in the catalog until its announced shutdown date, which is recorded in `retiresOn`. The app hides the model from that date even before the next refresh, and saved selections fall back to the defaults. The next refresh deletes the row.
- **IDs are permanent.** Overrides and share links are keyed by id, so a model keeps its id even when its display name changes.

## Derived speech rates

Derived rates are rounded to six decimal places. They are planning estimates, not provider guarantees: speech speed, language, prompts, silence, request minimums, reasoning and extra output can all change the bill.

| Product | Conversion used |
| --- | --- |
| General Gemini transcription | `(1,920 × audio input $/M + 175 × text output $/M) / 1,000,000` per minute (32 audio tokens/s, 175 transcript tokens/min). Prompt and reasoning tokens are extra |
| Dedicated Gemini / OpenAI transcription | The provider's published estimated $/minute, including transcript output where it is token-billed |
| Mistral Voxtral Small transcription | $0.004 per audio minute + 175 transcript tokens/min at the text output rate |
| Gemini TTS | 1,000 characters ≈ 250 text input tokens and 66.667 s of speech at 15 chars/s. Audio output is 25 tokens/s. Both token charges are included |
| OpenAI GPT-4o mini TTS | Same text and speech assumptions, with 20 audio output tokens/s (OpenAI's audio-token duration convention) |
| Soniox STT | 30,000 audio input tokens + 15,000 text output tokens per hour of audio. Context and translation may add tokens |
| Soniox TTS | 1,000 characters ≈ 300 text input tokens and 600 audio output tokens |
| Cartesia | Effective Scale-plan rate ($/month ÷ included credits). TTS ≈ 1 credit/character. Ink STT credits per second per the credit rules. Assumes the plan is fully used; the subscription minimum and overages are not modeled |
| Hourly speech APIs | Published hourly rate ÷ 60. Request minimums and add-ons are noted where relevant |
| Sarvam | Native INR rate (per 1M tokens, per minute, per 1k characters) ÷ a **fixed 95.3 INR/USD**. This is a stable planning assumption, not a spot quote. The Settings FX control changes only the display currency |

Conversion references: [Gemini audio tokenization](https://ai.google.dev/gemini-api/docs/audio), [Google TTS pricing](https://cloud.google.com/text-to-speech/pricing), [OpenAI audio token duration](https://developers.openai.com/api/docs/guides/voice-latency-cost), [Soniox pricing](https://soniox.com/pricing), [Cartesia credit rules](https://docs.cartesia.ai/pricing).

## Provider source index

| Provider | Prices | Lifecycle |
| --- | --- | --- |
| OpenAI | [API pricing](https://developers.openai.com/api/docs/pricing), [model pages](https://developers.openai.com/api/docs/models) | [Deprecations](https://developers.openai.com/api/docs/deprecations) |
| Google Gemini | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) | [Deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| Google Cloud | [Speech-to-Text](https://cloud.google.com/speech-to-text/pricing), [Text-to-Speech](https://cloud.google.com/text-to-speech/pricing) | Release notes on the same sites |
| Anthropic | [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) | [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| Cerebras | [Models](https://inference-docs.cerebras.ai/models/overview), [pricing](https://www.cerebras.ai/pricing) | [Deprecations](https://inference-docs.cerebras.ai/support/deprecation) |
| Groq | [Model catalog](https://console.groq.com/docs/models) and per-model pages (`/docs/model/<id>`, which also give cached-input rates). groq.com/pricing redirects to the homepage | [Deprecations](https://console.groq.com/docs/deprecations) |
| Together AI | [Pricing](https://www.together.ai/pricing), [serverless models](https://docs.together.ai/docs/serverless-models) | [Lifecycle](https://docs.together.ai/docs/deprecations). This takes precedence over stale pricing rows. [Changelog](https://docs.together.ai/docs/changelog) |
| Fireworks | [Serverless pricing](https://docs.fireworks.ai/serverless/pricing). Its table can lag retirements, so confirm "Serverless: Supported" on the model page | [Changelog](https://docs.fireworks.ai/updates/changelog), model pages on app.fireworks.ai (`deprecationDate`) |
| DeepInfra | [Pricing](https://deepinfra.com/pricing), model pages | Model pages |
| Mistral | [API pricing](https://docs.mistral.ai/inference/pricing) and model cards (`docs.mistral.ai/models/<slug>`). Cache reads are 10% of input unless the pricing page lists a different rate | [Models, deprecated & retired](https://docs.mistral.ai/models), [release notes](https://docs.mistral.ai/resources/release-notes) |
| Sarvam | [Pricing](https://docs.sarvam.ai/api/getting-started/pricing) (pay-as-you-go column) | [Models](https://docs.sarvam.ai/api/getting-started/models), [Token Factory models](https://docs.sarvam.ai/api/token-factory/models), [changelog](https://docs.sarvam.ai/changelog) |
| Azure | [Speech pricing](https://azure.microsoft.com/en-us/pricing/details/speech/) (the rendered page shows placeholders, so read the `data-amount` attributes in the HTML), [Retail Prices API](https://learn.microsoft.com/en-us/rest/api/cost-management/retail-prices/azure-retail-prices), filtered `armRegionName eq 'eastus' and contains(productName,'Speech')`; speech meters now sit under the 'Foundry Tools' service | [MAI Transcribe models](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-transcribe) |
| Deepgram | [Pricing](https://deepgram.com/pricing) | [Changelog](https://developers.deepgram.com/changelog) |
| ElevenLabs | [Direct API pricing](https://elevenlabs.io/pricing/api) | Model docs |
| Cartesia | [Plans](https://www.cartesia.ai/pricing), [credit rules](https://docs.cartesia.ai/pricing) | [Older models](https://docs.cartesia.ai/build-with-cartesia/tts-models/older-models) |
| Soniox | [Pricing](https://soniox.com/pricing) | [STT models](https://docs.soniox.com/stt/models), [TTS models](https://docs.soniox.com/tts/models) |

Adding a new provider changes the catalog's scope, so it is a product decision rather than part of a routine refresh. List candidate providers in the PR instead of adding them.
