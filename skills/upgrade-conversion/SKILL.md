---
name: upgrade-conversion
description: Use when designing or improving an in-app paywall, upgrade screen, limit prompt, or feature gate after a user has seen value.
---

# Upgrade Conversion

## When to use this

Use this skill for the in-product moment when a user asks to upgrade: feature lock, usage limit, trial expiry, or plan upgrade prompt. Do not use it to set price, packaging, or entitlements; those belong to `pricing-strategy`. Do not use it for the public pricing page.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its positioning, ICP, proof, and voice. Also read the approved pricing and packaging. Do not invent discounts, new tiers, or limits.

## Inputs

Ask for or collect:

- Upgrade context: free to paid, trial to paid, tier upgrade, or usage limit
- Approved plans, limits, and entitlements
- The user journey moment, the action they tried, and value already received
- Current conversion rate, drop-off, and user feedback when available

## Steps

1. **Assess the context and journey.** Name the plan path, what is free, what is gated, the trigger, and what the user accomplished. Done when the moment is described in one sentence and any missing baseline is marked `[to verify]`.
2. **Pick the trigger moment.** Place the prompt after the value moment or at the limit, not before; for trial expiry use warnings at 7, 3, and 1 days. Done when the trigger, timing, and frequency are stated.
3. **Build the screen from value first.** Cover headline tied to the benefit, preview of what the paid feature does, current vs. paid comparison, approved price, proof if approved, one specific CTA, and a clear escape hatch. Done when every claim ties to an approved plan fact or proof point and the user can continue without upgrading.
4. **Write the copy variants.** Draft two headline and CTA variants that name the user's action and outcome, not generic "Go Pro." Done when each variant fits the plan path and avoids pressure language.
5. **Define measurement and a test.** Set the primary metric (upgrade completion), guardrail metrics (trial cancellation, support tickets, refunds), and a test plan with variant, traffic split, and duration; note sample limits. Done when the metric, decision rule, and owner are set.
6. **Check the risks.** Flag dark-pattern risks (hidden escape, confusing price, interrupted workflow), billing access, and plan-fit risks. Done when each risk has a mitigation and design or engineering owner.

## Output format

Return markdown with these sections:

- `## Upgrade moment` (context, trigger, user action, value received)
- `## Screen brief` (headline, value preview, comparison, price source, CTA, escape hatch)
- `## Copy variants`
- `## Measurement and test plan`
- `## Risks and owners`

Keep the output under 900 words.

## Rules

- Do not invent prices, discounts, limits, or entitlements. Use only approved pricing; mark gaps `[to verify]`.
- Do not pressure or trap the user; every upgrade screen has a clear way to continue without paying.
- Do not repackage plans or add features to make the upsell work; route packaging changes to `pricing-strategy`.
- Do not claim a conversion lift without test evidence.
