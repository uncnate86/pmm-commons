# Monthly workflow teardown

A monthly livestream or written teardown where one contributor walks through one workflow: inputs, agent, human checkpoints, output, and what they would change. The goal is proof that the item works on a real case and a reason for contributors to come back.

## Cadence and format

- **Cadence:** monthly, one hour, first month after launch. Pick a recurring date once the first episode is booked.
- **Format:** 30-minute walkthrough plus 15 minutes of questions, or a written post with screenshots and the same outline if a live slot is hard to schedule.
- **Host:** Nathan or a rotating maintainer.
- **Guest:** one contributor per episode.
- **Where it lives:** announced in GitHub Discussions under "Show your workflow"; recording or post linked from the item page or the discussion.

## Episode 1 plan: Launch in a Box

Item: `launch-in-a-box` (chains `positioning-canvas`, `launch-brief`, `messaging-house-check`).

### Run of show (30 minutes)

1. **Problem (3 min):** a launch with a fixed date and no shared positioning. What the guest used before.
2. **Setup (4 min):** company context file, the three skills installed, agent used.
3. **Step 1–2 (7 min):** positioning canvas from real inputs; the human checkpoint and what the guest changed.
4. **Step 3–5 (8 min):** launch brief and announcement draft; the messaging audit scorecard.
5. **Output and gaps (4 min):** what shipped, what stayed `[to verify]`, what the guest would change in the skill.
6. **Questions (4 min):** from the discussion thread.

### Before the episode

- [ ] Confirm the guest and that their example data is fictional or public.
- [ ] Ask the guest to open a PR with one improvement discovered during the run.
- [ ] Create a Discussion thread in "Show your workflow" for questions.
- [ ] Test the screen share and the company context file.

### After the episode

- [ ] Post the recording or written teardown in the "Show your workflow" discussion.
- [ ] Link the teardown from the item's Discussion or PR if the guest suggested a change.
- [ ] Add one eval case from the episode to the item folder through a PR.
- [ ] Note the guest as a potential reviewer for future items.

## Written teardown outline (alternative)

- **The job:** who ran it and what they needed.
- **Inputs:** what they supplied, with private data removed.
- **Steps:** what the agent did and where the human stepped in.
- **Output:** the artifact, with a screenshot or excerpt.
- **What changed:** edits made to the skill because of the run.
- **Try it:** link to the item page and the discussion thread.

## First three episode candidates

1. Launch in a Box (workflow).
2. Competitive Intel on Autopilot (stack recipe): RSS feeds, agent filter, weekly brief.
3. Win/Loss Interview Synthesizer: anonymizing notes and avoiding false patterns.
