---
name: refresh-pricing
description: Refresh the LLM/STT/TTS price catalog in src/data/pricing.ts from official provider sources — verify every rate, add new models, drop retired ones, validate, and open a PR. Used by the weekly scheduled refresh; run it by hand with /refresh-pricing.
---

# Refresh the price catalog

The catalog (`src/data/pricing.ts`) drives every number the calculator shows, and people quote customers from it. A wrong price is worse than a stale one, so every change needs an official source, and anything you cannot verify stays as it is and gets reported.

Read `docs/pricing-methodology.md` first. It defines what the catalog covers, which tier and context band to use, the derived-rate formulas for token-billed speech, the fixed INR conversion, and the official source list for each provider.

## 1. Baseline

```sh
npm ci
npm run pricing:validate -- --strict
```

Strict mode lists what has already gone stale: rows past their `retiresOn` date, promotions whose end date has passed, and notes that mention a shutdown date without a matching `retiresOn`. Every item on that list must be resolved by the end of the refresh.

## 2. Research — one pass per provider

Cover every provider in the methodology source index, split across parallel subagents if you have them (for example: OpenAI · Google · Anthropic + Mistral + Cerebras + Groq · Together + Fireworks · DeepInfra · Azure + Deepgram + ElevenLabs · Cartesia + Soniox + Sarvam). For each provider:

1. **Verify every existing row** against the provider's own pricing page: input, output and cached-input $/1M tokens for LLMs, $/audio-minute for STT, $/1k characters for TTS.
2. **Find new models and versions** with public pay-as-you-go pricing: new releases, new versions of listed families, and any speech model that fits the per-minute or per-1k-character shape.
3. **Check the lifecycle** on the deprecations or changelog page. If a shutdown date has passed, remove the row. If one has been announced, keep the row and set `retiresOn`.
4. **Check promotions.** If a promotion has ended, switch to the regular rate. If it is still running, keep the promotional rate and put its end date in `notes` ("through YYYY-MM-DD").

Evidence rules:
- Only the provider's own pages count: pricing, model docs, deprecations, changelog and official announcements. Aggregators (OpenRouter, LiteLLM, blogs) are hints, not evidence.
- If a page will not load, try the provider's other official URLs, such as docs mirrors, `.md` versions or public model-list APIs. If you still cannot verify a row, leave it unchanged and list it as unverified. Never guess a number, and never remove a row only because a page failed to load.
- Price moves of 50% or more need a direct quote from the source in the PR.

## 3. Edit `src/data/pricing.ts`

- **Never rename or reuse an id.** Saved selections, custom-price overrides and share links are keyed by id. To change a display name, edit `name`.
- New ids follow `<provider-prefix>-<model-slug>`, lowercase and hyphenated, like the rows around them. Group each new row with its provider, newest models first.
- Each row has a `sourceUrl` pointing to the provider's price page or model page.
- Keep `notes` short and factual: context-tier surcharges, promotion end dates, "API shutdown YYYY-MM-DD", the inputs of any derived estimate, and "cache writes extra" where it applies.
- `preview: true` marks preview, beta or experimental models.
- Derived speech rates use the methodology formulas, rounded to 6 decimals.
- Set `PRICING_AS_OF` and the date in the header comment to today's date.
- Do not change `DEFAULT_SELECTION` unless a default model is retiring. The validator rejects a default that has a `retiresOn`.

## 4. Validate

```sh
npm run pricing:validate -- --strict   # must pass with 0 warnings
npm run build                          # typecheck + production build
npm run pricing:diff -- origin/main    # change table for the PR and changelog
```

Fix every error and warning rather than suppressing it. If the diff shows a ⚠️ move of 50% or more, re-open the source and confirm it.

## 5. Record

Add a dated section at the top of `docs/pricing-changelog.md` with:
- a one-line summary (rows verified, added, removed, repriced)
- each price change, addition and removal, with its evidence link
- unverified rows and why they could not be checked
- upcoming shutdowns and promotion end dates found during this pass

If a provider's sources moved, or a conversion assumption changed, update `docs/pricing-methodology.md`.

## 6. Ship

- Branch: `pricing/refresh-YYYY-MM-DD`. Commit message: `Pricing refresh YYYY-MM-DD: <n> repriced, <n> added, <n> removed`.
- Open a PR against `main`. In the body, include the `pricing:diff` output, evidence links for each change, the unverified list and upcoming dates. CI re-runs validation and posts the diff to the job summary.
- If the research found **no catalog changes**, skip the PR. Report "verified, no changes" with the unverified list, and leave the catalog as it is.
- **Weekly scheduled run only:** once every CI check on the PR has passed, squash-merge it. Merging deploys the site. If CI fails, fix the cause and push again. If you cannot fix it, leave the PR open, add a comment explaining the failure, and do not merge. A manual `/refresh-pricing` run stops after opening the PR unless the user asks for a merge.
