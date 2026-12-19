---
name: launch-readiness-check
description: Use when grading a full set of launch assets against the approved canon before go-live and you need a go/no-go scorecard.
---

# Launch Readiness Check

## When to use this

Use this skill as the last gate before a launch, when every asset is drafted and you need one verdict on whether the launch can go. Do not use it to write the launch assets; finish positioning, the launch brief, and the draft copy first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its positioning, ICP, proof points, and voice as the canon. Also read the launch brief and approved claims supplied. If no approved canon exists, stop and say so.

## Inputs

Ask for or collect:

- Approved positioning, launch brief, and claims or proof register with a version
- Every launch asset, with name, type, owner, and approval status
- Status of enablement, product availability, support handoff, and measurement readiness

## Steps

1. **Confirm the canon.** Name the canon version and the sources it comes from (company context, positioning canvas, claims register). Done when the scorecard header lists one canon version and flags any conflict for human review.
2. **Inventory the asset set.** List every asset with type, owner, and whether it was provided. Done when assets named but not supplied are marked Not reviewed; an incomplete set cannot receive a Ready verdict.
3. **Review each asset against the canon.** Check for banned or unsupported claims, wrong or unscoped numbers, missing qualifiers, off-canon positioning, wrong product names, and unresolved placeholders. Done when every issue has a severity (Block, Fix, Suggest), the exact asset text, the rule or source, and an on-canon fix.
4. **Roll up the findings.** Count assets and flags by severity and rank the top blockers by how many assets repeat them, then by customer exposure. Done when the rollup table reconciles with the flags by asset.
5. **Check launch-wide readiness.** Score approvals, enablement, product availability, support handoff, and measurement readiness. Done when each item has a requirement, evidence, owner, status, and resolve-by milestone; unknown status is Not ready.
6. **Write the verdict.** Choose Ready, Ready after fixes, or Not ready. Done when the verdict is one line at the top and names the deciding issue.

## Output format

Return markdown with these sections:

- `**Verdict: [Ready / Ready after fixes / Not ready].** [one-line reason]`
- `## Inputs and assumptions`
- `## Rollup` (table: assets, Block, Fix, Suggest, counts by asset verdict)
- `## Top blocking issues` (table: issue, rule, assets affected)
- `## Asset scorecard` (table: asset, type, Block, Fix, Suggest, verdict)
- `## Flags by asset` (table: severity, asset text, rule broken, on-canon fix)
- `## Launch-wide readiness` (table: item, requirement, evidence, owner, status)
- `## Not reviewed`

Keep the scorecard under 900 words.

## Rules

- Do not invent flags, claims, metrics, quotes, or approvals. If an asset is clean, say "No issues. Ready."
- A Block anywhere makes the launch Not ready. An unresolved required readiness gate makes it Not ready.
- Cite a rule or canon source for every flag. A flag with no rule is an opinion; cut it.
