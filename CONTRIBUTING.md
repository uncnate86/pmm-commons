# Contributing to pmm-commons

Every item is a folder of plain files. You do not need to touch the website code.

## Before you start

- Read [`GOVERNANCE.md`](GOVERNANCE.md) for roles and how status changes.
- Use only fictional or public data in examples and evals. No customer data, no secrets, no real emails or phone numbers in `examples/`.
- Keep one item per pull request. Small PRs merge faster.

## Path A: from your terminal

1. Fork the repo and clone your fork.
2. Install dependencies:

   ```bash
   npm ci
   ```

3. Scaffold an item from the matching template:

   ```bash
   npm run new -- skill positioning-canvas
   ```

   Pass `workflow` or `stack` instead of `skill` for the other types. The folder name becomes the item `id`; it must be kebab-case and unique across the repo.

4. Fill in `meta.yaml` (every field is documented in the schema at `site/src/content/schema.ts`). Add your LinkedIn profile URL to `authors[].linkedin` if you want it shown next to your name on item and contributor pages.
   - If you adapt someone else's work, set `license` to the source license (for example `MIT`), add a `credit` line naming the source repo, copyright holder, and license, put the full notice in `ATTRIBUTION.md` inside the item folder, and add the source to `THIRD_PARTY_NOTICES.md`. Do not adapt content without a license that allows it.
5. Write the entry file (`SKILL.md`, `WORKFLOW.md`, or `STACK.md`). Rules:
   - Say when to use the item and when not to.
   - List inputs and outputs.
   - Order the steps; give each step a completion criterion.
   - If `context_file: true`, tell the agent to read `company-context.md` first.
   - Never instruct the agent to invent data, quotes, or sources.
6. Add at least one example input and output under `examples/`, and at least one eval case under `evals/`.
7. Run the checks:

   ```bash
   npm run validate
   npm test
   ```

8. Commit, push to your fork, and open a pull request. Complete every box in the PR template.

## Path B: from the GitHub web UI

1. Copy the matching folder from `templates/` into `skills/`, `workflows/`, or `stacks/`.
2. Rename the folder to your item `id`, and set `id` in `meta.yaml` to the same value.
3. Edit the files in the browser.
4. Open a pull request. CI runs `validate` and `grade` for you; fix the errors CI reports.

## Path C: no GitHub account

Open the "Submit a skill" issue form. Fill in the fields. A maintainer reviews the issue; an accepted issue is converted into a pull request.

## What CI checks

- `meta.yaml` matches the schema, including roles, tools, and the job taxonomy in `taxonomy.yaml`.
- `id` equals the folder name and is unique.
- Required files exist for the item type.
- Status evidence: `graded` needs `grader_score` of 80 or more; `peer-tested` needs two passing reviews from distinct handles in `REVIEWERS.yaml`; `approved` also needs a maintainer in `approved_by`.
- No secrets in any file, and no emails or phone numbers under `examples/`.
- Links in item markdown resolve.
- The grader score is posted as a PR comment.

## Peer review

1. Pick an item labeled `needs-review`.
2. Run it on a real case.
3. Open an issue from the "Peer review" template, or comment on the item's PR with your verdict.
4. A listed reviewer (see `REVIEWERS.yaml`) opens a PR that appends to `reviews` in `meta.yaml`:

   ```yaml
   reviews:
     - github: your-handle
       date: 2026-12-19
       verdict: pass        # pass | fail
       notes_url: https://github.com/...
   ```

## Changing status

Status changes only through a pull request. Set `status` and include the evidence in the same PR. `npm run validate` fails when the evidence does not support the status.

## Style

- Plain, active sentences. One step per sentence.
- One term per concept. Keep exact names for files, fields, and tools.
- State what, when, and under what condition.
