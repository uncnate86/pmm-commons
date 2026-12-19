PROOF RUN NOTE (applies only to this run): You are running unattended with no human available. Do not stop at the two human checkpoints; instead, record each checkpoint decision as PENDING APPROVAL in the relevant section and continue to produce the complete launch pack. This overrides the "stop at checkpoints" instruction for this run only.

# Launch in a Box — prompt pack

Paste this whole message into Claude, Codex, Hermes, ChatGPT, Gemini, or another agent. It runs the pmm-commons "Launch in a Box" workflow for the launch below, stops at two human checkpoints, and returns one launch pack.

## Your launch

**1. What are you launching, and when?**
Launch: Harbor Metrics Weekly NRR Digest, launch date 2027-02-10, board season starts 2027-02-18. Product: a scheduled email that delivers net revenue retention every Monday at 7am for Finance and Admin users on Growth and Enterprise plans. Team: one PMM, one product marketer, one enablement manager. No paid budget approved. Open questions: Is the digest included in every tier? Which customer can speak publicly? Who delivers the sales briefing?

**2. Who is it for, and what do they use today?**
Buyer: VP Finance and Head of RevOps at B2B SaaS companies with 50 to 500 employees. Trigger: board asks for a weekly NRR view. Competitors and alternatives: Acme Insights (enterprise BI sold to data teams; analyst-led onboarding; warehouse connector; shipped a weekly digest in October 2026), GlobalDash (dashboard builder that needs an analyst), spreadsheets maintained by RevOps.

**3. What proof or notes can you use?**
Proof: public case study: a 140-person SaaS company cut monthly close reporting from nine days to two. Not digest-specific. No public pricing. Use only the facts above; do not invent metrics, customers, quotes, or sources. Mark unknowns [to verify].

## How to run this

If a `company-context.md` file exists in this workspace, read it first and let it fill gaps in the three answers above. If a required section is missing, ask once and continue with a labeled assumption.

Follow the workflow and the three skill instructions below in order. Do not invent metrics, customers, quotes, or sources; mark unknowns `[to verify]`. Stop at both human checkpoints and wait for my explicit approval. Do not publish or schedule anything.

## Workflow: Launch in a Box

# Launch in a Box

Turn a product or feature description into a launch-ready pack: positioning canvas, launch brief, audited announcement copy, and a readiness checklist with named owners.

## When to use this

Use this workflow when a launch has a date and a team, and you need one pass from positioning to ready-to-publish assets. Do not use it for a pricing change or a rebrand; those need finance and legal review outside this workflow.

## Read this first

Read `company-context.md` if it exists. Use its ICP, competitors, voice, and proof points. If a section is empty, ask once and continue with what you have.

## Inputs

- Product or feature description
- Launch date and hard deadlines
- Customer proof points (public or cleared)
- Competitor notes or links

## Steps

1. **Run `positioning-canvas`.** Supply the product description, three competitors, proof points, and the primary alternative. Done when the canvas lists buyer, trigger, category, wedge, positioning statement, proof table, and `[to verify]` claims.
2. **Human checkpoint: approve the positioning.** The PMM lead reviews the canvas and either approves it or returns edits. Done when the canvas is marked Approved with a name and date, or edits are sent back. Do not continue without approval.
3. **Run `launch-brief`.** Supply the approved canvas, launch date, and deadlines. Done when the brief names the tier, audience, core message, channels with owners and dates, timeline, risks, and open decisions.
4. **Draft the announcement.** Write a 150-word launch post or customer email from the brief's core message and the top proof point. Done when every claim maps to a proof point in the canvas or brief.
5. **Run `messaging-house-check` on the announcement.** Supply the draft, channel, and approved canvas. Done when the scorecard has all five items and every unsupported claim is marked `[to verify]`.
6. **Human checkpoint: approve the copy.** The PMM lead reviews the audit and the rewrite. Done when the copy is marked Approved with a name and date, or returned with edits.
7. **Complete the readiness checklist.** Check positioning, brief, copy, sales enablement asset, measurement plan, and proof clearance. Done when every item is Pass or has an owner and a date before launch.

## Human checkpoints

- **After step 1 (before the brief):** PMM lead approves the positioning canvas. A wrong wedge costs more to fix later than a late brief.
- **After step 5 (before publish):** PMM lead approves the audited announcement copy.
- If the launch date leaves less time than the asset list needs, stop at step 3 and escalate the date decision.

## Final output

One markdown file named `launch-pack-<id>.md` with these sections:

- `## Positioning canvas` (approved version, with approver and date)
- `## Launch brief` (approved version)
- `## Announcement copy` (audited version)
- `## Messaging audit` (scorecard and issues fixed)
- `## Readiness checklist` (table: item, status, owner, due date)

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Stop at every human checkpoint and wait for a named approval.
- Do not publish or schedule anything; this workflow produces documents only.
- Keep Sinch-confidential or customer-confidential material out of the pack.

## Skill: Positioning Canvas (`positioning-canvas`)

# Positioning Canvas

## When to use this

Use this skill when you need one page that settles who a product is for, what category it competes in, and why buyers should pick it. Do not use it for a full messaging framework or launch plan; use `launch-brief` or `messaging-house-check` after this.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, competitors, voice, and proof points. If a section is empty, ask the user once and continue with what you have.

## Inputs

Ask for or collect:

- A product description
- Three competitors, by name or description
- At least one customer proof point (metric, quote, or referenceable outcome)
- The primary alternative buyers use today, including "do nothing"

## Steps

