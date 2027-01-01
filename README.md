# Planeswalker Archive

One static GitHub Pages site. Alice V2.14, Solomon V8.11 and Nixie V1.1 share the archive; the existing dossiers retain their original character sheet applications and references. The homepage and all asset paths work beneath a repository prefix. No external dependencies, build server, API keys or generated raster art are required.

## First publication

Create a new GitHub repository named `planeswalker-archive`. Choose public visibility only if you intend the campaign contents and artwork to be public. Extract this archive into a local folder and push its contents (not the enclosing folder) to `main`. In Settings → Pages choose Deploy from a branch → `main` → `/ (root)` → Save. `.nojekyll` serves the static files unchanged. A single git push is preferable to thousands of web uploads.

## Structure

- `index.html`: generated landing page.
- `characters/registry.json`: roster metadata; edit then run `python tools/build_index.py`.
- `characters/<id>/`: index, app, data, assets, references and tools for each character. Preserve relative paths and each character's data schema. The two existing character renderers are intentionally independent.
- `shared/styles/`: shared stat-block CSS, homepage styling and sheet navigation. Character base CSS and theme overrides remain local.
- `shared/icons/`: editable original SVG insignia.
- `shared/rules/authority-scale.md`: canonical shared rules, with an HTML reading copy. Legacy embedded rule text and local reference snapshots are retained; keep them synchronized when rules change.
- `shared/templates/character-index.html`: starter shell for future characters; supply a character renderer and data.
- `tools/`: roster builder and validator.

To add a character, use an ID directory inside `characters`, copy the starter shell to `index.html`, add local `app`, `data`, `assets/styles`, `assets/art`, and `reference` directories, register the dossier in the roster, and rebuild. Organize artwork by subject and character; no fixed file-count limit applies. Do not move existing artwork without updating its manifest and data links. Keep all new artwork SVG; preserve Alice's pre-existing raster art only. Run `python tools/validate.py` after changes. No external source libraries are needed.

## Temporal Interdiction — Solomon V8.9

Automatic T13 spark interception of unauthorized temporal initiations originating within 1 mile. Costs 2 PP per attempt; no action, bonus action or reaction. Through T12 denied automatically; T13+ relevant contests. No per-round limit; attempts cost PP even on failure. Harmless unauthorized time effects can bait the ward. One initiation costs once, not once per tick of an ongoing effect. With 23 PP, eleven attempts leave 1 PP, and the twelfth is not intercepted absent recovery. Standing permissions can prevent eligible triggers from spending resources; no retroactive refusal after activation. Alice's corresponding rules are unchanged. The original SVG analogue retains its T12 authority ceiling; ordinary simulacra lack the faculty. This is a rules change, not an automatic encounter engine for Solomon's reference viewer.

## Create Void — Solomon V8.10

Second fixed T13 spell, Mastered: 150 mana + 5 PP, one action, range 10 miles, contiguous excision within a 300-ft-radius envelope. Fully encompassed targets take 100% maximum HP (DEX save halves); partial exposure uses actual occupied body volume and distinct anatomical consequences. Permanent spacetime discontinuity, not a recurring damage field. Genuine spark and domain-specific authority restrictions apply. Spellbook: 643 learned spells, 77 epic or higher, 2 fixed T13 formulations. See the spell card and AI 03 for full resolution.

## Nixie Kline — V1.1

The Universal Architect is the third dossier: 18,000-year-old albino feline humanoid, no learned spells, active genuine spark, 17,000-year-old independently constructed manaless universe. 340 active engineering, character and lore records and 339 SVG record illustrations. Current and legacy sources are explicitly separated. V1.1 aligns navigation with the existing characters and nests related records under shared sections; no mechanical changes. See characters/nixie/README.md for image and validation notes.

## Solomon V8.11 — conditional T15 casting

Existential Reinforcement II and Absolute Epoch are fixed learned formulations. Absolute Epoch requires a successful preservation response and all remaining PP, with Spark Fracture. No permanent T15 authority. Spellbook tier filter derives available tiers from actual records.

## Alice V2.14 — Existential Reinforcement II

Alice learns the revised fixed T13 formula (75 mana + 3 PP + 2 BI). Payment of BI remains unestablished; no native BI pool is granted. 616 learned spells, 134 epic, nine T13. Shared T15 research does not grant Alice Absolute Epoch.

## State and maintenance

Alice's local state is browser-origin scoped; moving to a different site/origin does not automatically carry over saves. Export/import where supported. Never commit personal secrets or private campaign information to a public repository. Use a branch and review changes before merging substantial mechanical changes.

## Shared navigation conventions

Use the existing primary labels wherever applicable: Overview, Combat simulator, Spellbook, Abilities, Gear, Estate, Lore & companions, Rules. Character-specific replacements or extra sections are permitted only when they describe genuine differences (e.g. Nixie's Engineering instead of Spellbook, Machines instead of Alice's Undead). Put related records under descriptive subsections instead of adding new main tabs. Use Abilities rather than Faculties for visible section names. Do not rename named artifacts, spells or abilities merely to standardize navigation. Preserve record IDs, links, and local state.

## Shared display conventions

