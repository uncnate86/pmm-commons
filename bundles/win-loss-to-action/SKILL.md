---
name: win-loss-to-action
description: Use when you have five or more win/loss interview notes and need patterns, an objection library, and a discovery call plan that tests what you learned.
---

# Win/Loss to Action

One skill, one install: this bundle runs the win/loss-to-action sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/win-loss-synthesizer.md` before step 1.
2. `references/objection-intelligence.md` before step 3.
3. `references/discovery-call-prep.md` before step 5.
4. `references/banned-words.md` before writing customer-facing lines.

If `company-context.md` exists in the working directory, read it and use its ICP, positioning, and approved proof. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- At least five anonymized win/loss notes or interview summaries with outcome, segment, competitor, and date
- Buyer wording where available; label any seller summaries as seller evidence
- Approved positioning, proof points, and the buyer role or deal for the next discovery plan
- Team roles for owners

If fewer than five notes are supplied, stop and say so; do not synthesize patterns from a smaller sample.

## Human checkpoints

- **After step 1:** stop and wait for the sales or PMM lead to confirm the top patterns and actions.
- **After step 5:** stop and wait for approval of the objection library and call plan.
- Never publish, send to a customer, or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `win-loss-synthesizer` per `references/win-loss-synthesizer.md` on the notes. Done when the output has the sample table, top patterns with win/loss counts and share of notes, anonymized quotes with note ids, actions with owner and measure, and limits. No customer or contact names appear.
2. **Checkpoint 1:** request confirmation of the top patterns and actions. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
3. Run `objection-intelligence` per `references/objection-intelligence.md` using the same records. Done when buyer evidence is separated from seller evidence, every objection has a category, frequency, severity, confidence, proof or gap, and conflicts and handoffs are listed.
4. If any pattern has fewer than two mentions or only seller evidence, label it a hypothesis. Done when the limitation appears in the library.
5. Run `discovery-call-prep` per `references/discovery-call-prep.md` for the next call persona, using the top pattern and top objection. Done when the call card has a lead hypothesis and fallback with source and label, a timed open-question plan, a fast disqualify line, a sourced edge or named gap, and an outcome prompt.
6. **Checkpoint 2:** request approval of the objection library and discovery call plan. Done when approved with a name and date, or edits returned.
7. Collect gaps and owners into one list. Done when every unproven claim or missing input has an owner and next question.

## Output format

Return one markdown file named `win-loss-pack-<id>.md` with these sections in order:

- `## Win/loss synthesis`
- `## Objection library`
- `## Discovery call plan`
- `## Gaps and owners` (table: gap, why it matters, owner, next question)

Do not save a file unless asked.

## Rules

- Do not invent quotes, frequencies, deal outcomes, or customer names. Use note ids only; remove personal data.
- Do not synthesize patterns from fewer than five notes.
- Separate buyer evidence from seller summaries; never count seller hearsay as a buyer objection.
- Do not promise a pricing, packaging, or positioning change; route those to the owner.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