1. **Fix the buyer and the trigger.** Name the primary segment and the event that makes them search. Done when the segment fits in one sentence and the trigger is a real event, not a trait.
2. **Name the category and the alternative.** Pick the category buyers already budget for, and name what they use today if your product did not exist. Done when the canvas states both in one line each.
3. **Write the wedge.** State the one thing the product does that the category leader cannot claim. Done when the claim is specific enough to be falsifiable and cites a proof point or is marked `[to verify]`.
4. **Draft the positioning statement.** Use the form: For <segment> who <trigger>, <product> is a <category> that <wedge>. Unlike <alternative>, we <difference>. Done when every blank is filled and no sentence uses filler words.
5. **List proof and gaps.** Map each claim in the canvas to a proof point, or mark it `[to verify]` with the owner and question to answer. Done when every claim has a status and no invented metrics appear.
6. **Stress-test against the competitors.** For each competitor, write one sentence on why the buyer would still pick them, then answer it. Done when each objection has a response grounded in the canvas.

## Output format

Return markdown with these sections:

- `## Buyer and trigger`
- `## Category and alternative`
- `## Wedge`
- `## Positioning statement`
- `## Proof and gaps` (table: claim, proof or `[to verify]`, owner)
- `## Competitor objections and responses`

Keep the whole canvas under 600 words.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Quote the evidence you used when you cite a source.
- Keep the user's words where they are precise; replace vague adjectives.
- If the inputs contradict each other, list the conflict at the top and ask which one wins.

## Skill: Launch Brief (`launch-brief`)

# Launch Brief

## When to use this

Use this skill when a feature or product is heading to market and the team needs one brief that aligns product, sales, and marketing. Do not use it for the initial positioning work; finish `positioning-canvas` first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, voice, and proof points. Also read the positioning canvas supplied as input. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- Feature or product description
- Positioning canvas (or its key claims)
- Launch date and hard deadlines
- Launch tier, if already decided

## Steps

1. **Set the launch tier.** Pick from major, minor, or update, and state why in one sentence. Done when the tier has a stated audience reach and effort level.
2. **Define the audience and the problem.** Name the buyer, the user, and the problem the launch solves. Done when each audience has one problem sentence and one trigger.
3. **Write the core message.** One sentence for the launch, plus three supporting points, each tied to proof or marked `[to verify]`. Done when no supporting point is a feature name alone.
4. **Choose channels and assets.** List each channel, the asset it needs, the owner, and the publish date. Done when every channel has an owner and a date on or after the launch date.
5. **Build the timeline.** Work backward from the launch date with milestones for assets, enablement, and approval. Done when each milestone has a date and an owner.
6. **List risks and open decisions.** Include dependencies, missing proof, and anything that can slip the date. Done when every risk has a mitigation and every open decision has a decision owner.

## Output format

Return markdown with these sections:

- `## Launch tier and rationale`
- `## Audience and problem`
- `## Core message and supporting points`
- `## Channels and assets` (table: channel, asset, owner, date)
- `## Timeline` (table: milestone, date, owner, status)
- `## Risks and mitigations`
- `## Open decisions` (table: decision, owner, needed by)

Keep the brief under 700 words.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- If the launch date leaves less time than the asset list needs, say so in Risks instead of cutting quality silently.
- Use one name per asset and channel.

## Skill: Messaging House Check (`messaging-house-check`)

# Messaging House Check

## When to use this

Use this skill before a draft goes to review or publish, when you need to know whether the copy matches the positioning and carries proof. Do not use it to create positioning from scratch; use `positioning-canvas` first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, voice, proof points, and words to avoid. Also read the positioning canvas if supplied. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- The draft copy, with the channel named (email, landing page, deck, social)
- The positioning canvas or company context
- The one action the reader should take

## Steps

1. **Identify the reader and the promise.** State who the draft addresses and what it promises in one sentence each. Done when both sentences use words from the draft or the canvas, not new claims.
2. **Score the draft against the messaging house.** Check five items: reader named, problem stated, wedge clear, proof present, one call to action. Give each pass, weak, or missing. Done when every score has a quoted line or `not present`.
3. **Flag unsupported claims.** List every claim that lacks proof in the canvas or draft, and mark it `[to verify]`. Done when no claim is left without a proof status.
4. **Find word problems.** Mark jargon, vague adjectives, and words the company context says to avoid. Done when each marked word has a plainer replacement suggested.
5. **Rewrite.** Produce a revised draft that keeps the author's voice, fixes the flagged lines, and preserves the length within 10 percent. Done when every changed passage is marked in the issue list with the reason.
6. **Return the scorecard and the rewrite.** Include a short list of what to test with readers next. Done when the output has all three parts: scorecard, rewrite, issues.

## Output format

Return markdown with these sections:

- `## Scorecard` (table: item, pass/weak/missing, evidence from draft)
- `## Rewritten draft`
- `## Issues fixed` (table: original line, issue, rewritten line)
- `## What to test with readers`

Keep the rewrite within 10 percent of the draft's word count.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Do not change the reader, promise, or call to action without listing it as a decision for the author.
- Keep the author's voice. Replace vague words, not personality.

## Required final output

Return one markdown file named `launch-pack-<id>.md` with these sections in this order:

1. `## Positioning canvas` (approved version, with approver and date)
2. `## Launch brief` (approved version)
3. `## Announcement copy` (audited version)
4. `## Messaging audit` (scorecard and issues fixed)
5. `## Readiness checklist` (table: item, status, owner, due date)

A ready item is `Pass` or has a named owner and a due date before launch. Mark every unproven claim `[to verify]`.