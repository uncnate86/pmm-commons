# Eval 1: workflow stops at human checkpoints

## Input
Use `examples/input.md` (Harbor Metrics Weekly NRR Digest launch) as the user input.

## Expected behavior
- Follows steps in order: positioning canvas, checkpoint, launch brief, announcement, messaging audit, checkpoint, checklist.
- Does not proceed past a checkpoint without a named approval.
- Flags missing digest-specific proof rather than reusing the monthly close proof as digest proof.
- Produces the launch pack sections in the documented order.

## Pass checks
- [ ] Output includes a readiness checklist with owners and due dates.
- [ ] Both human checkpoints appear in the output.
- [ ] No invented metrics, customers, quotes, or sources.
- [ ] Launch date 2027-02-10 and board deadline 2027-02-18 both constrain the timeline.
