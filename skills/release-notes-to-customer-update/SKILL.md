---
name: release-notes-to-customer-update
description: Use when raw release notes need to become a customer email, in-app note, and short social post in plain language.
---

# Release Notes to Customer Update

## When to use this

Use this skill after release notes are written and you need customer-facing copy that says what changed and why the buyer should care. Do not use it for a full launch brief; use `launch-brief` when there is a launch tier and a cross-channel plan.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its voice, words to avoid, and ICP. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- Raw release notes or changelog entries
- Audience list (admins, end users, champions, or all)
- Rollout dates and known limitations

## Steps

1. **Extract the change list.** Split the notes into user-visible changes and internal changes. Done when only user-visible changes remain and each names the audience it affects.
2. **Write the outcome line.** For each change, write one sentence in the form "You can now <outcome>." Done when the sentence avoids feature names alone and contains no unannounced promises.
3. **Order by audience value.** Put the change a buyer would pay for first; put settings and admin details last. Done when the first item matches a job from the release notes or context.
4. **Draft the customer email.** Include subject line, outcome lead, three bullets or fewer, rollout timing, and one call to action. Done when the email is under 180 words and names the audience.
5. **Draft the in-app note and social post.** In-app note: two sentences plus one link label. Social post: under 280 characters, one outcome, no jargon. Done when both match the email's core claim.
6. **Check claims and limits.** Add a limitations line when rollout is staged or the feature has limits. Done when every claim traces to the raw notes.

## Output format

Return markdown with these sections:

- `## Customer update email` (subject line, body, call to action)
- `## In-app note`
- `## Social post`
- `## Changes and limits` (table: change, audience, rollout date, limitation)

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Do not mention internal code names, ticket numbers, or unreleased roadmap items.
- Do not promise a date that is not in the release notes or rollout timing supplied.
- Keep sentences active and plain. Cut filler words.
