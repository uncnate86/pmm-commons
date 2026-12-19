# Launch metrics

Targets for the first 90 days after the public launch, and how to measure each one without adding analytics.

## Targets

| Metric | Baseline at build time | 90-day target | How to measure |
|---|---|---|---|
| Items | 10 | 30 | `npm run metrics` |
| Contributors | 1 | 15 | `npm run metrics` (unique author handles across all items) |
| Approved items | 0 | 5 | `npm run metrics` |
| GitHub stars | not measured (repo not created) | 300 | `npm run metrics -- --stars` (uses `gh api repos/<owner>/<repo>`) |
| Newsletter subscribers | 0 (Buttondown not created) | 500 | Buttondown dashboard |

## Baseline (recorded 2026-12-19)

- 30 items: 28 skills, 1 workflow, 1 stack (8 seed skills plus 20 skills adapted from open-source repos).
- All 30 at `graded`, `grader_score: 100`.
- 1 contributor handle (`uncnate86`); upstream authors are credited per item in `meta.yaml` and `THIRD_PARTY_NOTICES.md`.
- GitHub repo is live at https://github.com/uncnate86/pmm-commons (0 stars at setup).
- 0 newsletter subscribers (Buttondown account not created yet).
- LinkedIn launch post body: 1,590 characters, hook 65 characters, no URLs in the body (draft checked 2026-12-19).

## Commands

```bash
# Repo-side numbers
npm run metrics

# JSON for a script or a spreadsheet
npm run metrics -- --json

# Add GitHub stars once the repo exists and gh is authenticated
npm run metrics -- --stars --repo uncnate86/pmm-commons
```

## Notes on each metric

- **Items:** every folder under `skills/`, `workflows/`, or `stacks/` with a valid `meta.yaml`. Drafts count toward the total; the site hides them from default browse.
- **Contributors:** unique GitHub handles in `authors` across all items. The plan's target counts people who have contributed at least one item.
- **Approved items:** `status: approved`, which requires a grader score of 80+, two passing peer reviews from listed reviewers, and a maintainer in `approved_by`.
- **GitHub stars:** snapshot at the moment of running the command. Record monthly, not daily.
- **Newsletter subscribers:** Buttondown dashboard. The signup form is on the home page and posts to Buttondown's embed endpoint.

## Review cadence

- Monthly: run `npm run metrics -- --stars` and record the numbers in a note or the "Show your workflow" Discussion.
- After each launch activity (teardown, community post), note which items moved status or gained contributors.
- At day 90, compare against targets and adjust; the numbers are a starting point, not a commitment.
