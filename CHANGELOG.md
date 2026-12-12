# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-12

First public release.

### Added

- One catalog built from the seven Best Skills Top 100 lists (Best 100, Most
  installed, Trending 7d, Rising stars, Official, Most active, Social buzz)
  across skills.sh, ClawHub and SkillHub CN, one row per skill.
- Skills table with free-text search, filters for ranking, category and
  platform, sortable columns and paging. A row opens to the install command
  with a copy button, per-platform counts and links.
- Repos tab with the 100 most-starred skill repositories, Publishers tab with
  the official publishers, and a Categories chart that filters the table.
- Interface in 13 languages, picked from the browser and remembered, with a
  right-to-left layout for Arabic.
- Light and dark themes that follow the system setting.
- Standalone static site: a small data runtime loads the bundled snapshot,
  then looks for a newer daily snapshot at the source and merges it in the
  browser, falling back to the bundled one.
- Self-hosted font and D3, and a Content Security Policy that allows scripts
  from the site itself only.
- `tools/merge.py` to build the catalog, `tools/build.py` to build the site
  and `tools/check.mjs` to verify the build, the data and the translations.
- CI workflow, and an opt-in Cloudflare Pages deploy workflow.

[1.0.0]: https://github.com/doanhien1205/skills-peaks/releases/tag/v1.0.0
