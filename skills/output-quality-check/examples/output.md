## Output quality verification: Harbor Metrics message house
- Originating skill: `message-house` (version 1.0.0)
- Overall status: NEEDS_CORRECTION
- Standard inspected: `skills/message-house/SKILL.md`, retrieved 2026-12-19

## Requirements

| Requirement | Source in skill | Result | Evidence in artifact | Finding / correction |
|---|---|---|---|---|
| Includes Roof, Value pillars, and Still needed sections | Steps 6 and Output format | PASS | Section headings present | None |
| Roof fields in documented order | Step 3 | PASS | Roof table runs product name through buyer persona in order | None |
| Short description 25 words or fewer | Step 3 | PASS | Short description is 19 words | None |
| Long description 150 words or fewer | Step 3 | PASS | Long description is marked `[MISSING]` with a request for 60 to 150 words | None |
| Value pillars capped at three | Step 4 | PASS | Three pillar columns | None |
| Proof points cite source or marked `[MISSING]` | Step 5 | FAIL | Pillar 2 proof names a public case study but cites no title, link, or source label; Pillar 1 and 3 are marked `[MISSING]` | Add the case study source and a Sourced label, or mark `[MISSING]`; route to message-house |
| Output under 900 words | Step 6 | PASS | Artifact is about 520 words | None |
| No invented facts, quotes, proof, or customer examples | Rules | UNVERIFIABLE | The artifact cites a public case study and a call-note phrase; neither source was supplied for this check | Supply the approved case study and call notes, or mark the row as Gap |

## Required corrections
- **MV-message-house-001** // Requirement: proof points cite source or `[MISSING]` // Location: Value pillars, Pillar 2, Product proof points // Why it fails: names a case study without a source title, link, or Sourced label; a reader cannot trace the claim // Required correction: add the approved case study title or link and label the row Sourced, or change it to `[MISSING: case study source]` // Route: `message-house`

## Unverifiable items
- Case study figure "nine days to two": approved case study not supplied; supply link or document.
- Phrase "I will not send a number I cannot trace": call notes not supplied; supply note date and source or change label to `[to verify]`.
