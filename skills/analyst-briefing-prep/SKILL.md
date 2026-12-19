---
name: analyst-briefing-prep
description: Use when preparing for an industry analyst briefing and you need a narrative, demo plan, proof, and likely questions.
---

# Analyst Briefing Prep

## When to use this

Use this skill in the week before an analyst briefing, when the team needs one pack that aligns the narrative, the demo, and the proof. Do not use it to write an analyst report response; use it only for briefing preparation.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its positioning, ICP, competitors, and proof points. Also read the positioning canvas supplied. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- Analyst or firm name and briefing date (public information only)
- Briefing topic and recent product news
- Positioning canvas
- Available proof points and customer references cleared for analyst use

## Steps

1. **State the ask.** Write what you want from the analyst: awareness, an evaluation, or a mention in a specific report. Done when the ask fits in one sentence.
2. **Build the narrative arc.** Three to five beats from market change to product proof. Done when each beat connects to the previous one and no beat is a feature list.
3. **Plan the demo.** List only the workflows that prove the narrative beats, with the data source and the owner. Done when each demo step maps to a beat and fits the briefing length.
4. **Assign proof to claims.** For each claim, name the cleared proof point or mark it `[to verify]`. Done when no claim is left without proof or a flag.
5. **Prepare likely questions.** List ten questions the analyst may ask, including at least two hostile ones, with an answer and evidence for each. Done when answers do not invent data.
6. **List follow-ups.** State what to send after the briefing, who sends it, and by when. Done when each follow-up has an owner and a date within five working days of the briefing.

## Output format

Return markdown with these sections:

- `## Briefing snapshot` (analyst or firm, date, attendees, ask)
- `## Narrative arc` (beats with time estimates)
- `## Demo plan` (table: beat, demo step, data source, owner, minutes)
- `## Proof matrix` (table: claim, proof point, cleared for analyst use)
- `## Likely questions and answers` (ten questions or more)
- `## Follow-ups` (table: item, owner, due date)

Keep the pack under 900 words, excluding questions.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Use only public information about the analyst or firm. Do not guess at their opinions.
- Do not share customer names unless marked as cleared for analyst use.
- Do not promise roadmap dates that are not approved for external sharing.
