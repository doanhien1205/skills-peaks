# Skills Peaks

The strongest AI agent skills in one filterable dashboard: seven Top 100 rankings
(skills.sh, ClawHub, SkillHub CN) merged into one catalog, plus the top skill repos
and official publishers. Live at https://skills.dat.edu.vn.

## Layout

- `src/index.src.html`: page markup, styles and app script (also the source of the Claude artifact version)
- `src/i18n.js`: 13 interface languages (Arabic switches the layout to right-to-left)
- `src/shim.js`: small data runtime for the standalone site; loads the bundled snapshot,
  then looks for a newer daily snapshot in the Best Skills repo and merges it in the browser
- `data/`: bundled snapshot (`catalog.json` is produced by `tools/merge.py`)
- `tools/build.py`: builds the static site into `dist/`
- `tools/merge.py`: merges the seven ranking CSVs into `catalog.json`

## Build and deploy

```bash
python3 tools/build.py
```

```bash
npx wrangler pages deploy dist --project-name skills-peaks --branch main
```

## Refresh the bundled snapshot

```bash
git clone --depth 1 https://github.com/LinklyAI/best-skills /tmp/best-skills
```

```bash
python3 tools/merge.py /tmp/best-skills YYYY-MM-DD data/catalog.json
```

Then copy `data/YYYY-MM-DD/rankings/top-repos.csv` to `data/repos.csv` and
`official-vendors.csv` to `data/vendors.csv`, rebuild and deploy.

## Credits

- Data: [Best Skills](https://github.com/LinklyAI/best-skills) by @BlueeonY, CC BY 4.0
- Font: Be Vietnam Pro, SIL Open Font License
- d3, ISC License
