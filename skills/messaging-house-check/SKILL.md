---
name: messaging-house-check
description: Use when a draft launch post, deck, landing page, or email needs an evidence-backed messaging audit and rewrite against positioning and proof.
---

# Messaging House Check

## When to use this

Use this skill before a draft goes to review or publish, when you need a verdict on whether the copy matches positioning, carries proof, and avoids banned language. Do not use it to create positioning from scratch; use `positioning-canvas` first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, voice, approved proof points, and words to avoid. Read the positioning canvas and proof register supplied as input.

## Inputs

Ask once for everything missing, then wait.

| Input | Required | If missing |
|---|---|---|
| Draft copy with the channel named (email, landing page, deck, social) | Required | Ask and wait. |
| Positioning canvas or approved key claims, plus proof register | Required | Ask and wait. If supplied but not approved, mark `PENDING APPROVAL` and limit the verdict to draft-only findings. |
| The one action the reader should take | Required | Ask; if the draft has no action, score Call to action as missing. |
| Style guide | Optional | Use `references/banned-words.md`. |

## Steps

1. **Read back the draft and build the claim map.** State the reader, the promise, the action, and the draft's word count. List every factual claim in the draft: numbers, names, dates, superlatives, and comparisons. Map each claim to an approved proof source or mark it `[to verify]` with an owner. Done when every factual claim appears in the claim map with a proof status.
2. **Score the five messaging items.** Check reader named, problem stated, wedge clear, proof present, and one call to action. Give each `Pass`, `Weak`, or `Missing`, with a quoted line from the draft or `not present`. Done when every score cites a line or states that it is absent.
3. **Set the verdict.** Use `Publishable` only when all five items pass and no claim is unsupported. Use `Needs fixes` when items are weak or missing but every claim has a path to proof. Use `Blocked` when a core claim has no proof, the canvas is missing, or the CTA conflicts with the approved action. Done when the verdict appears first with one sentence naming the deciding issue.
4. **Check words and AI patterns.** Read `references/banned-words.md`. Flag banned words, jargon, vague adjectives, long dashes, semicolons, paired-contrast lines, and generic openings. Done when each flagged phrase has a plainer replacement.
5. **Rewrite the draft.** Keep the author's voice. Fix flagged lines, remove or mark unsupported claims, and keep the length within 10 percent of the original. Do not add any new claim. Done when every changed passage appears in the issues table with its reason.
6. **Close with next tests.** List two or three reader questions or tests that would settle what the draft still assumes. Done when the verdict, claim map, scorecard, rewrite, issues, and test list are all present.

## Output format

Return markdown with these sections:

- `## Verdict` (`Publishable`, `Needs fixes`, or `Blocked`, plus one-line reason)
- `## Readback and assumptions`
- `## Claim map` (table: claim in draft, proof source or `[to verify]`, owner, status)
- `## Scorecard` (table: item, Pass/Weak/Missing, evidence from draft)
- `## Rewritten draft`
- `## Issues fixed` (table: original line, issue, rewritten line)
- `## What to test with readers`

Keep the rewrite within 10 percent of the draft's word count. Do not publish or schedule anything.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns `[to verify]`.
- Do not mark an item Pass without a quoted line from the draft.
- Do not change the reader, promise, or call to action without listing it as a decision for the author.
- Do not let a `Publishable` verdict stand while any claim is `[to verify]`; switch to `Needs fixes` or `Blocked`.
- Keep the author's voice. Replace vague words, not personality. Plain words from `references/banned-words.md` win.
