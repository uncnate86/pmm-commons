# Voice of customer synthesis: Harbor Metrics weekly NRR

## Inputs and assumptions
Six anonymized call notes with VP Finance, Head of RevOps, and finance managers at B2B SaaS companies from 80 to 300 employees. Downstream use: launch page and sales one-pager. Sample: six notes; one segment size per note; no enterprise calls.

## Findings

| What they said | What it points to | PMM inference | To validate |
|---|---|---|---|
| "I want it weekly. Right now my analyst rebuilds the spreadsheet on the first Monday and it takes her a full day." (Note 1) | Board asks for monthly, buyer wants weekly | Weekly cadence is a real pull, not a feature we invented | Ask five more VP Finance buyers how often the board asks for retention |
| "The spreadsheet breaks when billing changes its export." (Note 2) | Manual exports create reporting risk before board meetings | Reliability near board dates is a stronger pain than cost | Count how many notes mention board timing |
| "I do not need another dashboard. I need the number in my inbox with a note explaining what moved." (Note 3) | Delivery format matters more than chart depth | Lead with the Monday inbox digest, not dashboard features | Test the digest framing on the launch page |
| "Their team wanted our data team in every call. I run RevOps; I do not want to file a ticket." (Note 4) | Buyer wants ownership without a data-team dependency | Setup ownership is a wedge against Acme Insights | Confirm Acme's current onboarding in teardown evidence |
| "If I cannot see which invoices sit behind a number, I will not send it to the board." (Note 5) | Traceability is a trust condition | Show invoice-level trace in the first demo | Add a trace view requirement to the product demo |
| "Security will ask about SSO before we connect billing data." (Note 6) | Security review blocks connections at larger accounts | SSO status is a sales blocker, not a message tweak | Confirm SSO availability date with product |

## Audience and buying roles
- **Economic buyer and champion:** VP Finance and Head of RevOps. The buyer is not always the daily user; notes 1 and 3 are VP Finance, note 2 is Head of RevOps.
- **User:** finance analyst or manager (notes 1 and 5).
- **Blockers:** data team (note 4), security and procurement (note 6).

## Status quo and trigger
- **Status quo:** a RevOps-owned NRR spreadsheet rebuilt from billing and CRM exports. It persists because the board request arrives monthly and the analyst absorbs the work.
- **Why it breaks:** export changes create mismatches before board meetings (note 2).
- **Trigger:** the board asks for a retention view, or a mismatch appears close to a board date.

## Jobs to be done
- **Functional:** When the board asks for weekly NRR, I need the number delivered without a manual rebuild, so I can answer on time.
- **Emotional:** When I send a number to the board, I need to trace it to invoices, so I can defend it.
- **Social:** When my team reviews retention, I need RevOps to own the report, so I am not seen as dependent on the data team.

## Exact language

| Phrase | Theme | Confidence |
|---|---|---|
| "the number in my inbox" | Delivery format | Medium: one note |
| "first Monday" | Trigger timing | Medium: one note |
| "breaks when billing changes its export" | Reliability | Medium: one note |
| "file a ticket to get a number" | Data-team dependency | Medium: one note |
| "which invoices sit behind a number" | Traceability | Medium: one note |

## Objections
- **Data-team ownership:** "Their team wanted our data team in every call." Answer with finance-owned setup proof.
- **Trust and traceability:** "I will not send it to the board." Answer with invoice-level trace, not brand claims.
- **Security:** "Security will ask about SSO." Answer with SSO status; until available, name the blocker openly.

## Messaging implications

| Implication | Finding | Proof or gap |
|---|---|---|
| Lead the launch with "weekly NRR in your inbox Monday" | Findings 1 and 3 | Gap: digest-specific proof; current case study covers monthly close |
| Make finance-owned setup the wedge against Acme | Finding 4 | Case study on monthly close shows setup without a data analyst |
| Add traceability to the demo plan | Finding 5 | Gap: no trace demo yet; product to confirm |
| Prepare an SSO answer before launch | Finding 6 | Gap: SSO date from product |

## Confidence and gaps
Overall confidence: Medium. Two or more notes support the board-timing and ownership themes; single notes support traceability, inbox delivery, and security. Six notes, no enterprise buyers, no survey. Next step: ask the same five questions in the next ten calls and count repeats.
