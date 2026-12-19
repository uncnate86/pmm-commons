# Experiment brief: move trial setup prompt to day 2

## Decision
Approve. Score 83/100. The audience supports an 8-point lift in about nine weeks per arm; the mechanism has supporting (not causal) evidence and the guardrails are measurable.

## Rigor score

| Dimension | Weight | Score (1 to 5) | Reason |
|---|---|---|---|
| Clarity | 25% | 4 | Metric, baseline, target, and mechanism are specific |
| Measurability | 25% | 4 | Baseline and traffic supplied; conversion tracking exists |
| Impact | 20% | 5 | An 8-point lift on 1,200 quarterly trials is material |
| Feasibility | 20% | 4 | One prompt change; isolation risk from the existing day-7 email |
| Learning value | 10% | 3 | Prior descriptive data already points the same way, but causal proof is new |
| **Total** | 100% | **83** | Approve |

## Feasibility calculation
- Baseline p = 0.24; target 0.32; absolute difference d = 0.08.
- Approximate sample per variant (normal approximation, 80% power, alpha 0.05): n = 16 × p(1-p) / d² = 16 × 0.1824 / 0.0064 ≈ 456 trials per arm.
- Traffic: 100 trials per week, split 50/50, gives 50 per arm per week. 456 / 50 ≈ 9.1 weeks per arm.
- Assumptions: baseline stays stable; no launch overlaps; one prompt change; estimate is approximate and should be confirmed with a sample-size calculator. If lift is only 4 points, required n ≈ 1,824 per arm (about 36 weeks), so the test only detects a large effect within the quarter.

## Hypothesis pressure test
- **What evidence supports the mechanism?** 120 past trials: 35% conversion when billing connects by day 3 vs. 12% after day 7. Descriptive, not causal; early connect may signal higher intent. `[to verify]` segment mix.
- **What would prove it wrong?** Conversion flat or lower, or day-2 setup completion rises while conversion does not.
- **What nearby metrics could move wrong?** Support tickets may rise from a busy prompt; digest send failures may rise before data cleanup.
- **What result would stop the rollout?** No lift by week 9 or a guardrail drop beyond threshold.

## Experiment brief
- **Objective:** raise 30-day trial-to-paid conversion from 24% to 32% by moving the billing-export setup prompt from day 7 to day 2.
- **Hypothesis:** if new trial accounts see the setup prompt on day 2, then setup completion and conversion rise, because the first digest arrives inside the trial and the buyer sees the value before expiry.
- **Metrics:** primary: 30-day trial-to-paid conversion. Secondary: billing-to-digest send rate, days to first digest. Guardrails: onboarding support tickets per 100 trials, digest send failure rate, trial cancellation rate.
- **Audience:** new Growth and Enterprise trials, excluding accounts with a pre-scheduled implementation call. `[to verify]` share excluded.
- **Sample and duration:** 456 per arm; 100 trials per week; 50 per arm per week; about 9 weeks, plus one week for conversion lag. Start after the next release freeze.
- **Success and stop criteria:** ship if primary rises at least 8 points with guardrails flat and the result meets significance; stop if guardrails worsen by more than 20% or the primary drops at interim read.
- **Risks and controls:** day-7 email overlaps with the variant: suppress it for the variant group. Segment mix differs: check pre-period baseline. Launch overlap: lock weeks 1 to 9. Owner: PMM; engineering owner: Onboarding team.
- **Next steps:** confirm sample with a calculator; instrument day-2 prompt exposure; prepare support macro; agree interim read at week 5.

## Gaps and fixes
None required for approval. Verify the excluded-account share and lock the test window.
