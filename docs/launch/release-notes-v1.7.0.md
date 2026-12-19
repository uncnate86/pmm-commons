# pmm-commons v1.7.0

## What's new

- **Attribution now travels with every download.**
  - All 20 adapted item folders include an `ATTRIBUTION.md` inside the folder, so the single-item zip carries the upstream repo, copyright, and MIT license text.
  - Bundle zips now include a generated `THIRD_PARTY_NOTICES.md` listing every adapted skill in that bundle (or stating that all skills are original).
  - `tools/attribution.ts` owns the source notices and MIT text; tests verify item and bundle notices.
  - `CONTRIBUTING.md` documents the rule for anyone adapting outside work.
- Item READMEs for adapted skills point to `ATTRIBUTION.md` alongside the repo-level notice.
- 58 tests pass; 30 items validate; 49 pages built.

## Links

- Repo: https://github.com/uncnate86/pmm-commons
- Notices: https://github.com/uncnate86/pmm-commons/blob/main/THIRD_PARTY_NOTICES.md
