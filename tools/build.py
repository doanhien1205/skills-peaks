"""Build the static site into dist/. Usage: python3 tools/build.py"""
import shutil, os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out=root+'/dist'
shutil.rmtree(out, ignore_errors=True); os.makedirs(out+'/data'); os.makedirs(out+'/fonts')
s=open(root+'/src/index.src.html',encoding='utf-8').read()
css=s[s.index('<style>')+7:s.index('</style>')]
body=s[s.index('<div class="sp">'):s.index('<script src="i18n.js">')]
app=s[s.index('<script>',s.index('<script src="i18n.js">'))+8:s.rindex('</script>')]
css=css.replace('/*FONTS*/',open(root+'/src/fonts.css',encoding='utf-8').read())
for f in os.listdir(root+'/assets/fonts'):
    if f.endswith('.woff2'): shutil.copy(root+'/assets/fonts/'+f, out+'/fonts/')
base='''
:root{color-scheme:light dark;--c0:#2f3bd6;--c1:#ffc93c;--c2:#ff5c8a;--c3:#19b98a;--color-bg:#eef1ff;--color-panel:#ffffff;--color-fg:#1b1a3a;--color-fg-muted:#57577a;--color-border-line:#dcdff0;--color-ok:#0c7a5a;--color-bad:#c42847;--cds-surface-popover:#ffffff;--font-anthropic-sans:'Be Vietnam Pro',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;--font-anthropic-serif:var(--font-anthropic-sans)}
@media (prefers-color-scheme:dark){:root{--c0:#5560f0;--color-bg:#0f0e24;--color-panel:#1b1a3a;--color-fg:#f1f2ff;--color-fg-muted:#a5a8c8;--color-border-line:#34335c;--color-ok:#3fd6a8;--color-bad:#ff7d9c;--cds-surface-popover:#1b1a3a}}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--color-bg);color:var(--color-fg);font-family:var(--font-anthropic-sans);font-size:15px}
.site{max-width:1560px;margin:0 auto;padding:28px 24px 40px}
.dash-select{font:inherit;font-size:14px;padding:7px 10px;border-radius:10px;border:1px solid var(--color-border-line);background-color:var(--color-panel);color:var(--color-fg)}
.dash-skeleton{opacity:.45}
.site-foot{margin-top:28px;font-size:13px;color:var(--color-fg-muted);display:flex;flex-wrap:wrap;gap:6px 18px}
.site-foot a{color:inherit}
@media (max-width:600px){.site{padding:18px 12px 32px}}
'''
html='''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Skills Peaks — the strongest AI agent skills in one place</title>
<meta name="description" content="Search and filter the top AI agent skills across skills.sh, ClawHub and SkillHub: seven Top 100 rankings merged, plus the top skill repos and official publishers. Updated daily.">
<meta property="og:title" content="Skills Peaks">
<meta property="og:description" content="The strongest AI agent skills in one place: seven Top 100 rankings merged, updated daily.">
<meta property="og:type" content="website">
<meta name="theme-color" content="#2f3bd6">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="site.css">
</head>
<body>
<main class="site">
%s
<footer class="site-foot">
<span>Data: <a href="https://github.com/LinklyAI/best-skills" rel="noopener noreferrer" target="_blank">Best Skills</a> by @BlueeonY, CC BY 4.0</span>
<span>Snapshot: <b data-sp-day>—</b><span data-sp-live hidden> (live from source)</span></span>
<span>Install and download counts are per platform and not comparable across platforms.</span>
</footer>
</main>
<script src="d3.min.js"></script>
<script src="shim.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
</body>
</html>
''' % body
open(out+'/index.html','w',encoding='utf-8').write(html)
open(out+'/site.css','w',encoding='utf-8').write(base+css)
open(out+'/app.js','w',encoding='utf-8').write(app+'\ndash.start();\n')
shutil.copy(root+'/src/i18n.js',out); shutil.copy(root+'/src/shim.js',out)
shutil.copy(root+'/vendor/d3.min.js',out)
for f in ('catalog.json','repos.csv','vendors.csv'): shutil.copy(root+'/data/'+f,out+'/data/')
open(out+'/favicon.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><rect x="1" y="1" width="32" height="32" rx="10" fill="#2f3bd6" stroke="#1b1a3a" stroke-width="2"/><path d="M7 25 14 11l4.5 7 3-4.5L28 25z" fill="#ffc93c" stroke="#1b1a3a" stroke-width="2" stroke-linejoin="round"/></svg>')
open(out+'/_headers','w').write('''/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://raw.githubusercontent.com; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/data/*
  Cache-Control: public, max-age=300
''')
open(out+'/robots.txt','w').write('User-agent: *\nAllow: /\n')
print(sorted(os.listdir(out)), len(html))
