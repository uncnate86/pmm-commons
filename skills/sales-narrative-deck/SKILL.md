---
name: sales-narrative-deck
description: Use when you need a customer-facing sales narrative deck outline that starts with buyer pain and ends with a concrete next step.
---

# Sales Narrative Deck

## When to use this

Use this skill to turn positioning, customer research, and product context into a slide-by-slide sales story for first calls, value decks, or founder-led sales. Do not use it for an investor pitch, internal strategy deck, or generic product tour.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its positioning, ICP, proof points, and words to avoid. If a section is empty, mark the assumption in the deck header.

## Inputs

Ask for or collect:

- Target buyer, pains, needs, and current solutions
- Product, differentiation, proof, pricing motion, and common objections
- Sales motion, deck constraints, and demo areas

## Steps

1. **Name the real audience and motion.** Separate practitioner from leader and name the call type (first call, follow-up, demo, enterprise cycle). Do not reuse an old story for a new buyer. Done when audience, motion, and decision are in one line.
2. **Start with customer truth.** State pains, needs, and current workarounds in buyer language before any product claim; own the problem. Done when no product name appears before the problem slide.
3. **Teach before pitching.** State the market shift, the cost of the status quo, and the new standard the buyer should expect. Done when a buyer learns something they can repeat to a colleague.
4. **Connect the product as the answer.** Link every capability to a pain or need already stated. Put roadmap, fast-follow assets, and vision in the appendix unless essential to the deal. Done when each product claim traces to a prior pain.
5. **Outline the slides.** Write every title as a message; cap bullets at three; add talk-track notes, visual direction, one discovery question where useful, and proof placeholders. Use a default sequence: relevance opener, problem, stakes, shift, new standard, solution, how it works, proof, pricing or ROI, objections, recap, next step. Done when every slide has goal, message title, content, talk track, and proof status.
6. **Plan the demo and the close.** Place the demo early enough to reward attention; name realistic data, what to show, questions to ask, and the transition back. Add the recap and one concrete next step, plus appendix slides for pricing, security, competition, or implementation. Done when the deck names all proof gaps with owners.

## Output format

Return markdown with these sections:

- `## Deck purpose and audience`
- `## Core narrative` (one paragraph)
- `## Assumptions and missing proof`
- `## Slide outline` (for each slide: number, message title, goal, up to three bullets, talk track, visual, discovery question, proof placeholder)
- `## Demo moment`
- `## Recap and CTA`
- `## Appendix`

Keep the outline under 900 words.

## Rules

- Do not invent proof, customer quotes, metrics, prices, or competitor claims. Mark missing proof as `[PROOF NEEDED]`.
- Do not make the deck a product tour; lead with the buyer's problem and current alternative.
- Write slide titles as full messages a buyer could repeat, not labels like "Overview."
- Cap visible bullets at three per slide; move detail to talk track or appendix.
