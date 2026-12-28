"""Regenerate the static archive homepage from characters/registry.json."""
from pathlib import Path
from html import escape
import json
root=Path(__file__).resolve().parents[1]
entries=json.loads((root/'characters/registry.json').read_text())
assert len({r['id'] for r in entries})==len(entries)
for r in entries:
    for k in ('icon','href'):
        assert (root/r[k]).is_file(),r[k]
def card(r):
    r={k:escape(str(v),quote=True) for k,v in r.items()}
    return f'''<a class="character" data-theme="{r['theme']}" href="{r['href']}"><img src="{r['icon']}" alt=""><div><h3>{r['name']} <span class="version">{r['version']}</span></h3><p class="subtitle">{r['title']}</p><p class="class">{r['className']}</p></div><span class="enter" aria-hidden="true">›</span></a>'''
(root/'index.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0d0c13"><title>Planeswalker Archive</title><link rel="stylesheet" href="shared/styles/archive.css"></head><body><main><header><div class="crest" aria-hidden="true">◇ ✧ ◇</div><div class="eyebrow">Campaign codex</div><h1>Planeswalker Archive</h1><p>Characters, grimoires, artifacts and the worlds between.</p></header><div class="rule"></div><section aria-labelledby="characters"><div class="section-label"><h2 id="characters">Planeswalkers</h2><span>'''+str(len(entries))+''' dossiers</span></div><div class="character-list">'''+''.join(map(card,entries))+'''</div></section><div class="rule"></div><section><div class="eyebrow">Campaign reference</div><div class="links"><a href="shared/rules/authority-scale.html">Authority &amp; ability scale</a></div></section><footer>PLANESWALKER ARCHIVE · A shared campaign reference</footer></main></body></html>''')
