---
name: customer-stories
description: Use when turning a customer win or interview notes into a sourced case study and customer review pack.
---

# Customer Stories

## When to use this

Use this skill when you have a customer name and raw material, and need a case study that can survive customer and legal review. Do not use it for a release note or a short proof point; use a message skill or a proof-point skill for that.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its approved proof points, voice, and words to avoid. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- Customer name, notes, call transcript, and survey comments
- Approved stats and quotes, each with a source
- Permitted uses, cannot-say list, and who approves at the customer

## Steps

1. **Route the request.** Name the stage (kickoff, interview, draft, review pack, audit) and depth (short, standard, deep). Done when the stage and depth are stated in one line.
2. **Build the source packet.** Extract stats, quotes, speakers, alternatives, approvals, and permitted uses; mark missing fields as `[PLACEHOLDER]`. Done when every fact in the packet names its source or a placeholder.
3. **Write interview questions.** If material is thin, list the gaps and five blocking questions that must be answered before publication. Done when each question maps to a missing field in the packet.
4. **Draft in the seven blocks.** Use Before, Decision, Rollout, Results, People, Limit, and Next (Next only for deep). Done when each block has one claim, one number, and one voice, and every number or quote is sourced or marked `[NEEDS APPROVAL]`.
5. **Run the quality gate.** Score eight checks: stats sourced, quotes approved, permissions, cannot-say respected, placeholders resolved, customer approval, logo use, competitor rule. Done when the gate score is shown and every failing row has an owner.
6. **Build the customer review pack.** Include the near-final story, cover note, number and quote checklist, visual requests, and who sends it. Done when the customer contact and sender are named.

## Output format

Return markdown with these sections:

- `## Stage and depth`
- `## Source packet` (table: claim or quote, source, status)
- `## Customer story`
  - `# [Headline]`
  - `## Before` / `## Decision` / `## Rollout` / `## Results` / `## People` / `## Limit` / `## Next`
- `## Customer review pack`
- `## Quality gate` (8 rows with pass, fail, or placeholder)

Keep the story under 600 words.

## Rules

- Do not invent stats, quotes, customers, speakers, or approvals. Mark unknowns as `[PLACEHOLDER]` or `[NEEDS APPROVAL]`.
- Do not infer a person's role from a job title or assume who approves the story.
- Nothing on the cannot-say list appears in the story.
- Name the sample or source for every number; never round an unverified figure.
