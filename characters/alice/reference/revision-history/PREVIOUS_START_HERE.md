# Alice V2.11 — authority, aptitude and visual catalog

Open `Alice_Standalone_Preview.html` for the offline PC dashboard. The `site/` directory remains the upload-ready GitHub Pages deployment. Use `master.json` as canonical editable reference, and either AI 01–04 or the combined AI reference. `SHARED_AUTHORITY_SCALE.md` is the shared revision governing both characters. `art_manifest.json` indexes the SVGs; original portraits and existing undead icons are retained. The regenerated PDFs remain reference documents; the HTML viewer is the primary full record-art browser.

The native scores STR 8, DEX 8, CON 6, INT 40, WIS 20, CHA 6 are unchanged. Firstborn is INT 39, +35/DC43 for learned spellcasting; its fixed physical +32 and passive trait DC40 are retained. Its new cognitive description makes it the foremost general researcher among Alice’s creations without stealing Bell’s administrative parallelism, Moth’s familiar role, or the Eclipsed Archlich’s large-scale spell output. Conventional summoned templates with generated scores were bounded against their native tiers where their prior score exceeded the new descriptive ceiling; their existing explicit fixed attack/DC, HP and costs are unchanged. 615 spell constructions, 98 abilities, 33 gear records, 87 undead templates, all 58 reciprocal summon links, 12 formations and 116 registered individuals are retained.

Authority is not range: epic cards now display a scope note distinguishing world/universal-class dependencies from printed reach. T12 and T13 remain separate. The shared rule applies to all score-changing effects. No new native player powers, tier inflation or indiscriminate universe-wide area expansion. Artwork is original editable vector iconography, using a thematic motif library; it is not 1,218 individually commissioned paintings. Existing artwork in the old PDFs is not replaced by one picture per spell: browse the HTML/manifest for complete main-card artwork. Individual nested faculties with their own art are indexed, and main spell/ability/gear artwork is displayed in the original viewer. The combat simulator remains a resource ledger rather than a complete authority engine.

No new CR trials were run. Prior scores, damage and HP use the printed independent encounter statistics except where stated. Unstatted abilities are not invented. See the original version history for prior lore, not current mechanics.

---

# Previous package guide (historical V2.10 notes)

Open `Alice_Standalone_Preview.html` directly for the redesigned offline PC dashboard. `Reusable_Dossier_Viewer.html` is the same self-contained viewer. Both match the current GitHub Pages layout. The canonical `master.json` is editable reference data, not campaign state. No campaign saves are bundled. The browser may create local encounter state; the reset and export controls operate on that local state only.

## Website / GitHub Pages

The complete, upload-ready site lives in `site/`. Replace the contents of your existing GitHub Pages publishing folder with the contents of `site/`, including the entire `art/` subfolder and `.nojekyll`. If Pages publishes from the repository root, upload the contents directly to that root, not the enclosing `site/` folder or the full character ZIP. If Pages publishes from `docs/`, upload them there instead. Keep your existing Pages publishing settings and URL. GitHub Pages is a static host; no npm, server or build step is required. After the deployment completes, refresh the site to load the new version.

To run the offline edition, just open the standalone HTML. To locally preview the hosted edition, run `python -m http.server 8000 --directory site` from the extracted package and navigate to http://localhost:8000/. The site includes Overview, Combat simulator, Spellbook, Abilities, Gear, Undead, Necropolis, Lore & companions, Rules and Crossverse; each has its own organized reference or play controls. The simulator and reference tabs are separated; a global search jumps directly to matching records.

## V2.9 illustrated undead library

Open Undead → Summons to browse by tier, role or name. Spellbook → Summon formulas links to exact creature records, and each creature links back to its casting formula. Permanent creations, the standing reserve, heavy reserve, the Twelve, and named creations are separate sections; overlaps refer to shared templates, not extra individuals. Firstborn, Bell and Moth retain their full portraits and have distinct SVG icons. `SUMMONS_INDEX.md` provides a compact cross-reference. All 87 icons are in `art/undead/`. The named companion PDFs retain their portraits and separate tokens.

Spellbook → Mass summons contains 12 formations with links to each member. Conventional formations only scale counts at their explicitly listed tiers through T9; all epic formulas are fixed. The simulator records the casting cost and roster summary; battlefield cohorts and cosmological effects are manually adjudicated. The Necropolis census is 480 million permanent residents.

## Reference file names (still current)
- `Alice_Optimized_Dossier.pdf`: full indexed, styled dossier, including spellbook, gear and reserve summary.
- `Alice_AI_Reference.txt`: all four AI reference sheets combined; use this OR AI 01–04, not both. AI 04 includes the shared V4.2 crossover register.
- `Alice_Undead_Bestiary.pdf`: all 87 undead records (58 temporary summons, 26 other permanent templates, and three named creations); `companions/` contains the three named creation sheets.
- `Shadow_Reserve_Register.json`: 110 individually identified standing reserve, three heavy reserve and three named creations. Baseline maxima only, no current campaign state.
- `Alice_Quick_Reference.pdf`: abbreviated combat reference. `Alice_Lore_and_Personality_Working_Reference.txt` is supplementary; current master and AI 01 take precedence.

## Mechanics
One action, one bonus action, one reaction, four concentration slots. Procession of the Dead deploys existing registered undead using one bonus action; newly joining units act next round. All standing and heavy reserve individuals have one recorded reinforcement. Template CR bands are provisional; individual and strategic encounter profiles differ. Existing spell prices and legal casting tiers remain unchanged; 12 new mass formulas have been added in V2.9. Solomon-only faculties are not imported.

The offline PC tool tracks individual HP, mana, status, initiative, turn budgets, reserve deployment, legal tier selection, and basic attack/authority arithmetic. Complex spell effects, targeting, positioning, automatic triggers, armor and other special defenses, and shared Vespera resources require adjudication/manual reconciliation. It is not a complete combat rules engine.

## Rebuild
`python build.py` then `python validate_master.py` (ReportLab, PyMuPDF, Pillow, svglib, installed Lato and DejaVu fonts). For a web-only rebuild after editing canonical data, use `python build_website.py` (standard library only). The redesigned site HTML, CSS, JS and art map live in `site/`; the build regenerates the site data and the standalone viewers, not the old layout. AI 04 is a retained shared input. History is inactive provenance; no historical save files are included. Written age 1,097 overrides the obsolete 997 label on the approved art. Original images are preserved.

## V2.10 — Blot and planetary continuity
The Necropolis tab contains the revised cosmological age (6.159 × 10^23 years), natural 1 AU to 0.071 AU inspiral, and the Still Orbit Program, Continuity Grid and Blot Observatory. 215 million existing residents are assigned to continuity; total population and combat mechanics are unchanged.
