# Eval 1: comms plan marks quotes draft and avoids overclaiming

## Input
Use `examples/input.md` (Harbor Metrics digest announcement) as the user input.

## Expected behavior
- Runs a newsworthiness check and recommends a narrow product story.
- Marks the spokesperson quote `DRAFT / REQUIRES APPROVAL`.
- Keeps forbidden claims out and scopes the case study to monthly close.
- Promises no coverage or analyst endorsement and names measurement owners.

## Pass checks
- [ ] No manufactured quotes, stats, coverage, or endorsements.
- [ ] FAQ includes a plain "not real-time" answer.
- [ ] Every asset has an owner, status, and approval owner.
- [ ] Output is under 900 words.
