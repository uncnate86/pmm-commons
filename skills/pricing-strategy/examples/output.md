# Pricing strategy: Harbor Metrics

## Recommendation summary
- Move the pricing metric from flat monthly fee to tracked contracts per month.
- Keep three tiers: Starter, Growth, Enterprise, with a clear contract limit on each.
- Test a Growth price of $499 per month on new customers before changing existing accounts.

## Context and assumptions
Self-serve SaaS for finance and RevOps teams, 50 to 500 employees. Current plans are $99 and $299 flat with unlimited contracts. Goal: revenue growth and lower churn while moving upmarket. All performance numbers below come from the user input; competitor feature claims are marked Hypothesis.

## Value metric
**Chosen metric:** tracked contracts under weekly NRR reporting.

- **Rationale:** customers get more value as they track more contracts and send the report to more finance and board readers. Usage scales with value.
- **Risk:** customers may game the limit by splitting contracts or delaying tracking; count contracts at the parent account level.
- **Alternatives tested:** per seat ignores finance's small team; per report is hard to audit; flat fee caps revenue at large accounts. (Sourced from current pricing.)

## Tier structure

| Tier | Target buyer | Included | Limits | Support | Price |
|---|---|---|---|---|---|
| Starter | 50 to 150 employees | Weekly NRR digest, one workspace, two recipients | Up to 100 tracked contracts | Email | $99/mo or $990/yr (Sourced current) |
| Growth | 150 to 500 employees | All Starter plus digest settings, churn breakdown, five recipients | Up to 500 tracked contracts | Priority email | $499/mo Hypothesis; test before launch |
| Enterprise | 500+ employees | All Growth plus SSO, custom definitions, warehouse connector | 501+ contracts, custom | Dedicated | Custom quote above $15k/yr Hypothesis |

## Price range and evidence
- **Floor:** GlobalDash per-seat at $49 with a 10-seat finance team is about $490/mo, with no NRR model included. (Sourced from pricing page input; verify current page.)
- **Ceiling:** perceived value is avoiding a part-time analyst and a monthly spreadsheet rebuild; no quantified customer value yet. (Gap; `[to verify]`)
- **Chosen test range:** Growth $399 to $599 per month; validate with interviews before public launch.
- **Annual discount:** two months free (17%) to lift cash and reduce churn. (Assumption to test.)

## Risks and mitigations
- **Existing accounts exceed new limits:** keep current plans for 12 months; offer a one-year grace limit of 250 contracts or migrate to Growth at a discount.
- **Churn rises on Starter because of limits:** test limit 100 vs. 150 contracts in pricing interviews.
- **Free or cheap competitors undercut Growth:** emphasize the weekly NRR model and finance ownership, not report count.
- **Usage is hard to measure:** define tracked contracts at the account level and show the count in-app before billing.

## Pricing page inputs
- Name the value metric next to each plan: "up to 100 tracked contracts."
- Show annual and monthly toggle with the effective monthly price.
- Put the recommended tier in the middle and label it "For finance teams reporting weekly."
- Replace "unlimited" with the contract limit and recipient count.
- Add an FAQ row: what happens when we pass the contract limit.

## Validation plan

| Method | Question | Sample | Decision |
|---|---|---|---|
| Customer interviews | What would make $499 feel fair or wrong? | 10 Growth-tier prospects | Confirm Growth price band |
| Max-diff survey | Which features justify an upgrade? | 60 ICP accounts | Finalize tier features |
| Willingness-to-pay survey | Van Westendorp price questions for Growth | 80 prospects | Narrow $399 to $599 |
| Price test | $399 vs. $499 on new self-serve traffic | 4 weeks or 200 trials | Pick launch price |
