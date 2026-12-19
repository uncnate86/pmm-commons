# Community posts and contributor outreach (drafts for Nathan)

None of these are sent. Edit to match the room before posting. All point at the repo and site, so replace placeholders first (`uncnate86/pmm-commons`, `https://pmm-commons.pages.dev`).

## Product Marketing Alliance (PMA) community post

Title: An open repo for PMM AI workflows — looking for founding contributors

Body:

Most of the AI workflows I see product marketers using live in private docs, screenshots, or one person's Claude folder. They are useful, but they are hard to find, hard to review, and they break quietly when a tool changes its format.

I started pmm-commons to put that work in one public place. Every contribution is a folder of plain files: a skill, a workflow, or a stack recipe, with metadata, a worked example, and an eval case. Pull requests run through CI that validates the files and posts a grader score. Items move up a quality ladder only when the evidence is in the repo: draft, graded, peer-tested, approved.

The first release has 10 items, including a positioning canvas, a competitive teardown, a launch brief, a win/loss synthesizer, a battlecard refresh, and a launch workflow that chains three of them.

I'm looking for five to ten founding contributors before launch. If you have a workflow you actually reuse, I'd like to see it. If you would rather review than write, running one item on a real case and logging a verdict is just as useful.

What workflow do you keep rebuilding for every launch? I'll take the best suggestions as issue templates for the next batch.

## Slack community posts (short)

**Product marketing Slack**

I built an open repo of PMM AI workflows and I'm looking for a few people to test it before launch: pmm-commons. It has 10 starter items (skills, a launch workflow, a competitive intel stack), each with an example and an eval. Works in Claude, Codex, and Hermes, with copy-prompt for ChatGPT and Gemini. If you try one and it breaks, tell me. If you have a workflow you reuse every week, I'd like to add it.

**Competitive intel / RevOps Slack**

Sharing a small open-source project for competitive intel and PMM workflows: pmm-commons. The starter set includes a competitive teardown skill, a battlecard refresh skill, and a weekly RSS + agent brief recipe. Everything lives in a public repo with CI grading and a quality ladder. Looking for a few reviewers to run items on real cases before launch.

## Founding contributor invite (DM or email)

Subject: Founding contributor for pmm-commons?

Hi <name>,

I'm building pmm-commons, an open GitHub repo for product marketing AI workflows: skills, workflows, and stack recipes that run in Claude, Codex, Hermes, or any chat tool. The repo is the source of truth; a site browses and installs from it.

I'm asking a small group of practitioners to be founding contributors before launch. There are three ways to help, and any one is enough:

1. Add one item you already use (about an hour with the template and CI checks).
2. Run two starter items on a real case and log a short review.
3. Try the "first 30 minutes" path and tell me where it breaks.

Founding contributors are credited on the contributors page. I won't add your name or company anywhere without your OK.

Interested? Reply and I'll send the repo link and a template folder.

## Follow-up after someone says yes

1. Add their GitHub handle to `site/src/data/founding-contributors.yaml` once they confirm the exact credit line (name, role, company optional).
2. Send the link to `/contribute` and the matching template.
3. After they open a PR, reply with the grader comment and what would move it to `peer-tested`.
