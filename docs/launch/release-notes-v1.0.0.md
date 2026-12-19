# pmm-commons v1.0.0

The open-source workbench for product marketers: tested AI workflows you can fork, run in any agent, and improve in public. The repo is the source of truth; the website is the front door.

- **Live site:** https://uncnate86.github.io/pmm-commons/
- **Library:** https://uncnate86.github.io/pmm-commons/library
- **Start here:** https://uncnate86.github.io/pmm-commons/start
- **Contribute:** https://uncnate86.github.io/pmm-commons/contribute

## What is in v1.0.0

- **30 items:** 28 skills, 1 workflow (Launch in a Box), and 1 stack recipe (competitive intel on autopilot).
- Every item has `meta.yaml`, `README.md`, an example input and output, and an eval case. All 30 pass `npm run validate` and score 100/100 on the static grader.
- **All 11 PMM jobs covered:** GTM and launch, positioning and messaging, competitive intel, ICP and persona, customer research, sales enablement, content production, pricing and packaging, analyst relations, measurement and reporting, and AI ops.
- **Portable format:** open Agent Skills `SKILL.md`, with install tabs for Claude, Codex/Hermes, ChatGPT/Gemini, and a CLI.
- **Static site:** Astro + Pagefind search, per-item zip downloads, RSS feed at `/feed.xml`, contributor pages, quality ladder, and start guide.
- **Contribution loop:** item schema and safety validation, static grader with PR comments, issue-form-to-PR workflow, and three GitHub Discussions categories (Show your workflow, Skill requests, Tool setups).

## Install an item

- Download a zip from the item page, or copy its folder into your agent's skills folder (for example `~/.claude/skills/<id>/`).
- CLI docs: `cli/README.md` (package not yet published to npm).
- ChatGPT and Gemini: copy the SKILL.md prompt from the item page.

## Credits

The 8 seed skills are original to pmm-commons. 20 skills are adapted from MIT-licensed repos, with per-item credit in `meta.yaml` and `README.md` and full notices in `THIRD_PARTY_NOTICES.md`:

- `mia-ppp/PMM-Skills` (Corey Haines, Unhashed)
- `stefanoskarakasis/Product-Marketing-Skills` (Stefanos Karakakis)
- `adam-lagerhausen/b2b-marketing-skills` (Adam Lagerhausen)

Code license: MIT. Content license: CC BY 4.0 by default (placeholder decision D3, pending review). MIT-licensed adaptations remain MIT.

## Known placeholders

- Newsletter form uses the placeholder Buttondown username `pmm-commons` until the account is created.
- CLI is in the repo but not published to npm.
- Open decisions D3–D6 in `implementation-notes.md` still need the maintainer's final review.
