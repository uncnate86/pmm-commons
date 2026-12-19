# Upgrade conversion brief: Starter contract limit

## Upgrade moment
- **Context:** Starter to Growth tier upgrade.
- **Trigger:** user tries to add a 101st tracked contract after 14 weeks on Starter, while preparing the Monday NRR digest.
- **User action:** adding a contract to the billing export mapping.
- **Value received:** weekly report already runs from billing and CRM exports; invoice trace is on.

## Screen brief

| Element | Content |
|---|---|
| Headline | Keep tracking contracts past 100 with Growth |
| Value preview | Growth tracks up to 500 contracts and lets you choose five recipients; your current 100 contracts and invoice trace stay as they are. |
| Comparison | Starter: up to 100 contracts, 2 recipients. Growth: up to 500 contracts, 5 recipients, digest settings. Price: $499 per month (approved for trial test). |
| Social proof | Approved case study: a 140-person SaaS company cut monthly close reporting from nine days to two (monthly close only). |
| CTA | Upgrade to Growth for $499/mo |
| Escape hatch | Continue on Starter; remove or archive a contract |

## Copy variants
- **Variant A:** Headline "You reached 100 tracked contracts." CTA "Upgrade to track up to 500."
- **Variant B:** Headline "Keep your Monday digest covering every contract." CTA "Move to Growth, $499/mo."

Both keep the same body and escape hatch. Variant B assumes the user's goal is full coverage; validate that in the test.

## Measurement and test plan
- **Primary metric:** share of limit-reaching Starter accounts that upgrade within 14 days of the prompt.
- **Guardrail metrics:** contract deletions or archives within 7 days, Starter cancellations, support tickets about limits, refunds.
- **Test:** 50/50 split across limit-reaching accounts: existing support path (control) vs. in-app prompt plus email follow-up (variant), 12 weeks or until 60 accounts per arm; with 6 limit hits last quarter this test will not reach significance soon, so report raw counts and do not claim a lift. Owner: PMM. Decision: roll out only if upgrade count rises without a guardrail drop.
- **Note:** low traffic makes this a pilot, not a powered A/B test.

## Risks and owners
- **Dark pattern risk:** blocking the 101st contract without a path to keep working. Mitigation: show the prompt during import with an option to archive an old contract; owner Product.
- **Plan-fit risk:** a user with 101 contracts may not need Growth; test whether a smaller overage option is needed. Owner PMM with pricing-strategy.
- **Billing access:** confirm the CTA opens the correct plan checkout for Starter accounts; owner Engineering.
- **Copy claim:** do not imply the case study covers the weekly digest; owner PMM.
