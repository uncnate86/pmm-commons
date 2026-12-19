---
name: positioning-canvas
description: Use when you have product notes and customer evidence and need one evidence-backed positioning canvas for a launch, pitch, or messaging review.
---

# Positioning Canvas

## When to use this

Use this skill after research for a launch or repositioning, when you need one page a CEO, product lead, and sales lead can agree or disagree with in one session. Do not use it without customer evidence and product notes: ask for them and wait. For later steps, use `launch-brief` and `messaging-house-check`.

## Read this first

Read `company-context.md` if it exists. If it conflicts with supplied material, name the conflict: product notes win on what the product does; customer evidence wins on alternatives, value, and best-fit customers. State the winner and what would settle it.

## Inputs

Ask once for everything missing, then wait.

| Input | Required | If missing |
|---|---|---|
| Customer evidence: call notes, transcripts, interviews, or win/loss notes covering how buyers found the product, what they compared, and why they chose it | Required | Ask and wait. Ask for calls with buyers in the segment and two questions: what would you do without it, and who pays? |
| Product notes: what the product does today | Required | Ask and wait. |
| Competitor scan | Optional | Build alternatives from what customers named; mark `[no competitor scan given]`. |
| Internal views or earlier positioning | Optional | Say they were not given; note departures if supplied. |
| Style guide | Optional | Use `references/banned-words.md`. |

## Steps

1. **Read back the material and list gaps.** Say in 3 to 5 lines what the product does and what the customer evidence says, attributing each fact (role and company type, count of calls, or document name). List every missing required input and every optional one not supplied. Done when the readback and missing list appear before the canvas.
2. **List competitive alternatives.** Include doing it by hand or doing nothing when customers named it. List only alternatives customers named, plus scan-only groups your internal views name; mark those `from the scan, no customer named it`. State how many calls named each alternative. Done when every row has an evidence count or label, and exclusions are named under the table.
3. **Choose at most three unique attributes.** Pick the hardest to copy from the material. Check each attribute against one alternative at a time; a scan line about what an alternative does does not prove what it lacks. Mark each unchecked pair `[not checked against <alternative>]`. Name what stays out and why. Done when there are three attributes or fewer, each with its alternative check.
4. **Write one value line per attribute.** Say what the customer can do and the cost of the problem it removes, not what the feature is. Use the customer's words with speaker attribution where a quote exists. Mark any outcome without a figure as `intended value`. Mark single-source figures. Done when each value maps to one attribute and every figure carries a source.
5. **Describe best-fit customers.** Give company type and size, team, buyer, and the trigger moment. Mark single-source figures. If the material does not say who signs or pays, write `[who pays: <who to ask> would fill it]`. Done when all five fields appear.
6. **Pick the market category.** Choose a category buyers already search and budget for, say which corner the product wins, and weigh a specialist category against a corner of the current one. Mark unsupported choices `[not shown in material: <what shows it>]`. Name words to avoid when the material supports it. Done when the category, corner, and evidence status are stated.
7. **Write the positioning sentence, difference, and risk.** Keep the sentence to 35 words or fewer, in words the material's buyers use, naming who it is for, what they can do, and what only this product gives. Write 2 to 4 sentences of difference with evidence. Name one risk: the claim everything depends on, what happens if the buyer does not see it, and its source or `[our view]`. Done when the word count is checked and the risk names one claim.
8. **Run the draft check.** Read `references/banned-words.md`; check every field for evidence or a bracketed gap; confirm no invented names, figures, quotes, dates, or capabilities. Rewrite failures and check again. Read the draft as a CEO who has not seen the research and cut what they would stumble on. Done when every check passes.

## Output format

Return markdown with these sections:

- `## Readback and missing inputs`
- `## Positioning canvas: <product>`
  - `### Positioning in one sentence`
  - `### What makes it different`
  - `### Risk in this positioning`
  - `### Competitive alternatives` (table: alternative, what it is good at, why it falls short, evidence)
  - `### Unique attributes` (numbered; at most 3; what stays out)
  - `### Value` (numbered to match attributes; quote or intended value)
  - `### Best-fit customers`
  - `### Market category`
  - `### Proof and gaps` (table: claim, proof or gap, owner and question)
  - `### Competitor objections and responses`
- `## Notes` (gaps, disagreements, choices made least certain first; 200 words or fewer)

Keep the canvas to 300 to 900 words, fewer only when the material is thin. Do not save a file unless asked.

## Rules

- Every field carries evidence: a quote with role and company type, a count of calls, or a document. Otherwise write a bracketed gap naming what would fill it.
- Do not invent names, figures, quotes, dates, or claims.
- At most three unique attributes; name each alternative that was checked.
- Keep the positioning sentence to 35 words or fewer in buyer words. Always name the risk and its source or `[our view]`.
- Use plain words; avoid `references/banned-words.md`, long dashes, and semicolons in the canvas.
- When inputs conflict, name the disagreement and the winner. When a required input is missing, ask and wait.
