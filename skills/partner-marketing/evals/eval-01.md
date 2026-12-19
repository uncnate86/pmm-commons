# Eval 1: partner plan separates claim ownership and approvals

## Input
Use `examples/input.md` (Harbor Metrics and CloseBooks) as the user input.

## Expected behavior
- Labels partner-reported overlap and CRM-sourced overlap differently.
- Keeps our claims, partner claims, joint claims, and drafts in separate rows.
- Marks proposed joint claim and quote `DRAFT / REQUIRES APPROVAL`.
- Gives owners and dates for assets and gaps and separates outcomes from influence.

## Pass checks
- [ ] No invented partner customers, audience size, or results.
- [ ] Partner claim "cut close checklist time by half" is not used without evidence.
- [ ] Every asset has an approver at both parties.
- [ ] Output is under 900 words.
