---
name: discovery-call-prep
description: Use when a seller is about to run a first or follow-up discovery call and needs one point of view, open questions, and a fast disqualify line.
---

# Discovery Call Prep

## When to use this

Use this skill when an account executive or SE is about to meet a buyer on a discovery call and wants a plan that tests a point of view. Do not use it for prospect research before first touch or for a deal verdict; those are separate steps.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, pains, approved proof, and words to avoid. If a section is empty, ask for what you sell and the problem it solves in one line and label the plan "built without a full context."

## Inputs

Ask for or collect:

- Buyer company, title, call length, and call number
- Account notes, pasted transcript, or CRM stage when available
- Approved proof points and competitive notes

## Steps

1. **Ground the call.** State the call type (first or follow-up), the buyer title, the minutes available, and what is already known about the account. Done when unknowns are listed as `[to verify]` and every signal has a source and date.
2. **Set one lead hypothesis and a fallback.** Name three company focus areas and rank them; choose one lead hypothesis and one fallback, each with signal, source, date, label (found, stated, inferred), confidence, and the question that would kill it. Done when no inference is written as a fact.
3. **Name where we are different.** Use approved proof, a battlecard, or a cited page to state the different edge in the buyer's words; if none exists, name the gap and tell the seller to build one. Done when no question or framing line contains a product name or feature.
4. **Build the call stages.** Size the stages to the minutes: opener, current state, impact, status quo and attempts, decision criteria, buying process, next step. For each stage give a going-in hypothesis, two or three open questions that start with How, What, or To what extent, what good looks like, and a red flag. Done when the plan fits the time and every question is open-ended.
5. **Write the fast disqualify line and proof.** Give one sentence that disqualifies the account if the lead hypothesis is false, and one approved customer story or a named gap. Done when the seller can exit early without forcing a bad fit.
6. **Close the loop.** End the plan with one prompt to log the outcome: priority confirmed, changed, or not a fit. Done when the outcome prompt is present and no message is sent to the buyer.

## Output format

Return markdown with these sections:

- `## Call card` (company, title, length, call type)
- `## Lead hypothesis` (signal, source, date, label, confidence, kill question)
- `## Fallback hypothesis`
- `## Where we are different` (sourced edge or named gap)
- `## Call plan` (table: stage, minutes, going-in hypothesis, questions, what good looks like, red flag)
- `## Fast disqualify line`
- `## Proof or gap`
- `## Outcome prompt`

Keep the output under 900 words.

## Rules

- Do not invent account facts, buyer quotes, deal outcomes, or product claims. Mark unknowns as `[to verify]` or a named gap.
- Do not pitch the product in a discovery call plan; discovery tests the buyer's priority.
- Do not open with "tell me about your role." Ask about the work and the cost of the problem.
- Use roles or titles, not guesses about a named person.
