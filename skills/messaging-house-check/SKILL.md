---
name: messaging-house-check
description: Use when a draft launch post, deck, or landing page needs a messaging audit against your positioning and proof.
---

# Messaging House Check

## When to use this

Use this skill before a draft goes to review or publish, when you need to know whether the copy matches the positioning and carries proof. Do not use it to create positioning from scratch; use `positioning-canvas` first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, voice, proof points, and words to avoid. Also read the positioning canvas if supplied. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- The draft copy, with the channel named (email, landing page, deck, social)
- The positioning canvas or company context
- The one action the reader should take

## Steps

1. **Identify the reader and the promise.** State who the draft addresses and what it promises in one sentence each. Done when both sentences use words from the draft or the canvas, not new claims.
2. **Score the draft against the messaging house.** Check five items: reader named, problem stated, wedge clear, proof present, one call to action. Give each pass, weak, or missing. Done when every score has a quoted line or `not present`.
3. **Flag unsupported claims.** List every claim that lacks proof in the canvas or draft, and mark it `[to verify]`. Done when no claim is left without a proof status.
4. **Find word problems.** Mark jargon, vague adjectives, and words the company context says to avoid. Done when each marked word has a plainer replacement suggested.
5. **Rewrite.** Produce a revised draft that keeps the author's voice, fixes the flagged lines, and preserves the length within 10 percent. Done when every changed passage is marked in the issue list with the reason.
6. **Return the scorecard and the rewrite.** Include a short list of what to test with readers next. Done when the output has all three parts: scorecard, rewrite, issues.

## Output format

Return markdown with these sections:

- `## Scorecard` (table: item, pass/weak/missing, evidence from draft)
- `## Rewritten draft`
- `## Issues fixed` (table: original line, issue, rewritten line)
- `## What to test with readers`

Keep the rewrite within 10 percent of the draft's word count.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Do not change the reader, promise, or call to action without listing it as a decision for the author.
- Keep the author's voice. Replace vague words, not personality.
