# Solomon Amiri — V8.11

This directory is a self-contained, static, GitHub Pages-ready campaign site. V8.10 adds Create Void, Solomon’s second fixed T13 spell, and preserves V8.9 Temporal Interdiction and earlier blade mechanics. Create Void is Mastered at 150 mana + 5 PP. Native character and companion ability scores are unchanged.

## Open or publish

1. Extract the ZIP. Upload **the contents of the extracted directory** to the root of a GitHub repository (not the ZIP itself). Preserve all subfolders.
2. In the repository's Settings → Pages, choose Deploy from a branch, then select the branch and `/ (root)`.
3. Open the resulting Pages URL. The site needs no build step, third-party scripts, web fonts, tracking or API calls. For local use, open `index.html` in a browser, or run `python -m http.server 8000` from the site root.

The separately supplied single-file HTML preview is another offline viewing option. It is not required for GitHub Pages.

## Directory layout

```text
index.html              Website entry point
app/                    Interactive renderer
data/                   Canonical JSON, browser-ready data and art manifest
assets/styles/           Character theme and shared rulebook styling
assets/art/              Categorized SVG art
reference/ai-text/       Active text campaign references
reference/rules/         Shared rules and reference documents
reference/data/          Authority register and other structured references
reference/revision-history/  Previous version notes
tools/                  JSON → browser data synchronization script
.nojekyll               Serve as a plain GitHub Pages website
```

There is no fixed per-directory file-count limit. All artwork paths in the live data are root-relative, so keep the directory structure intact.

## Editing

Edit `data/catalog.json`, then run `python tools/sync_data.py` to update the site data. If you change an artwork location, update the art manifest too. The HTML preview is a separate bundled snapshot and must be rebuilt independently if the live site is changed.

## Version and limitations

All illustrations in this site are SVG. The Fourteen Paths is one artifact with fourteen nested blade entries and a separate expandable shared-mechanics section. Use Gear → Weapons, search by a blade name or secondary technique, or link to `index.html#path-dragon` (change the suffix for other blades). Complete companion sheets remain available under the companion entries; Vehrek life-stage sheets remain independent records. New secondary techniques are proposed campaign mechanics, not playtested.

Validation: all artwork references resolve, all SVGs are valid XML, and record generation and selected navigation flows were tested using the actual JavaScript renderers in Node. Full browser visual QA could not be completed because the environment blocks navigation.

V8.11 adds Existential Reinforcement II and conditional T15 Absolute Epoch. See shared rules for Spark Fracture. No permanent tier gain.
