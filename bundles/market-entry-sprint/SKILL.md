---
name: market-entry-sprint
description: Use when evaluating a new segment or region and you need a Go, Explore, or Pass call, a buyer definition, and a competitor map.
---

# Market Entry Sprint

One skill, one install: this bundle runs the market-entry-to-buyer sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/market-entry-brief.md` before step 1.
2. `references/icp-and-buyer-personas.md` before step 3.
3. `references/competitor-profiling.md` before step 4.
4. `references/banned-words.md` before writing customer-facing lines.

If `company-context.md` exists in the working directory, read it and use its current market, ICP, and positioning. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Current market, candidate segment or region, goal, timeline, and what "worth it" means
- Sourced CRM counts, ACV, win rates, market reports, pricing, and constraints
- Current ICP, proof points, and known competitors or alternatives in the new market
- Team roles for owners

## Human checkpoints

- **After step 1:** if the recommendation is `Pass`, stop and return the market entry brief only. If `Explore` or `Go`, continue.
- **After step 4:** stop and wait for the strategy owner to approve the call, personas, and competitor map.
- Never publish or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `market-entry-brief` per `references/market-entry-brief.md`. Done when the output opens with one line for Go, Explore, or Pass, and includes market definition, TAM/SAM/SOM with labels and formulas, candidate scorecard, buyer delta, constraints, and top three risks with tests.
2. **Pass stop:** if the recommendation is `Pass`, stop and return the brief with its gaps. Done when no personas or competitor profile are written for a market the user should not enter.
3. Run `icp-and-buyer-personas` per `references/icp-and-buyer-personas.md` for the candidate market. Use Evidence mode only when customer evidence exists; otherwise use Hypothesis mode and label every attribute Sourced, Assumed, or Gap. Done when the persona message map, profiles, buying committee, anti-persona, and validation plan are complete.
4. Run `competitor-profiling` per `references/competitor-profiling.md` in landscape or entity profile mode for the candidate market. Done when the profile lists mode and scope, evidence types and dates, normalized comparison, change register, and five evidence gaps with owners.
5. **Checkpoint:** request approval of the call, personas, and competitor map. Done when approved with a name and date, or edits returned.
6. Collect evidence gaps and next tests into one list. Done when every gap has an owner and a validation test.

## Output format

Return one markdown file named `market-entry-pack-<id>.md` with these sections in order:

- `## Market entry brief` (recommendation first)
- `## ICP and buyer personas` (when the call is Explore or Go)
- `## Competitor profile` (when the call is Explore or Go)
- `## Evidence gaps and next tests` (table: gap, why it matters, test, owner, due)

Do not save a file unless asked.

## Rules

- Do not invent market sizes, account counts, win rates, or customer names. Use Sourced, Assumed, or `Gap: not sized` on every figure.
- Do not carry the current buyer into a new market as validated; label differences as hypotheses.
- Do not write a high-attractiveness profile that ignores a blocking constraint or weak evidence.
- Stop on a Pass call and at the approval checkpoint unless an unattended-run override is explicitly given.
