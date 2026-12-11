# Merge the seven Best Skills Top-100 lists (github.com/LinklyAI/best-skills, CC BY 4.0)
# into one row per skill_key. No number is changed; counts stay per platform.
import csv, json, sys, os
root, day, out = sys.argv[1], sys.argv[2], sys.argv[3]
LISTS = ['best-100', 'top-installs', 'trending-7d', 'rising-stars', 'official-100', 'most-active', 'social-buzz']
def num(v):
    if v in (None, ''): return None
    try:
        f = float(v); return int(f) if f == int(f) and '.' not in v else f
    except ValueError: return None
def clip(s, n=260):
    s = ' '.join((s or '').split()); return s if len(s) <= n else s[:n - 1].rstrip() + '…'
skills = {}
for name in LISTS:
    for r in csv.DictReader(open(f'{root}/data/{day}/rankings/{name}.csv', encoding='utf-8')):
        s = skills.setdefault(r['skill_key'], {'lists': [], 'raw': {}})
        s['lists'].append(name)
        if name == 'best-100': s['rank_best'] = num(r['rank']); s['rank_change_7d'] = r['rank_change_7d'] or None
        for k, v in r.items():
            if v != '' and k not in ('rank', 'rank_change_7d'): s['raw'].setdefault(k, v)
rows = []
for key, s in skills.items():
    r = s['raw']
    path = key[3:] if key.startswith('ss:') else ('clawhub/' if key.startswith('ch:') else 'skillhub/') + key[3:]
    tagline, stars = '', None
    f = f'{root}/data/skills/{path}.json'
    if os.path.exists(f):
        j = json.load(open(f, encoding='utf-8'))
        tagline = (((j.get('about') or {}).get('en') or {}).get('tagline')) or ''
        stars = (j.get('github') or {}).get('stars')
    counts = {'skills.sh': num(r.get('installs_skillssh')), 'clawhub': num(r.get('downloads_clawhub')), 'skillhub-cn': num(r.get('downloads_skillhub_cn'))}
    own = counts.get(r['platform'])
    if own is None and r['platform'] == 'clawhub': own = num(r.get('installs_or_downloads'))
    rows.append({
        'skill_key': key, 'skill': r['skill'], 'vendor': r.get('vendor') or '', 'platform': r['platform'],
        'category': r.get('category') or 'uncategorized',
        'description': clip(tagline or r.get('description') or r.get('description_zh')),
        'url': r.get('url') or '', 'repo_url': r.get('repo_url') or '', 'install': r.get('install') or '',
        'wis': num(r.get('wis')), 'rank_best': s.get('rank_best'), 'rank_change_7d': s.get('rank_change_7d'),
        'installs': own, 'installs_skillssh': counts['skills.sh'], 'downloads_clawhub': counts['clawhub'],
        'downloads_skillhub_cn': counts['skillhub-cn'],
        'growth_pct': num(r.get('growth_pct')), 'weekly_recent': num(r.get('weekly_recent')),
        'first_seen_days': num(r.get('first_seen_days')), 'buzz_score': num(r.get('buzz_score')),
        'last_update': r.get('last_update') or None, 'verified_by': r.get('verified_by') or '',
        'repo_stars': stars, 'group_size': num(r.get('group_size')), 'lists': '|'.join(s['lists']),
    })
rows.sort(key=lambda x: (x['rank_best'] is None, x['rank_best'] or 0, -(x['installs'] or 0)))
meta = [{'label': 'build.py', 'value': open(__file__, encoding='utf-8').read(), 'type': 'code', 'lang': 'python'},
        {'label': 'Input', 'value': f'github.com/LinklyAI/best-skills data/{day}/rankings/ ({", ".join(LISTS)}) + data/skills/*.json'},
        {'label': 'Snapshot date', 'value': day},
        {'label': 'License', 'value': 'Data from Best Skills (https://github.com/LinklyAI/best-skills) by @BlueeonY — CC BY 4.0'}]
json.dump({'rows': rows, 'meta': meta}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, allow_nan=False)
print(len(rows), sum(1 for x in rows if x['description']), sum(1 for x in rows if x['installs'] is None))
