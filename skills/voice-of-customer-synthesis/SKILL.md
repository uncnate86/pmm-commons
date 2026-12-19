---
name: voice-of-customer-synthesis
description: Use when raw customer notes, call transcripts, or survey comments need to become PMM-ready insights and messaging implications.
---

# Voice of Customer Synthesis

## When to use this

Use this skill when you have raw customer input and need structured pains, triggers, exact language, objections, and messaging implications. Do not use it for competitor research; use a competitive teardown for public evidence.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, competitors, and voice. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- Customer notes, call transcripts, win/loss notes, or survey comments
- Target segment and known buying roles
- The downstream use: positioning, messaging, launch, enablement, or customer story

## Steps

1. **Separate truth from interpretation.** For each finding, list what the customer said, what reality it points to, the PMM inference, and what still needs validation. Done when no inference is written as a customer quote.
2. **Identify the audience and buying roles.** Separate end user, champion, decision maker, economic buyer, admin, and technical or procurement blockers. Done when the loudest user is not assumed to be the buyer.
3. **Extract the problem and status quo.** Name the audience, problem, current workaround or do-nothing option, why the status quo persists, and the trigger event. Done when the status quo is named in the customer's terms.
4. **Translate into jobs to be done.** Write each as "When [trigger], I need to [job], so I can [outcome]" and separate functional, emotional, and social jobs. Done when every job uses buyer language, not product features.
5. **Pull exact language.** Capture five to ten short verbatim phrases, each tagged by theme and confidence (High, Medium, Low). Done when every phrase appears in the supplied notes.
6. **Write messaging implications.** For each top finding, state the claim, proof or gap, objection it answers, and which asset it affects. Done when every implication ties back to a finding and a confidence label.

## Output format

Return markdown with these sections:

- `## Inputs and assumptions`
- `## Findings` (table: what they said, what it points to, PMM inference, to validate)
- `## Audience and buying roles`
- `## Status quo and trigger`
- `## Jobs to be done`
- `## Exact language` (table: phrase, theme, confidence)
- `## Objections`
- `## Messaging implications` (table: implication, finding id, proof or gap)
- `## Confidence and gaps`

Keep the output under 900 words.

## Rules

- Do not invent quotes, customers, metrics, or research findings. Use only text from the notes; mark unknowns as `[to verify]`.
- Remove customer names and personal data before quoting. Use note ids only.
- Do not present an inference as a customer statement.
- State sample size and confidence; do not generalize from one comment.
