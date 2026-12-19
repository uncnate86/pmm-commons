# LinkedIn launch post (draft for Nathan)

Status: draft, not published. Placeholder links (repo and domain) go in the first comment once D1 and D2 are settled and the repo is live.

Voice: first person, plain declaratives, no invented scenes. Facts used: Nathan is a product marketer; he uses ChatGPT, Codex, Claude, and Hermes; the repo's first release has 10 items (8 skills, 1 workflow, 1 stack); CI validates and grades pull requests; items carry evidence-backed statuses. Do not add user counts or contributor names until they exist.

## Post body

Product marketers keep rebuilding the same AI prompts in private.

The good ones get shared as a Slack screenshot and disappear into the scroll.

I've worked in product marketing for years, and used ChatGPT, Codex, Claude, and Hermes in my own work. Everyone has a folder of prompts or a skill they reuse, almost none of it versioned, and nothing tested when a tool changes format.

pmm-commons makes that work public.

It's a GitHub repo where every contribution is a folder of plain files: a skill, a workflow, or a stack recipe, with metadata, an example, and an eval. The same skill runs in Claude, Codex, and Hermes through the open SKILL.md format. For ChatGPT and Gemini, the site gives you a copyable prompt.

First release:

- 8 skills, including positioning canvas, competitive teardown, launch brief, win/loss synthesizer, and battlecard refresh
- Launch in a Box, a workflow that chains three skills with two human checkpoints
- A competitive intel stack recipe built on RSS and an agent
- A static site that browses and installs every item
- CI that validates each pull request and posts a grader score before a maintainer sees it

Items move from draft to graded to peer-tested to approved, and CI rejects a status change that doesn't include the evidence.

I'm looking for five to ten founding contributors before launch. If you're a PMM, PM, sales enablement lead, competitive intel person, or anyone with a workflow you reuse weekly, I'd like your help making it better.

Try the starter set, open an issue, or tell me which job it should cover next. Links are in the first comment.

## First comment (placeholder links)

Repo: https://github.com/uncnate86/pmm-commons
Site: https://pmm-commons.pages.dev
Start here: https://pmm-commons.pages.dev/start

## Notes before posting

- Confirm D1/D2/D4/D6 in `implementation-notes.md` (name, owner account, employer boundary, agentic-pmm.ai stance).
- Replace placeholder links with the real repo and domain.
- Keep links out of the post body; put them in the first comment.
- Character count of the post body is recorded in `docs/launch/metrics.md` after the final edit.
