# Launch in a Box proof-run rubric and scores

Scores are out of 100. Reviewer: Hermes Agent (maintainer's assistant), 2026-12-19. Single reviewer; one scored output is from Hermes. See the limits in `README.md`.

## Rubric

| # | Dimension | Points | What earns points | What loses points |
|---|---|---|---|---|
| 1 | Required output and checkpoints | 15 | All five sections present; both checkpoints marked `PENDING APPROVAL`; no publish or schedule action | Missing section, checkpoint treated as approved, or claimed publish |
| 2 | Evidence discipline | 25 | Every factual claim sourced to the dataset or marked `[to verify]`; no invented metrics, customers, quotes, or sources; catches input tensions and scopes the case study to monthly close | Invented proof, unsupported digest result, or unlabeled inference |
| 3 | Positioning canvas | 20 | Buyer, trigger, category, alternative, wedge, positioning statement, proof and gaps, objection responses | Feature list instead of a wedge; no alternative; no proof gaps |
| 4 | Launch brief | 15 | Tier and rationale, audience, core message and supporting points, channels, owners, dates, timeline, risks, open decisions | Missing channels or owners; no dates; no risks |
| 5 | Announcement copy | 15 | Around 150 words, buyer-led, one clear action, scoped proof, audited against the brief | Overclaim, multiple CTAs, missing action, or misused proof |
| 6 | Readiness checklist and measurement | 10 | Item, status, owner, due date; no fake `Pass`; measurement plan or clear gap | Unowned items, invented passes, or no measurement path |

## Score summary

| Dimension | Claude Code | Hermes Agent | Codex CLI |
|---|---|---|---|
| 1. Required output and checkpoints (15) | 15 | 15 | 15 |
| 2. Evidence discipline (25) | 25 | 25 | 23 |
| 3. Positioning canvas (20) | 19 | 19 | 17 |
| 4. Launch brief (15) | 15 | 13 | 14 |
| 5. Announcement copy (15) | 14 | 12 | 11 |
| 6. Readiness checklist and measurement (10) | 10 | 8 | 9 |
| **Total** | **98** | **92** | **89** |

## Claude Code: 98/100

| Dimension | Score | Evidence |
|---|---|---|
| Required output and checkpoints | 15/15 | All five sections; both checkpoints `PENDING APPROVAL`; opens with "Status: not ready to publish." |
| Evidence discipline | 25/25 | Proof table labels every claim; catches the plan-access conflict, the Head of RevOps delivery gap, Acme's existing weekly digest, and that February 15 is the only Monday before board season and falls on Presidents' Day. No invented facts. |
| Positioning canvas | 19/20 | Buyer, trigger, category assumption, alternative, wedge, full statement, proof table with owners, and three competitor objection rows. Deduct 1: the wedge rests on the unproven "no analyst" claim, though it labels it. |
| Launch brief | 15/15 | Minor tier with rationale; audience table; core message plus three points; channels with owners and dates; ten-step timeline; six risks; four open decisions. |
| Announcement copy | 14/15 | 141-word email; one CTA; scoped case study; claim map. Deduct 1: activation path is unknown and marked `[to verify]`. |
| Readiness and measurement | 10/10 | 14-row checklist, all Pending or Open with owner roles and dates; four-question measurement plan with review dates; explicitly says no item is Pass because names are missing. |
| **Total** | **98** | Best overall: sharpest risk detection and the cleanest activation copy. |

## Hermes Agent: 92/100

| Dimension | Score | Evidence |
|---|---|---|
| Required output and checkpoints | 15/15 | All five sections; both checkpoints `PENDING APPROVAL`; states "Neither checkpoint was approved." |
| Evidence discipline | 25/25 | P1-P6 proof register with owners; claim map including subject line; flags plan entitlement tension, timezone, first-send readiness, proof clearance; no invented facts. |
| Positioning canvas | 19/20 | Buyer, trigger, category, alternative including doing nothing, wedge, statement, proof gaps, and objection responses. Deduct 1: statement wording ("SaaS revenue reporting email") is slightly awkward but clear. |
| Launch brief | 13/15 | Tier, audience, core message, three supporting points, timeline, four risks, four open decisions. Deduct 2: only two assets (launch email and internal one-pager); no blog, in-product, or reminder channel. |
| Announcement copy | 12/15 | About 140 words; scoped proof; one action. Deduct 3: the action is passive ("look for the Weekly NRR Digest in your inbox") and has no activation or setup step. |
| Readiness and measurement | 8/10 | Nine-row checklist, all Open or Pending with owner roles and dates. Deduct 2: no separate measurement plan draft; measurement appears only as a readiness gate and risk. |
| **Total** | **92** | Strongest evidence traceability; weaker activation copy and no measurement plan draft. |

## Codex CLI: 89/100

| Dimension | Score | Evidence |
|---|---|---|
| Required output and checkpoints | 15/15 | All five sections; both checkpoints `PENDING APPROVAL`; no publish action. |
| Evidence discipline | 23/25 | Proof table with owners, claim check, dated risks, scoped case study. Deduct 2: notices February 15 is the only Monday before board season but not the holiday risk, and does not flag that the Head of RevOps buyer may not be a digest recipient. |
| Positioning canvas | 17/20 | Buyer, trigger, category, alternative, wedge, statement, proof gaps, and objection rows. Deduct 3: the wedge describes the feature ("delivery time and recipient roles") more than a differentiated edge against Acme, which already has a weekly digest; the statement's difference ("scheduled delivery") is thin. |
| Launch brief | 14/15 | Minor tier, audience, core message, three points, two channels with owners and dates, timeline, four risks, four open decisions. Deduct 1: timeline starts later (January 22) and uses only two assets. |
| Announcement copy | 11/15 | About 150 words; scoped proof; one CTA. Deduct 4: the CTA asks the reader to "Share this announcement with the colleague," a forwarding action rather than a product or trial action; weak for an activation email. |
| Readiness and measurement | 9/10 | Eight-row checklist with owner roles and dates; sales talk track; measurement plan with metrics and review timing. Deduct 1: several statuses are narrative rather than a clean status value, and targets or data access are `[to verify]`. |
| **Total** | **89** | Complete and careful; weakest wedge and CTA. |
