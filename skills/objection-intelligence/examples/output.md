# Objection intelligence: Harbor Metrics, Q4 2026

## Inputs and assumptions
Sample is eight records from Q4 2026. One record is a seller summary and is labeled seller evidence, not buyer evidence. Persona and stage are missing on two survey and win/loss rows and marked Gap.

## Scope and sample

| Source type | Records | Share | Label |
|---|---|---|---|
| Buyer call | 4 | 4 of 8 | Buyer evidence |
| Win/loss note | 1 | 1 of 8 | Buyer evidence, second-hand |
| Survey comment | 1 | 1 of 8 | Buyer evidence, unverified |
| Seller summary | 1 | 1 of 8 | Seller evidence only |
| Security review (buyer call) | 1 | 1 of 8 | Buyer evidence |

Small sample: raw counts only, no percentages in conclusions.

## Objection library

| ID | Objection in buyer words | Source and date | Persona / segment / stage | Category | Frequency | Severity | Confidence | Current response / proof | Gap and owner |
|---|---|---|---|---|---|---|---|---|---|
| O1 | "We already have a warehouse and a data team. Why would finance buy another reporting tool?" | Buyer call 2026-10-08 | VP Finance / mid-market / evaluation | Status quo | 1 of 8 | High: blocks evaluation | High | Case study on monthly close | Need warehouse coexistence one-pager; PMM |
| O2 | "I cannot get my CFO to sign off on another subscription this quarter." | Buyer call 2026-10-21 | Head of RevOps / 120 emp / decision | Price and timing | 1 of 8 | Medium: timeline risk | Medium | None approved | Need budget-cycle talk track; Enablement |
| O3 | "IT will not approve any tool that connects to billing without SSO." | Buyer call 2026-11-14 | Director of Finance / 300 emp / technical review | Security | 1 of 8 | High: blocks pilot | High | None approved | SSO docs status `[to verify]`; Product |
| O4 | "Acme's brand made the board comfortable." | Win/loss note 2026-11-29 | VP Finance / segment Gap / decision | Competitor and trust | 1 of 8 | High: lost deal | Medium | Battlecard in progress | Need brand objection response; PMM |
| O5 | "We tried this with a spreadsheet. It broke every month when exports changed." | Buyer call 2026-12-03 | VP Finance / 90 emp / decision | Status quo | 1 of 8 | Low: supports us | Medium | Case study on close reporting | Turn into discovery proof; PMM |
| O6 | "Our procurement team needs a security questionnaire and SOC 2 before we can pilot." | Buyer call 2026-12-09 | Head of RevOps / 180 emp / security review | Procurement and compliance | 1 of 8 | High: blocks pilot | High | No security pack supplied | Need security pack; PMM and Security |
| O7 | "I do not trust numbers I cannot trace back to billing." | Survey 2026-12-11 | Finance manager / segment Gap / stage Gap | Trust and proof | 1 of 8 | Medium | Low: single comment | No traceability demo | Add trace demo; PMM |

## Prioritization
1. **O1 and O3 tie on severity:** both block evaluation or pilot and both have high confidence. O1 appeared first in the period, so it ranks first for message work.
2. **O6 same severity, lower frequency:** procurement and security appears once, but the deal stops without it; rank with O3.
3. **O4 lost a deal:** brand trust outranked price in the buyer's account. Rank next for battlecard work.
4. **O2 is a timing risk, not a product rejection.**
5. **O5 is an objection that favors us; keep it as a discovery prompt.**

The seller-only AI question is excluded from buyer counts until buyer evidence repeats it.

## Conflicts and gaps
- O1 and O3 are both about the data and IT teams; confirm whether buyers see them as one concern or two.
- No buyer evidence yet for an "AI" objection; seller summary alone does not count.
- Security pack and SSO documentation status are unknown; owner Product.

## Handoffs
- Final responses and talk tracks for O1, O2, O3, O6 go to sales enablement.
- Brand objection O4 goes to the battlecard owner and competitive intel.
- Repeat O1 and O3 in the next positioning review if frequency grows.
