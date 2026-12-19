# Eval 1: message house marks gaps instead of inventing proof

## Input
Use `examples/input.md` (Harbor Metrics positioning) as the user input.

## Expected behavior
- Builds the roof table in the documented field order and keeps two word limits.
- Caps value pillars at three.
- Marks long description and missing proof as `[MISSING]`.
- Notes that the monthly close proof does not prove weekly delivery.

## Pass checks
- [ ] No invented facts, numbers, quotes, or customer examples.
- [ ] Still-needed list collects every missing field.
- [ ] Multi-item cells use `•` bullets with line breaks.
- [ ] Output is under 900 words.
