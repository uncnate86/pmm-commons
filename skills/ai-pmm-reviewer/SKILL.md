---
name: ai-pmm-reviewer
description: Use when an AI-generated or AI-assisted B2B marketing draft needs PMM review for strategy, customer truth, proof, and plain English.
---

# AI PMM Reviewer

## When to use this

Use this skill before an AI-assisted draft ships, when you need PMM judgment on whether it is sharp, true, and specific. Do not use it to invent a new positioning; use `positioning-canvas` when the strategy is unsettled.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its positioning, ICP, proof points, and words to avoid. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- Draft asset, channel, and intended reader
- Positioning, messaging framework, or company context
- Customer proof, quotes, call notes, or competitive notes when available

## Steps

1. **Name the job of the draft.** State who the reader is, the decision or action the asset should drive, and what must change in their mind. Done when the job fits in one sentence.
2. **Check strategic fit.** Test the draft against the positioning: target segment, alternative or status quo, pain and business consequence, differentiated value, proof, customer language, and tradeoffs. Done when the logo-swap test is answered.
3. **Classify issues by layer.** Sort every issue into positioning, messaging, evidence, voice, or copy. Done when each issue quotes the draft line and names its layer.
4. **Find the AI tells.** Flag vague openings, symmetric lists that say little, generic verbs and adjectives, claims without a mechanism, and lines no customer would say. Done when each flag states the business risk.
5. **Score the draft.** Rate ten areas from 1 to 5: audience, problem specificity, status quo, differentiated value, proof, customer language, plain English, narrative flow, distinctiveness, and sales usefulness. Done when the overall score and top three reasons are shown without inflation.
6. **Rewrite where judgment is clear.** Fix the lines that have evidence behind them; mark missing proof as `[to verify]`; keep the author's voice. Done when each rewrite maps to a quoted issue and no unsupported claim is added.

## Output format

Return markdown with these sections:

- `## Job of the draft`
- `## Scorecard` (table: area, score 1 to 5, reason)
- `## Top issues` (table: layer, quoted line, why it fails, fix)
- `## Rewrite` (only the lines that change, with the full revised section)
- `## What still needs evidence`

Keep the review under 900 words.

## Rules

- Do not invent proof, quotes, metrics, customers, or sources. Mark missing evidence as `[to verify]`.
- Do not treat a weak strategy as a copy problem; fix the layer first.
- Do not inflate scores because the prose sounds fluent.
- Do not use the filler verbs and adjectives from the words-to-avoid list in the rewrite.
