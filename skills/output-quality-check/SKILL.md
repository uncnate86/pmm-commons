---
name: output-quality-check
description: Use when you need an independent check that a PMM artifact meets the originating skill's own stated requirements.
---

# Output Quality Check

## When to use this

Use this skill to verify whether an artifact followed the skill that produced it: required sections, rules, gates, and evidence labels. Do not use it to judge whether an asset matches company messaging or whether a SKILL.md is well structured. It verifies; it does not edit.

## Read this first

Read the originating skill's `SKILL.md` before evaluating. If the origin is unclear, ask which skill produced the artifact. If the artifact is missing, ask for it; do not verify a summary when the full version is available.

## Inputs

Ask for or collect:

- The complete artifact and its version or date
- The originating skill's current `SKILL.md`
- Sources or inputs needed to confirm any cited claims

## Steps

1. **Extract the standard.** Read the originating skill and list only its explicit, applicable requirements: required sections, process evidence, output rules, quality gates, evidence labels, and approval requirements. Done when each requirement has a source line or section in that skill; if it lists none, report that and mark checks UNVERIFIABLE rather than inventing a rubric.
2. **Check every requirement against the artifact.** Read the full artifact and cite the location or quote that supports each result. Use PASS when evidence meets the requirement, FAIL when the artifact omits or contradicts it, NOT_APPLICABLE only when the skill allows a conditional skip and the artifact explains why, and UNVERIFIABLE when required evidence is unavailable. Done when every applicable requirement has one result and a citation.
3. **Set the overall status.** Mark PASS only when every applicable criterion is PASS or NOT_APPLICABLE and none is UNVERIFIABLE; otherwise mark NEEDS_CORRECTION. Done when the status follows that rule and unverifiable items are counted separately from FAIL.
4. **Write required corrections.** List only FAIL results, ranked by impact, with finding id, violated requirement, artifact location, why it fails, required correction, and the originating skill to route it to. Done when every FAIL has an id and a route.
5. **List unverifiable items.** Name the missing source or input for each UNVERIFIABLE result; do not call it an error. Done when each item can be closed by a named input.
6. **Keep reviews separate and close the loop.** Do not rewrite the artifact or approve it; note that a separate messaging check may be needed for market-facing copy. Done when re-verification instructions say to inspect the corrected artifact and update existing finding ids.

## Output format

Return markdown with these sections:

- `## Output quality verification: [artifact]`
- `- Originating skill: [skill]`
- `- Overall status: PASS or NEEDS_CORRECTION`
- `- Standard inspected: [skill version or date]`
- `## Requirements` (table: requirement, source in skill, result, evidence in artifact, finding or correction)
- `## Required corrections` (only FAIL findings; omit when none)
- `## Unverifiable items` (missing source or input for each)

Keep the output under 900 words.

## Rules

- Do not invent a universal rubric or import criteria from another skill. Use only requirements stated by the originating skill.
- Do not silently edit, patch, or approve the artifact. Report corrections and route them back.
- A claim that a step was completed is not evidence when the source or artifact is unavailable; mark it UNVERIFIABLE.
- Do not combine this result with a message-to-canon alignment result; keep them separate.