`shared/app/campaign-display.js` resolves known single- and double-brace stat variables from the owning character's numeric profile (for example `{spellDC}`, `{{spell dc}}`, `{spellAttack}`, `{dexSave}`). Use `CampaignDisplay.values(character, attributes)` plus applicable current modifiers, and resolve only display text; keep raw rules and fixed NPC statistics intact. Use `CampaignDisplay.masteryAttr(spell.mastery)` on spell cards and `CampaignDisplay.legend()` in spellbooks. Prepared is teal, Mastered periwinkle, Signature gold. Mastery does not itself change the printed price; epic Mastered spells may have no discount. Unknown variables are preserved for diagnosis rather than assigned invented values.

## Shared record interface and passive PP recovery

Existing navigation, IDs, themes and local saves are retained. Use `CampaignDisplay.renderText` or `renderStructured` for named modes, faculties, ultimates and pools; new structured records can nest children. `CampaignDisplay.baseTier` and `baseTiers` classify spells only by printed native tier, not valid cast tiers. `CampaignDisplay.recoverPP` handles elapsed PP. Passive Planeswalker Point recovery (shared): an active integrated genuine spark continuously regenerates PP at 300% of its permanent maximum per 24 genuinely experienced hours (maximum/8 per hour, maximum/480 per minute, maximum/4800 per ordinary six-second round). Accumulate fractional PP, spend only whole PP for ordinary integer costs, discard overflow at the applicable recovery ceiling. Recovery continues during activity and genuine elapsed time; rests grant only their elapsed recovery, never an independent PP refill. Extra action slots and accelerated spell rounds do not add elapsed recovery. Dormant, desparked, suppressed or locked PP cannot regenerate; ordinary simulacra and artificial analogues receive no new PP recovery. Spark Fracture limits recovery to floor(normal permanent PP maximum/2), without reducing the permanent maximum or increasing the rate; lifting the ceiling does not refill the pool. Other explicit resource restrictions remain.

Use `python tools/export_ai.py` to regenerate a full AI reference ZIP. Absolute Epoch's historical research is attached separately from its spell card.

New record data should use structured `modes`, `details`, `active_abilities`, `ultimates`, `pools` and recursive `children`. Existing text-backed records adapt through `parseBody`; explicit mode/active/ultimate/pool headings and grouped indented techniques are recognized. Shared viewing options apply to every character without changing their navigation. Legacy text remains canonical during migration; do not manually duplicate renderer code.

## Multiversal atlas

[Browse the atlas](atlas/index.html) or read the [AI reference](atlas/planes.txt). The canonical source is `atlas/planes.json`; run `python tools/build_atlas.py` to regenerate the website data and plain-text reference after editing it. The atlas records thirty planes and one bonus estate complex. [Transit manifestation conventions](shared/rules/transit-manifestation.md) define the personal identity slot and its nonmechanical scope. The complete reference ZIP exporter includes the atlas and transit conventions.


## Current artifact and resurrection rules

Every independently tiered artifact of native tier T >= 11 has exactly floor((T - 9)/2) distinct named ultimates: T11–12 one, T13–14 two, T15–16 three, T17–18 four, and so on without an upper limit. Below T11 ultimates are optional. Each ultimate has its own use pool unless an explicit shared covenant applies. Components of one coordinated artifact (such as the Fourteen Paths) do not each require a separate ultimate unless independently tiered as artifacts. A specialized manifestation ceiling does not change an artifact's native tier. Existing recharge, material, interface, service, access and authority gates remain.

Consent is not required for Revivify, Resurrection, True Resurrection or Reincarnate wherever learned. Refusal alone is not a save, failure or authority defense. The original soul must survive and be eligible; actual confinement, superior identity claims and applicable soul defenses retain their contests and hard gates. No duplication or recreation of annihilated original identities.

Nixie: 248 active records, including 48 newly commissioned holdings (16 artifacts, 10 mech lineages, 10 vehicle lineages and 12 station classes). Counts, quantities and specifications are working campaign defaults; actual power, stock, command links and transport apply. See updated Gear/Machines and Workshop references.


## Universal Architect combat and mana revision

340 active records (339 illustrated). 81 existing records revised, including the original equipped gear and old fleet lineages; 92 new commissioned designs (36 artifacts, 20 mechs, 20 vehicles, 16 station classes; 48 T13 and 32 T14). Actual inventories, authority-bearing substrates and prices are working campaign design defaults, not real engineering specifications or personal spellcasting. Protected field mana 120,000 capacity, separate from native 8,985 mana; equipped AC 52 and coat integrity 120,000. Independent vehicle and machine power, movement, damage, normal modes and ultimates. No T15 devices, no true spark manufacture or bypass of hard gates. See canonical data and synchronized AI volumes.


Final revision: Nixie: 340 active records. Current high-tier expansion adds 92 designs beyond the previous 248-record catalog (36 personal/reserve artifacts including eight dedicated weapon designs, 20 mechs, 20 vehicles and 16 station classes). 32 new T14 and 48 new T13 designs; quantities and specifications are working campaign defaults. See current canonical Gear/Machines and Workshop references. All current weapon, machinery and vehicle combat values are fictional game statistics. Current carried stock and protective mana are synchronized. Existing browser save integrity migrates by preserving the absolute old damage deficit, and adds the new protected field-mana pool.
