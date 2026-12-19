**Verdict: Not ready.** 5 Block items and 2 Fix items across 3 assets; the customer email uses a banned claim and an unsupported result, and two readiness gates are open.

Artifact: go/no-go scorecard
Canon: company-context.md + launch brief approved 2026-12-19 + claims register version 1.0

## Inputs and assumptions
| Item | What was used, missing, or assumed | Label |
|---|---|---|
| Canon | Company context, launch brief v1.0, claims register v1.0 | Sourced |
| Asset 1 | Customer email, supplied | Sourced |
| Asset 2 | Landing page hero, supplied | Sourced |
| Asset 3 | Sales one-pager, supplied | Sourced |
| Approvals | Email not approved; landing page approval not stated | Gap |
| Readiness | Sales briefing, support macros, measurement plan open | Sourced |

## Rollup
| Total assets | Block | Fix | Suggest | Assets Ready | Ready after Fix items | Blocked |
|---|---|---|---|---|---|---|
| 3 | 5 | 2 | 0 | 1 | 1 | 1 |

## Top blocking issues
| # | Issue | Rule | Assets affected |
|---|---|---|---|
| 1 | Banned claim "real-time NRR" | claims register B1 | Customer email |
| 2 | Unsupported expansion of the case study ("board pack in minutes") | claims register A2 | Customer email |
| 3 | Banned claim "AI-powered" not present; "every plan" contradicts A1 plan scope | claims register A1 | Sales one-pager |

## Asset scorecard
| # | Asset | Type | Block | Fix | Suggest | Verdict |
|---|---|---|---|---|---|---|
| 1 | Customer email | Email | 2 | 1 | 0 | Blocked |
| 2 | Landing page hero | Landing page | 0 | 0 | 0 | Ready |
| 3 | Sales one-pager | Sales enablement | 3 | 1 | 0 | Blocked |

## Flags by asset

### Customer email
| # | Severity | Asset text | Rule broken | On-canon fix |
|---|---|---|---|---|
| 1 | Block | "Get real-time NRR in your inbox every Monday." | claims register B1 | "Get weekly NRR in your inbox every Monday at 7am." |
| 2 | Block | "One customer cut reporting from nine days to two, and now they run their board pack in minutes." | claims register A2 (monthly close only) | "One 140-person SaaS company cut monthly close reporting from nine days to two." |
| 3 | Fix | No plan or audience scope in email | claims register A1 | Add "for Finance and Admin users on Growth and Enterprise plans." |

### Landing page hero
No issues. Ready.

### Sales one-pager
| # | Severity | Asset text | Rule broken | On-canon fix |
|---|---|---|---|---|
| 4 | Block | "Works for every plan." | claims register A1 | "Available on Growth and Enterprise plans." |
| 5 | Block | "No limits on the number of recipients." | claims register A1 (plan scope) | "Choose recipients from Finance and Admin users." |
| 6 | Block | Sales one-pager lists no availability date | launch brief v1.0 timeline | Add rollout date 2027-02-10. |
| 7 | Fix | No owner listed for sales briefing | launch brief v1.0 open decisions | Name the enablement owner. |

## Launch-wide readiness
| Item | Requirement | Evidence | Owner | Status |
|---|---|---|---|---|
| Approvals | Every customer-facing asset approved | Landing page not approved; email blocked | PMM | Not ready |
| Enablement | Sales briefing delivered before launch | Scheduled 2027-02-03 | Enablement | Not ready |
| Product availability | Feature live on 2027-02-10 | Product confirmed | Product | Ready |
| Support handoff | Macros and FAQ updated | Not started | Support | Not ready |
| Measurement | Open rate and settings page visits tracked | Plan still open | PMM | Not ready |

## Not reviewed
None.
