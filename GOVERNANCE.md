# Governance

## Roles

| Role | Who | Can do |
|---|---|---|
| **Contributor** | Anyone | Open issues, submit items and edits through pull requests |
| **Reviewer** | Handles listed under `reviewers` in `REVIEWERS.yaml` | Run an item on a real case and log a verdict in `reviews` |
| **Maintainer** | Handles listed under `maintainers` in `REVIEWERS.yaml` | Merge pull requests, change status, sign off approvals, appoint reviewers |

Maintainers are listed in [`REVIEWERS.yaml`](REVIEWERS.yaml). `CODEOWNERS` routes review requests by item area. To become a reviewer, run two items and log useful review notes in two pull requests, then ask a maintainer.

## Status ladder

| Status | Evidence required | Visible in default browse |
|---|---|---|
| `draft` | Schema and safety checks pass | No |
| `graded` | `grader_score` of 80 or more (out of 100) | No |
| `peer-tested` | Two `pass` reviews from distinct handles in `REVIEWERS.yaml` | Yes |
| `approved` | Everything for `graded` and `peer-tested`, plus at least one maintainer in `approved_by` | Yes |
| `deprecated` | Any item; stays in the repo for history | No |

## How status changes

1. Open a pull request that edits `status` in `meta.yaml` and adds the evidence in the same pull request.
2. `npm run validate` checks the evidence. CI fails when the evidence does not support the status. For example, `peer-tested` with fewer than two passing reviews fails.
3. A maintainer reviews and merges.

Status never jumps more than the evidence supports. To move a `draft` item straight to `approved`, the same pull request must carry the grader score, two passing reviews, and a maintainer sign-off.

## Reviews

- Reviews are recorded in `reviews` in `meta.yaml`: `github`, `date`, `verdict` (`pass` or `fail`), optional `notes_url`.
- Only handles under `reviewers` in `REVIEWERS.yaml` may log a review. CI rejects others.
- A reviewer must run the item on a real case. Do not log a review from reading the text only.
- A `fail` verdict does not block an item forever. The contributor fixes the item and a reviewer logs a fresh review after re-running it.
- New reviews append to the list; old reviews are not deleted.

## Changes to the rules

Changes to `taxonomy.yaml`, `REVIEWERS.yaml`, the schema, the grader rubric, or this document need a maintainer review and merge.

## Maintainer responsibilities

- Respond to a new pull request within five working days.
- Keep CI green and the rubric documented on the site's `/quality` page.
- Recruit a second maintainer before the project reaches 50 items or 100 contributors.
- Remove a reviewer or maintainer from `REVIEWERS.yaml` after six months of inactivity, or immediately for a code of conduct violation.

## Conflicts of interest

Disclose competing products, paid placements, or affiliate links in the pull request. A maintainer listed as an author may not be the only sign-off on their own item's `approved` status.
