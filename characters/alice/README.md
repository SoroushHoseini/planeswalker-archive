# Alice Mortimer — V2.14

This directory is a self-contained, static, GitHub Pages-ready campaign site. The prior V2.11 character and authority data is preserved. No character statistics, spell mechanics, or creature statistics were intentionally changed.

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
reference/legacy-pdfs/    Prior printable exports (not the revised dark-mode site)
manifest.webmanifest    Installable website metadata
sw.js                   Core offline cache; artwork cached on first access
```

There is no fixed per-directory file-count limit. All artwork paths in the live data are root-relative, so keep the directory structure intact.

## Editing

Edit `data/master.json`, then run `python tools/sync_data.py` to update the site data. If you change an artwork location, update the art manifest and Alice art lookup too. The HTML preview is a separate bundled snapshot and must be rebuilt independently if the live site is changed.

## Version and limitations

Existing Alice portraits and other original raster images are preserved byte-for-byte. New art is not raster-generated. Legacy printable PDF exports are retained under `reference/legacy-pdfs/`; they are not restyled in this release. The existing resource ledger, simulator, bestiary and spell-to-summon links are retained.

Validation: all artwork references resolve, all SVGs are valid XML, and record generation and selected navigation flows were tested using the actual JavaScript renderers in Node. Full browser visual QA could not be completed because the environment blocks navigation.

V2.14: Existential Reinforcement II, shared conditional T15 research. Alice has no established BI payment source. No Absolute Epoch.
