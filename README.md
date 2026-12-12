<div align="center">

<img src="docs/media/icon.png" width="112" alt="Skills Peaks icon" />

# Skills Peaks

**The strongest AI agent skills in one place. Seven Top 100 rankings from three marketplaces, merged into one table you can search, filter and sort in 13 languages.**

[![Live site](https://img.shields.io/badge/▶_Live_site-skills.dat.edu.vn-ffc93c?style=for-the-badge&labelColor=1b1a3a)](https://skills.dat.edu.vn)
[![Version](https://img.shields.io/github/v/tag/doanhien1205/skills-peaks?sort=semver&style=for-the-badge&label=version&color=ffc93c&labelColor=1b1a3a)](CHANGELOG.md)
[![License](https://img.shields.io/github/license/doanhien1205/skills-peaks?style=for-the-badge&color=ffc93c&labelColor=1b1a3a)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/doanhien1205/skills-peaks/ci.yml?branch=main&style=for-the-badge&label=build&labelColor=1b1a3a)](https://github.com/doanhien1205/skills-peaks/actions/workflows/ci.yml)

[![Stars](https://img.shields.io/github/stars/doanhien1205/skills-peaks?style=for-the-badge&logo=github&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/skills-peaks/stargazers)
[![Forks](https://img.shields.io/github/forks/doanhien1205/skills-peaks?style=for-the-badge&logo=github&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/skills-peaks/network/members)
[![Last commit](https://img.shields.io/github/last-commit/doanhien1205/skills-peaks?style=for-the-badge&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/skills-peaks/commits/main)
[![Issues](https://img.shields.io/github/issues/doanhien1205/skills-peaks?style=for-the-badge&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/skills-peaks/issues)

![JavaScript](https://img.shields.io/badge/JavaScript-1b1a3a?style=flat-square&logo=javascript&logoColor=ffc93c)
![D3](https://img.shields.io/badge/D3-1b1a3a?style=flat-square&logo=d3&logoColor=ffc93c)
![HTML5](https://img.shields.io/badge/HTML5-1b1a3a?style=flat-square&logo=html5&logoColor=ffc93c)
![CSS](https://img.shields.io/badge/CSS-1b1a3a?style=flat-square&logo=css&logoColor=ffc93c)
![Python](https://img.shields.io/badge/Python-1b1a3a?style=flat-square&logo=python&logoColor=ffc93c)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-1b1a3a?style=flat-square&logo=cloudflarepages&logoColor=ffc93c)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-1b1a3a?style=flat-square&logo=githubactions&logoColor=ffc93c)

[**Open the site**](https://skills.dat.edu.vn) · [Demo](#-demo) · [Features](#-features) · [Quick start](#-quick-start) · [How it works](#-how-it-works) · [Deploy](#-deploy) · [Tiếng Việt](README.vi.md)

<br />

<img src="docs/media/demo.gif" width="860" alt="Searching the skills table, filtering by the Trending 7d ranking, opening a skill's install command, browsing categories and repos, then switching the interface to Vietnamese, Japanese, Arabic and dark mode" />

<sub>Search, filter by ranking, open a skill's install command, browse categories and repos, then switch language and theme.</sub>

</div>

---

## ✨ What is this?

Agent skills are published on several marketplaces, and each one keeps its own leaderboard. Skills Peaks puts them side by side: it takes the daily [Best Skills](https://github.com/LinklyAI/best-skills) snapshot of **skills.sh**, **ClawHub** and **SkillHub CN**, merges its seven Top 100 lists into one row per skill, and gives you a single table to pick from.

The snapshot of 2026-12-11 that ships with this repo holds **444 skills**, the **100 most-starred skill repos** and **74 official publishers**.

It is a static site. There is no backend, no account, no tracker and no build chain beyond one Python script.

## 🔎 Features

- **One catalog, seven rankings** — Best 100, Most installed, Trending 7d, Rising stars, Official, Most active and Social buzz, with a chip on every skill for each list it appears in.
- **Search, filter, sort** — free-text search, filters for ranking, category and platform, sortable columns and paging from 25 to 200 rows.
- **Install in one click** — open a row for the skill's install command, a copy button, per-platform counts and links to its page and repository.
- **Repos and publishers** — the 100 most-starred skill repositories with their one-day star change, and every official publisher with a link back into the catalog.
- **Categories at a glance** — a bar chart of 14 categories; click a bar to open the table filtered to it.
- **13 languages** — English, 简体中文, Español, Português, 日本語, 한국어, Deutsch, Français, Русский, हिन्दी, Bahasa Indonesia, Tiếng Việt and العربية, picked from the browser and remembered. Arabic flips the whole layout right-to-left.
- **Light and dark** — follows the system theme.
- **Fresh without a server** — the page looks for a newer daily snapshot when it opens and merges it in the browser; if the source cannot be reached it uses the bundled one.
- **Self-hosted and locked down** — fonts and D3 ship with the site, and a strict Content Security Policy allows scripts from the site itself only.

## 🎬 Demo

<table>
  <tr>
    <td width="50%"><img src="docs/media/table.jpg" alt="The skills table with the first row opened to show its install command" /><p align="center"><b>Pick</b> · open a row for the install command and links</p></td>
    <td width="50%"><img src="docs/media/categories.jpg" alt="Bar chart of skills by category with a tooltip on Development" /><p align="center"><b>Browse</b> · 14 categories, one click to filter</p></td>
  </tr>
  <tr>
    <td><img src="docs/media/repos-dark.jpg" alt="The top repos table in dark mode" /><p align="center"><b>Repos</b> · the 100 most-starred skill repos, here in dark mode</p></td>
    <td><img src="docs/media/rtl.jpg" alt="The interface in Arabic, laid out right-to-left" /><p align="center"><b>Localized</b> · Arabic, laid out right-to-left</p></td>
  </tr>
</table>

<div align="center">
<img src="docs/media/phone.jpg" width="860" alt="Four phone screens: the table in English, a skill's details, categories in Vietnamese dark mode, and the table in Arabic dark mode" />
<br /><sub>On a phone: the table, a skill's details, categories in Vietnamese, and Arabic in dark mode.</sub>
</div>

## 🚀 Quick start

**Just want to use it?** Open **[skills.dat.edu.vn](https://skills.dat.edu.vn)**. Nothing to install.

To run it yourself you need Python 3 and nothing else:

```bash
git clone https://github.com/doanhien1205/skills-peaks.git
cd skills-peaks
python3 tools/build.py                      # writes the static site to dist/
python3 -m http.server 8000 -d dist         # http://localhost:8000
```

`node tools/check.mjs` verifies the build, the bundled data and that every language has every string. It is what CI runs.

### Refresh the bundled snapshot

The live site already picks up new daily data on its own. To update the copy that ships in `data/`:

```bash
git clone --depth 1 https://github.com/LinklyAI/best-skills /tmp/best-skills
python3 tools/merge.py /tmp/best-skills YYYY-MM-DD data/catalog.json
cp /tmp/best-skills/data/YYYY-MM-DD/rankings/top-repos.csv data/repos.csv
cp /tmp/best-skills/data/YYYY-MM-DD/rankings/official-vendors.csv data/vendors.csv
```

## 🧠 How it works

```mermaid
flowchart LR
  src[(Best Skills<br/>daily snapshot)] --> merge[tools/merge.py<br/>7 lists → 1 row per skill]
  merge --> data[data/<br/>bundled snapshot]
  data --> build[tools/build.py]
  ui[src/<br/>page · i18n · runtime] --> build
  build --> dist[dist/<br/>static site]
  dist --> cf([Cloudflare Pages])
  cf --> page[Browser]
  src -. "newer day?" .-> page
  page --> view{{Table · filters<br/>chart · 13 languages}}
```

- **The merge never changes a number.** Each skill keeps the counts its own platform reports. Installs on skills.sh and downloads on ClawHub or SkillHub are different measures, so the table never adds them together.
- **The browser runs the same merge.** When the page opens it asks the source for a newer day than the bundled one, checks the result (row counts, required columns) and only then swaps it in. The footer says which snapshot you are looking at.
- **No framework.** The page is plain HTML, CSS and JavaScript with D3 for number formatting, grouping and CSV parsing. The build script only splits one source file into `index.html`, `site.css` and `app.js` and copies the assets.

| | |
| :-- | :-- |
| [`src/index.src.html`](src/index.src.html) | Markup, styles and the app script in one file |
| [`src/i18n.js`](src/i18n.js) | All interface strings for the 13 languages |
| [`src/shim.js`](src/shim.js) | Data runtime: loads the bundled snapshot, then looks for a newer one |
| [`tools/merge.py`](tools/merge.py) | Merges the seven ranking CSVs into `data/catalog.json` |
| [`tools/build.py`](tools/build.py) | Builds `dist/`, including the security headers |
| [`tools/check.mjs`](tools/check.mjs) | Checks the build, the data and the translations |
| [`data/`](data/) | Bundled snapshot: catalog, repos, publishers |

## ☁️ Deploy

The site is any static host's `dist/` folder. On Cloudflare Pages, pick one:

1. **Connect the repo in the Cloudflare dashboard** — build command `python3 tools/build.py`, output directory `dist`.
2. **Use the included workflow** — [`deploy.yml`](.github/workflows/deploy.yml) deploys on every push to `main` once the repository has a `CLOUDFLARE_API_TOKEN` secret and a `CLOUDFLARE_ACCOUNT_ID` variable. Until both exist the job is skipped. The project name defaults to `skills-peaks`; set a `CLOUDFLARE_PAGES_PROJECT` variable to change it.

## 🗺 Roadmap

- [ ] Refresh the bundled snapshot daily with a scheduled workflow
- [ ] Shareable links that keep the search, filters and sort
- [ ] Rank and install history per skill
- [ ] Compare skills side by side
- [ ] Translated skill descriptions

## ⭐ Star history

If this helped you find a skill worth installing, a star helps other people find the project.

<div align="center">

[![Star history](https://api.star-history.com/svg?repos=doanhien1205/skills-peaks&type=Date)](https://star-history.com/#doanhien1205/skills-peaks&Date)

</div>

## 🙏 Credits

- Data: [Best Skills](https://github.com/LinklyAI/best-skills) by @BlueeonY (CC BY 4.0), built from skills.sh, ClawHub and SkillHub CN.
- Charts and data helpers: [D3](https://d3js.org) (ISC).
- Font: Be Vietnam Pro (OFL).
- Layout inspired by [goodailist.com](https://goodailist.com/repos), look inspired by [tumlum.net](https://tumlum.net).

## 📄 License

[MIT](LICENSE) for the code. The bundled data in `data/` stays under CC BY 4.0, and the font and D3 keep their own licenses, included next to them. Changes are tracked in the [changelog](CHANGELOG.md).

Rankings and counts are a snapshot of what each marketplace reported on the day shown in the footer. Read a skill's source before you install it.
