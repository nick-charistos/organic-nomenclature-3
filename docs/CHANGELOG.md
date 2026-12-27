# Changelog

All notable changes to the Οργανική Ονοματολογία MuLERMoC.

---

## [v60] (two-slot 2D/3D viewer; LIVE, `index.html` → v60)

- **Horizontal viewer layout (v60.02).** Added `#viewerLayoutControl` in
  `#viewerVisBtns`: an icon dropdown with `#viewerLayoutBtn` (current layout
  icon + caret, tooltip `Διάταξη viewers: Κάθετη/Οριζόντια διάταξη` /
  `Viewer layout: Vertical/Horizontal layout`) and `#viewerLayoutMenu` with
  vertical/horizontal icon options (`fMulerSetViewerLayout`, legacy
  `fToggleViewerLayout` wrapper), selecting `mulerViewerLayout` (`vertical`
  default / `horizontal`). `#viewerStack` now
  wraps the slots + split: column in vertical, row in horizontal; effective
  orientation (`mulerViewerLayoutEff`) applies horizontal when `#viewerCol`
  width ≥ 560px (`MULER_VIEWER_H_MIN_COL`) **or during scenario authoring**
  (`MuLERMoCScenario.authoring && !present`), where the control stays
  visible/enabled even when the pinned author bar narrows the column;
  otherwise (Present/explore) CSS/JS fall
  back to vertical and the control hides (preference kept). Horizontal
  widens the viewer column max-width to 860px, squares only the inner
  left/right corners, constrains pane widths by `viewerSplitRatioH` (vertical
  keeps `viewerSplitRatio`), uses single-viewer height for both panes (clamped
  by max-height and height ≤ width), hides `#viewerBothHeightSetting`, and
  resizes 2D/3D applets per slot (`fViewerHeights2D3D`/`fResizeViewers`).
  Divider drag/keyboard is axis-aware (`col-resize`, vertical ghost line,
  Left/Right arrows, `aria-orientation="vertical"`, localized width/height
  label). Scenario additive `viewerLayout` (`"vertical"` default) is captured,
  normalized, applied before viewer layout, stashed/restored for authoring and
  preserved across Present/Exit; legacy steps default vertical. Asset refs
  bumped to `?v=60.02`; closed v61 regenerated (dataVersion unchanged
  `61-59.50-e3f5da1c`, engine v59.50). Verified headless: dropdown open/close
  (click, keyboard, Escape, outside), option selection/icon sync, layout
  geometry, split drag/reset, dual-2D/dual-3D/mixed sizing, narrow/pinned
  Present/explore fallback and restore, scenario authoring/pinned override
  (control visible/disabled off, horizontal applies), scenario
  capture/apply/stash/restore, GR/EN labels; `node --check`,
  `probe-final` green and `probe-scenario-quiz` failures/warnings empty
  (occasional pre-existing JSmol `updateJS` pageerror in some runs).

- **Follow-up fixes (v60.01).** Asset query strings bumped to `?v=60.01` and
  the closed v61 page regenerated from the updated v60 page (dataVersion
  unchanged `61-59.50-e3f5da1c`, engine v59.50).
  - **Secondary 2D bond mapping/hover/click:** `fMuler2DBuildAtomMap()` now
    indexes secondary bonds in secondary atom-number space before mapping
    primary bonds through `a2b` (fixes missing/mismatched secondary bond
    highlights, e.g. pentane main chain/single bonds), and the heavy-atom
    signature excludes explicit-H counts so expanded ↔ condensed/skeletal
    mappings build a real graph map instead of falling back to identity.
    Secondary 2D hover ring added (`fMulerSecondary2DHoverTick`, host-aware
    `fMulerHoverClear`/`fMulerHoverPaint`; labels, compacted labels, skeletal
    vertices, bonds); secondary clicks remain mapped to canonical picks.
  - **Secondary 2D numbering:** chain atoms are resolved in the primary
    representation and mapped into secondary atom indices
    (`fMulerNumberingChainForMode`/`fMulerMapChainAtomsToSecondary`) for all
    2D modes (including condensed compacted-label maps and active
    `numberingAtomOverride`); primary `fShowNumbering()` syncs the secondary
    pane immediately via `fMulerSyncSecondary2DNumbering()`, and
    `fMulerRemoveNumberBadges()` clears both panes. Fixes skeletal secondary
    numbering showing only 1–2 on terminal carbons (e.g.
    `dihydroxybutanedioic_acid_2_3` now shows 1–4 with 2,3 emphasized).
  - **Secondary 3D default:** `mulerSecondary3DStyle` defaults/resets to
    `spacefill` (initial state, scenario normalize/capture/apply/restore
    fallbacks, UI fallbacks); primary 3D stays `ballnstick`.
  - **Title-bar viewer toggle:** replaced the slot-labeled `[2D] [3D]`
    buttons (`#view2DBtn`/`#view3DBtn`) with one `#secondViewerBtn` toggling
    the second viewer on/off (square two-row icon: top row filled; bottom row
    fills when active; tooltip/aria-label `Δεύτερος viewer` / `Second viewer`).
    Draft edit/preview/restore, scenario visibility/restore helpers, language
    strings and drafting/tooltip CSS migrated; legacy
    `fToggleViewer2D`/`fToggleViewer3D` wrappers retained for callers.

- **Two-slot viewer / dual-2D + dual-3D (v60.00).** Forked v59.51 to `*-60.*`
  (`mulermoc-nom-60.html`, `js/*-60.js`, `css/*-60.css`, data `_60.js`,
  `spt/init-3-60.spt`, `zz-test-core60.html`, `?v=60.00`); v59 stays frozen.
  Added `#viewerSlot0` / `#viewerSlot1` wrappers with a per-slot 2D/3D type
  switch and parked secondary panes (`#viewerPaneParking`).
  - **Dual-2D:** second JSME applet (`jsmeNomeclatureApplet2`,
    `#jsmeNomeclatureSVG2`) with its own mode (`condensed`/`expanded`/
    `skeletal`/`condensedZigZag`), analysis context, heavy-atom/H graph
    mapping and linked highlights/numbering/selection; secondary 2D save and
    CHn toggle.
  - **Dual-3D:** second JSmol applet (`jmolAppletNomeclature2`, `#view3DHost2`)
    with independent per-pane style (`ballnstick`/`spacefill`/`sticks`),
    shared H/atom-symbol/spin controls, linked highlights/picks/numbering
    overlays (`#muler3DNumLayer2`), JS-side camera mirroring (`moveto`;
    Jmol's native `sync` disabled scripts on the primary applet), and
    per-pane high-res PNG export (`<name>_3D_2.png`).
  - **Scenario:** additive optional `viewerSlots` + `show.slotVisible` on
    captured/applied steps; legacy steps map `show.viewers` to the default
    2D + 3D slots. Authoring/Present chrome, height/split controls and
    per-pane tool bars follow the slot layout.
  - **Build/versioning:** closed static build moved from v60 to **v61**
    (`mulermoc-nom-61.html`, `js/molecules-61.js`, `menu-index-61.js`,
    `menu-thumbs-61.js`, `window.MenuThumbs61`, data version
    `61-59.50-e3f5da1c`, engine v59.50); generator/harness paths updated;
    index redirects to v60. Verified headless: dual-2D/3D layouts,
    mode/style switches, linked highlights/overlays, saves, scenario
    apply/update, closed v61 boot; `node --check`, `build-release.js --check`,
    `probe-final` and `probe-scenario-quiz` green.

## [v61] (closed static release; M7/M9 done, M8 deferred for student coordination; cyclic/aromatic later)

- **M7 release generator + closed static build (2026-12-26; moved to v61 in
  v60.00).** Added
  `tools/muler-harness/build-release.js`: reads and validates
  `molecules/builtin/*.json` (154) with `MulerRecord`, runs the naming engine
  in headless Chrome for menu names/classification, renders the skeletal
  thumbnails with JSME/MuSVG and writes the closed static release:
  - `js/molecules-61.js` — 154 live-shape records, no `derived` block, chains
    hydrated, 3D lazily from `file3D` paths (1068 KB raw / 66 KB gz);
  - `js/menu-index-61.js` — one precomputed entry per molecule: GR school/
    systematic, EN school/systematic/PIN (when known), classification, carbon
    count, formula, Hill, aliases, normalized `search` with Greek→Latin
    transliteration, `thumbRef` (127 KB / 14 KB gz);
  - `js/menu-thumbs-61.js` — 153 skeletal SVG thumbnails (methane formula-only),
    lazy chunk loaded after `load` (195 KB / 18 KB gz);
  - `molecules/index.json` — manifest for static dev / M5 fallback (7 KB / 1 KB);
  - `mulermoc-nom-61.html` — closed entry generated from the v60 page: the
    bundled data file, `record` and `loader` script tags are replaced by the
    generated bundle + menu index; generated bundle/index URLs carry the data
    version (`?v=61-59.50-e3f5da1c` current) and shared source assets carry the
    v60 asset version (`?v=60.02` current). Relative paths so it works on
    GitHub Pages under a repo subpath.
  `MULER_RELEASE` stamp `{format, schemaVersion:3, dataVersion, engine,
  generatedAt, count}` is in all three generated scripts; `--check` fails if
  outputs are missing or stamped by an older core. Closed page verification:
  154 records / `MOL2D` / `menuIndex` / menu rows, no dev loader (`MulerDataReady`
  absent, boot direct), no JSON molecule requests (only the default scenario
  preload), `?mol=butane` selects and names βουτάνιο with 3D atoms 14, no page
  errors. The two draft customs moved from `molecules/builtin/` to
  `molecules/incoming/` (drafts, not live; name baseline stays 154/0 diffs).
  Roadmap M7 ticked + closed-release wording now targets GitHub Pages first
  with Drupal later. `node --check` build-release + generated scripts,
  `probe-name-baseline` 154/0 diffs, `probe-final` green. Current generated
  release after the v59.50 core bump and v60 fork: data version
  `61-59.50-e3f5da1c` (engine `v59.50`).

## [v59] (2D data upgrade + UI polish; source line frozen after v60 fork)

Forked from v58.50, rebased on v58.51 (`mulermoc-nom-59.html` + `js/*-59.js` + `css/*-59.css` +
`jsme-nick-nomeclature-moc2-data_59.js` + `spt/init-3-59.spt` +
`zz-test-core59.html`, `?v=59.51`; `ui-icons.js`, `js/vendor/`, `jsme/` and
`mols/` stay shared). Chemistry/naming results are v58's and the scenario data
shape is inherited from v58, but v59.02–v59.51 add UI, data, quiz-step-authoring
and authoring/engine-scope changes (see below); the v59.00 work is data geometry
and the MOL pipeline.

- **2D numbering badges (v59.51, owner request).** `fShowNumbering()` in
  `js/mulermoc-nom-molview-59.js` now renders each 2D locant as a circled badge
  (`<g class=mulerNumberBadge>` with white `<circle>`, coloured ring and bold
  centred digit) instead of plain text with a white halo, with `text
  id=numberN` preserved for probes. Default numbers are white circles with
  `#193F8F` ring/digit; a selected locant number is a filled `#193F8F` circle
  with a white digit (no light-blue dimming in the 2D badges or the 3D SVG
  overlay; 3D echoes are no longer used). Radius/stroke follow the font size and grow for
  multi-digit numbers;
  fixed anchors are used in every mode (no collision nudging at the 240-unit
  font; a badge may partly overlap a bond/H/label by owner decision).
  Label-based modes anchor the badge on the C glyph itself (`getExtentOfChar`
  with a bbox fallback), so reversed left-terminal labels like `H3C` put the
  number over the carbon, not the hydrogens. Purple pick-sequence badges
  (`mulerSelNum*`) reuse the same circled renderer with orchid ring/digit,
  below the label; numbering cleanup uses `fMulerRemoveNumberBadges()` so
  deselection removes the whole badge group (circle + text), not just the
  text; font is
  configurable through one constant,
  `MULER_NUMBER_BASE_FONT` (owner-tuned to 240; was legacy 380) shared by
  `fShowNumbering` and `fMulerSelectSeqBadges`, with expanded-mode
  compensation derived from it. Condensed/condensedZigZag use `[20, -340]`,
  expanded sits slightly lower at `[20, -280]`; skeletal keeps `[-50, -180]`.
  **3D numbering overlay:** locant and pick-sequence numbers moved from JSmol
  echoes to a screen-space SVG layer (`#muler3DNumLayer` over `#view3DHost`)
  projected from `{*}.sx.all` / `{*}.sy.all`; circled badges reuse the 2D
  renderer (`MULER_3D_NUMBER_FONT = 18` CSS px) with a short leader line above
  each atom, selected locants filled blue/white, picks orchid, `pointer-events:
  none`; repaint is event-driven/throttled (drag, wheel, resize, JSmol script
  hook, spin) with a 1000ms motion window covering JSmol's async `zoomTo`
  animation. `removeEcho3D()` clears both overlay layers. 3D PNG export
  (`fSaveJmolPng`) uses JSmol's native high-res `viewer.getImageAsBytes("PNG",
  w*2, h*2)` capture, composites the live SVG overlay badges/leader lines via
  Canvas2D (`fMuler3DSaveBadges`), keeps the filename echo, repaints JSmol to
  restore its projection, and downloads `<name>_3D.png` at 2× the viewer size
  (e.g. 1236×800 for 618×400), with the legacy `write IMAGE` path as fallback.
  **Menu row selection (owner CSS tweak):** `.selectedLi` now uses a
  `--veryLightBlue` background, 1px inset `--darkBlue` border, `#333` text and
  `--lightBlue` hover for all menu rows (formula/name/skeletal); skeletal
  selected rows use 1px inset border too; the white selected-counter override
  is disabled.
  `?v=59.51`; closed page regenerated.
  Verified visually in condensed/condensedZigZag/expanded/skeletal (pentane +
  branched 2-methylpentane) with 0 page errors. `probe-loc-quiz` and
  `probe-bond-quiz` are red on HEAD too at the same chain→bond/loc auto-arm
  assertions (pre-existing; not caused by the badge change).

- **C9 alkene form `εννεαένιο` (v59.50, owner decision).** `_joinEuphony()`
  in `js/mulermoc-nom-core-59.js` no longer elides the C9 stem's final alpha
  before an ε-initial part, so non-1-ene is `1-εννεαένιο` (was `εννεένιο`);
  alkane `εννεάνιο`, alkyne `εννεΐνιο`, diene `εννεαδιένιο` unchanged.
  `MULER_CORE_VERSION` bumped to `v59.50`; `?v=59.50` on the v59 page and the
  closed release regenerated as `60-59.50-e3f5da1c` (154 molecules, 153/154
  thumbs). Verified with a headless engine run (`1-εννεαένιο`, `1-εννεΐνιο`,
  `εννεάνιο`, `1,3-εννεαδιένιο`, `1-οκτένιο`), validator 154/154,
  `build-release.js --check` OK, `probe-name-baseline` 154/0 diffs.

- **Closed-build menu: display modes, search, dev-UI hiding (v59.49, M9).**
  `fInitNomeclatureMenu` now provides a display-mode fieldset (Τύπος / Όνομα /
  Σκελετική; formula stays the default) and a search box above the molecule
  list; new lang keys `menuDisplayLabel`, `menuDisplayFormula`,
  `menuDisplayName`, `menuDisplaySkeletal`, `menuSearchPlaceholder`,
  `menuSearchLabel`, `menuNoResults`. Rows carry `data-search` from the
  precomputed `menuIndex.search` (fallback: normalized names/formula) and
  render formula, GR/EN school name from `menuIndex.names`, or the precomputed
  SVG thumbnail from `window.MenuThumbs60` (lazy-loaded on demand; formula
  fallback when the skeletal form is absent, e.g. methane). Skeletal rows use
  the thumbnails' generated intrinsic size and grow with them (32–92px rows):
  `build-release.js` renders all thumbs at a constant 0.5 px/viewBox-unit
  scale, capped at 180×84, instead of normalizing each molecule to the same
  height — small structures stay compact and large ones keep readable bonds.
  Thumbs have a transparent background (the wrapper white rect is gone; inner
  JSME label masks stay) so row hover/selected backgrounds show through.
  Selected skeletal rows use a light-blue tint + 2px inset dark-blue border
  (dark text, dark counter) instead of the dark-blue fill, so bonds stay
  readable; switching display modes preserves the marked row and scroll
  position (`fRestoreMenuSelection`). Collapsing the menu hides the new
  display-mode fieldset, search box and no-results line too (with the
  grouping radios and list), keeping only the title rail. Search filters
  rows in place (accent-insensitive Greek, transliterated Latin queries,
  formula), hides empty groups, opens matching groups while typing, shows a
  no-results line and collapses groups again on clear; grouping radios and row
  ids/classes are unchanged (probe/scenario hooks intact). When
  `MULER_RELEASE.format === "mulermoc-release"` the body gets `mulerClosed`,
  hiding Edit/New/Load JSON/Export JSON, the JSON sandbox and the dev notice
  in the closed build; the dev v59 page keeps every tool. Closed page headless
  verification: 154 rows, name/skeletal modes (153 thumbs + methane fallback),
  search GR `αιθανιο` / Latin `aithanio` / formula `ch3ch3` / no-results and
  clear, series grouping search (18 groups, matching group auto-opened),
  0 page errors; `probe-name-baseline` 154/0 diffs, `probe-final` green,
  `probe-scenario-quiz` green (one flaky rerun). `?v=59.49`.

- **Custom JSON inline 3D fixed (v59.47).** `fInitData()` no longer overwrites
  `file3D` with `mols/nomeclature-moc2/<key>_3D.sdf` for records that already
  carry inline `sdf3D`: it only fills the legacy default path when both
  `file3D` and `sdf3D` are absent. Custom v3 JSON files with inline 3D (e.g.
  `custom_3_4_dimethylnonane`, `custom_3_5_7_trimethylundecane` in
  `molecules/builtin/`) now load through `fJSmolLoadInlineSDF` instead of
  JSmol failing with "unrecognized file format" on a missing `.sdf`. Migrated
  built-ins keep their `file3D` path and legacy entries still get the default.
  `?v=59.47`. Verified headlessly: both custom JSONs load in `files` mode
  (35/44 3D atoms, `file3D: null`, `__muler3DAnalysisMol` set), migrated
  `ethyl_isopropyl_ether` + `methane` keep `file3D` and load, no page/console
  errors.
- **2D label font forced to Arial in Firefox (v59.48).** JSME emits
  `font-family="Helvetica"` on SVG atom labels; Windows Brave/Chrome alias
  Helvetica to Arial, Firefox falls back to Times. `css/jsme-nick-59.css` now
  overrides `#jsmeNomeclatureSVG text` and `tspan` with
  `font-family: Arial, Helvetica, sans-serif !important`. `?v=59.48`.
  Verified headlessly: computed font-family is the Arial stack for text and
  tspan while the JSME attribute remains Helvetica.
- **Dev per-file molecule loader (v59.46, M5).** Added
  `js/mulermoc-nom-loader-59.js`: exposes `window.MulerDataReady` and
  `MulerDevLoader`; tries `/api/molecules` (harness `server.js` lists
  `molecules/builtin/**/*.json`, never `incoming/`), then
  `molecules/index.json`, else the bundled v59 data. Each fetched v3 record is
  validated with the shared `MulerRecord` rules, converted to the live record
  shape (chain hydration `mainChain_*`/`mainChain3D` from `reference.chains`
  then `derived.chains[rep][0].atoms`) and merged into
  `nameExamples`/`window.MOL2D`/`window.menuIndex`; loaded keys override
  same-key built-ins and bad files go to `MulerDevLoader.failed` without
  blocking the rest. Menu builder reads `menuIndex` with record fallback
  (`fMenuMeta`). `jsmeOnLoad` waits for the data gate (`fJsmeOnLoadBody`);
  `fScenarioWhenReady` waits too (scenario/`?mol=` deep links). Title-bar
  follow-ups included in this tree: Load JSON icon = export JSON molecule icon
  with an up arrow (`MuLERIcons.loadMolecule`), 20px icons on
  Edit/New/Load/Export (`#editMolBtn/#newMolBtn/#loadJsonBtn/#exportJsonBtn`).
  `?v=59.46` (16 HTML refs incl. loader). Verified headlessly: empty corpus →
  bundled mode 154/154 menu; temp builtin files (override + new + malformed) →
  files mode, 2 loaded/155 menu rows, `menuIndex` entries, v3 provenance
  override, chain hydration, `?mol=` deep link selection, malformed file
  reported, no page errors; `probe-final`, `probe-scenario-quiz`,
  `probe-name-baseline` green; `node --check`, `git diff --check`.
- **154 built-ins migrated to schema-v3 files (v59.46, M6).** Added
  `tools/muler-harness/migrate-builtins.js` and wrote
  `molecules/builtin/<key>.json` for all 154 built-ins (structures + inline 3D
  SDFs + hand-verified `reference.chains` from the stored `mainChain_*` data).
  Schema allows optional `representations.skeletal` (methane has no stored
  skeletal MOL); the two legacy 3D SDFs without a V2000 tag still parse. The
  naming audit rotated the 2D chain pool so the displayed horizontal chain is
  index 0, captured `derived.smiles` from the raw condensed molfile, blessed
  the baseline (21 equivalent-chain reference diffs on 11 molecules recorded in
  `reference.history[].previous`) and filled `derived`; afterwards
  `audit-naming.js molecules/builtin` and `validate-molecule.js molecules/builtin`
  both pass 154/154. Dev loader (`/api/molecules`) loads all 154 files (`files`
  mode, 0 failed); menu ids/formulas identical to bundled v59;
  `probe-name-baseline` 0 diffs, `probe-final` and `probe-scenario-quiz` green.

- **JSON-only export + dev JSON sandbox (v59.42).** Removed the legacy JS
  export: the “Save new molecules” button (`#saveMolBtn`), its bundle/single
  writers (`fMolDraftSaveAllCustom`, `fMolDraftDownloadBundle`,
  `fMolDraftDownloadSingle`, `fMolDraftFileSlug`, `fMolDraftCommentSafe`) and
  their strings are gone; the boot loader still merges existing
  `MULERMOC_*.js` files. **Export JSON** now carries the old JS button's icon
  (`MuLERIcons.saveMolecule`); the “accepted” toast tells the author to press
  Export JSON. Added the dev **Load molecule JSON** title-bar picker
  (`#loadJsonBtn`, upload icon) and floating JSON sandbox panel: accepts a
  single v3 record or a bundle, validates with the shared
  `js/mulermoc-nom-record-59.js` module (extracted from the Node validator, so
  browser and CLI use one rule set), rejects key collisions (live data or
  already loaded), loads into `window.MulerJsonSandbox` (live data untouched),
  runs the naming engine on the condensed molfile, restores the live display,
  and compares engine vs stored GR/EN names (school + systematic), formula,
  classification, proposed/oracle names and decline diagnostics; **Discard**
  removes the entry, **Promote** adds a valid record to the live session custom
  registry (marked new so Export JSON writes it). Unsupported test molecules
  show their decline reason. Custom v3 export also no longer duplicates a
  systematic name identical to the school one (`engineEN_sys` written by
  `fSelectMol`). `?v=59.42`; `MULER_CORE_VERSION` v59.42; new script
  `js/mulermoc-nom-record-59.js`. Verified headlessly: JS button absent, JSON
  button uses the save-molecule icon, load icon is upload; sample load analyses
  (`2-αιθοξυπροπάνιο`, `2-ethoxypropane`, Hill `C5H12O`, live selection
  restored); duplicate load and live-key collision rejected; invalid JSON
  reported; synthetic sample promotes, Export JSON downloads valid v3, and the
  validator passes both samples; `node --check`, `git diff --check`.
- **Schema v3 JSON layer (v59.41).** Fresh-start molecule data contract: added
  `molecules/schema.json` (JSON Schema draft 2020-12) and two samples —
  `molecules/samples/ethyl_isopropyl_ether.json` (structure, ether
  decomposition, hand-verified chains, derived block) and
  `molecules/samples/synthetic-rule-era.json` (a synthetic `iupac-2013`
  derived chain different from `school-pre2013`, valid without any 2013
  algorithm). `fMolRecordV3()` in `molview-59` replaces the v59.23 flat v2 JSON
  payload: one molecule = one `schemaVersion: 3` object with
  `representations` (condensed/expanded/skeletal + inline 3D SDF when present),
  `provenance` (author/note/status/human verdicts/history), `oracle` (PubChem /
  OpenClatura / identity inputs), optional `reference`, `ethers` and `naming`,
  and an engine-stamped `derived` block (Hill `molecularFormula` computed from
  the molfile, `names`, `classification`, chains when a legacy record carries
  `mainChain_*`). “Export all” writes a `mulermoc-molecule-bundle` with
  `engine`, `generatedAt`, `count`. No v2 → v3 normalizer: the owner confirmed
  there are no stored v2 JSON molecules; v2 is retired outright. The legacy
  `MULERMOC_*.js` custom save is untouched. Added
  `tools/muler-harness/validate-molecule.js` — dependency-free Node validator
  for a file/folder/bundle (strict fields, V2000 parse, valence, carbon chain
  paths, condensed=expanded, Hill formula, ether structure/no label text,
  reference vs derived chains with engine-version report, naming decline,
  duplicate keys). `?v=59.41`; `MULER_CORE_VERSION` v59.41. Verified: both
  samples pass; a headless v3 export (single + bundle) passes; breakage tests
  (wrong formula, broken chain, ether label, future engine, v2 record) fail
  with clear messages; `node --check`, `git diff --check`.
- **154 molecules.** The six branched alkanes the sibling project ships as
  `nameExamplesCustom` are now native entries: `methyl_2_butane`,
  `methyl_3_pentane`, `ethyl_3_pentane`, `dimethyl_2_2_propane`,
  `dimethyl_2_2_butane`, `ethyl_3_methyl_2_pentane` (formula + main chains from
  the generated pack, 3D SDFs copied to `mols/nomeclature-moc2/`), plus the
  seven Anastasia student molecules accepted in v59.17 below
  (`methyl_3_hexane`, `ethyl_4_heptane`, `methyl_2_propane`,
  `isopropyl_5_trimethyl_2_3_7_octane`, `ethyl_2_butene_1`,
  `methyl_2_butene_1`, `propyl_3_hexen_1_yn_4`).
- **One 2D frame.** Every stored form uses heavy bonds = **1.17** and H bonds =
  **0.78**; the old mix (0.825 / 1.17 / 1.40 / 1.87 medians, expanded C–H at
  0.825 / 0.619 / 0.78, up to 3.5× stretched bonds) is gone. The condensed form
  is normalized first (uniform scale, subtree bond repair, full relayout only
  for 5 genuinely broken drawings); the skeletal form keeps its own zigzag
  order and is rescaled/repaired on its own.
- **Expanded = condensed + H (design rule).** The expanded form is derived from
  the final condensed molfile, so it keeps the **same heavy atom order,
  coordinates and orientation** and only adds explicit H (and drops S-groups).
  `mainChain_Expanded` now equals `mainChain_Condensed`. Audit: **0** condensed
  ↔ expanded orientation mismatches and **0** atom/coordinate/bond-table
  mismatches across all 147 molecules. (v58 had 0 flips but 52 shape
  differences; an intermediate per-form normalization had introduced 18
  flipped expanded forms — fixed here.)
- **Complete expanded H.** Every expanded form is valence-complete: O–H and N–H
  appear on the 22 molecules that lacked them (32 H; NH₂ is two separate H
  atoms at H–N–H ≈ 120°), plus one missing C–H in `trichloropentane_1_1_2`.
  H atoms are appended at the end. S-group abbreviations keep their atoms in
  the condensed file (`COOH`, `CN`, `N^O2`); expanded draws those same atoms
  explicitly instead of the label.
- **Branch backbones vertical.** Condensed branch roots now sit directly
  above/below their chain atom and the branch's deepest path continues
  straight, so every carbon branch backbone is vertical off the horizontal
  chain (side children go horizontal, alternating). Only the 12 molecules that
  violated this were re-laid out (`mode: school`), coordinates only — atom
  order, chain arrays and S-groups unchanged; stale `M  SBV` label vectors are
  dropped on those. Audit: 0 branch-verticality violations across 147.
- **Orthogonal expanded H, linear sp.** Every C–H and O–H bond snaps to the
  0/90/180/270 grid (the free axis is chosen; a blocked one keeps its fallback),
  so terminal hydrogens never sit on diagonals. Terminal sp groups continue the
  chain linearly — `butanenitrile`'s C≡N was 117° and is now 180°; terminal
  alkynes follow the same rule. Formate esters (HCOO–R) put the formyl H
  opposite the C=O so H–C=O is linear, while normal aldehydes keep the C=O
  collinear with the carbon chain. Audit: 0 off-grid H, 0 bent sp centres.
- **Carbonyl school geometry.** Terminal acids now place the two O symmetrically
  at ±60° from the chain (O=C–O = 120°, one above / one below); terminal
  aldehydes put the C=O collinear with the chain (`CCC=O`). Applied to the
  condensed form, so the derived expanded inherits it: 29 carbonyls fixed
  across 22 molecules (13 acid OH + 16 aldehyde C=O). Ketones keep their 90°
  chain-perpendicular O and esters their bridging geometry. If the mirror side
  is occupied, the offending terminal branch is nudged (bond length kept)
  before the fix is abandoned; blocked fixes are reported.
- **Grey hydrogen bonds.** `molview-59` colours every X–H bond line (C–H,
  O–H, N–H …) with `atomColors2D.H`, matching the grey H labels; previously
  only C–H was greyed.
- **Nitro opens in expanded.** `nitroethane`/`nitropropane_2` expanded drop the
  `N^O2` SUP abbreviation and draw N⁺(–O⁻)(=O) (JSME default); the condensed
  form keeps the school label. Expanded forms carry no S-groups at all.
- **Lossless V2000 I/O (`core-59`).** `fParseMolV2000` keeps the atom property
  tail (mass/charge/parity/H count/valence/mapping), bond stereo, every `M`
  line, the counts line, line endings and the SDF trailer; `fWriteMolV2000`
  re-emits them and remaps `M CHG/ISO/RAD`, `M SAL/SBL` and scales `M SBV`
  label coordinates. All 422 stored molfiles round-trip byte-identically.
- **Generator (`core-59`).** `MOLGEN_CC_LEN 1.17` / `MOLGEN_CH_LEN 0.78`;
  charge-aware H valence (N⁺ 4, O⁺ 3, O⁻ 1); bond-length-preserving terminal
  lean; a full-circle fallback when every sector collides; O–H opposite the
  C–O bond and NH₂ at ±60°.
- **Data pipeline.** `tools/muler-harness/normalize-2d.js` regenerates
  `data_59.js` from the v58 data + the alkane pack and writes
  `2d-upgrade-report.json` (per-form mode, bond stats, atom/bond/charge/
  S-group/chain/overlap invariants). `tools/muler-harness/contact-sheet.js`
  renders the old/new contact sheets for visual review.
- **v58.51 quiz prompts + orchid quiz styling ported.** Rebased the fork on
  v58.51: prompts are one `div.scQuizPrompt` wrapper in `#nameAnalysisExplain`
  (`fMulerQuizPromptEl`), the idle start prompt adds `.scQuizStartPrompt`,
  repeated calls replace instead of stacking, `fToggleAtomSelect` re-asserts or
  drops the prompt (`fMulerQuizDropPrompt`), and authoring `Go` shows the idle
  prompt while picking (`pending3D` cancelled). The v58 CSS comes along:
  `--veryLightOrchid`, orchid `.quizTodo` / `.quizTodo.selected` /
  `.scQuizTag.selected` / `.is-start` and the shared `.scQuizPrompt` +
  `.scQuizStartPrompt` skin. Asset refs moved to `?v=59.01` (now `?v=59.51`).
- **Rule grouping bullet removed (v59.02).** The `.groupingMode` selector now
  offers Όλα τα μόρια / Χημικές Τάξεις / Ομόλογες Σειρές only. The `rule` mode
  itself is kept intact: `moleculeGroupingMode === "rule"`, the `ruleExamples`
  data, the rule-theory panel (`#ruleTheory`) and `?grouping=rule` still work
  (no UI control; URL/programmatic entry renders the rule groups).
- **Header/footer logo links (v59.03).** The MolWave lockup in the app header
  and in the credits footer now links to `index.html` (home). `homeLink` is a
  new GR/EN string (Αρχική σελίδα / Home); the anchor is un-underlined and
  inherits the lockup colour.
- **Quiz steps are settings-only (v59.04).** The author's live solve state no
  longer edits a step or seeds Present: capture starts from every capable
  component (no `capable ? solvedLive` subtraction), every capable drawer tag
  toggles even if solved in free mode, and the derived free complement
  (`capable ? required`) is the only solved-at-entry state. `preSolved` is no
  longer written on Add/Update and legacy `preSolved` is ignored at apply;
  Start-component options are required + capable. Step-scoped progress keys
  keep the same molecule independent across steps/representations. The probe
  contract was rewritten for this.
- **Selection highlight follows the quiz accent (v59.05).** The 2D atom/bond
  selection fill uses `--orchidLight` (`#ecace4`) so labels stay readable,
  while the 3D atom tint/halos keep the stronger `--orchidDefault`
  (`#dc6acf`). The hover ring/bond sweep and the pick-order numbers use
  `--orchidDark` (`#b62ba6`); the 2D number outline is white for contrast.
  The tones are resolved once from the stylesheet into `MULER_SELECT_FILL`,
  `MULER_SELECT_3D_FILL` and `MULER_SELECT_HOVER` (`MULER_SELECT_CYAN` stays as
  the legacy 2D alias); the JSME palette slot and the JSmol `X`+hex colour
  derive from them, so the selection reads as the same family as the quiz
  boxes/tags. Verified: `probe-final`, `probe-coverage56` and
  `probe-compact-main` green; visual pass on the 2D picks/numbering (white
  outline), the hover ring and the 3D tint (3D keeps `--orchidDefault`).
- **Authoring/selection polish (v59.06).** Opening a collapsed scenario step
  now previews it through the same path as the row's Go button (closing the
  row and editing controls never re-apply the stored step). The authoring
  handle uses the new `presentationLine` icon
  (`imgs/presentation-line-svgrepo-com.svg`, inlined in `ui-icons.js`,
  `currentColor`) and is 40px wide. In condensed/expanded 2D the bond hover is
  trimmed at the label boxes (plus the stroke half-width), so it no longer
  runs across the text; skeletal/zigzag and 3D keep the full-length hover.
  Verified: `probe-scenario-quiz`, `probe-final` and `probe-coverage56` green.
- **Docs consolidated (docs-only).** Added `docs/README.md` as the current-doc
  index and `docs/archive/README.md` for historical material. Moved superseded
  plans, session handoffs, reviews, thesis notes and the import procedure to
  `docs/archive/`; split pre-v54 session notes to
  `docs/archive/SESSION-NOTES-pre-v54.md`; removed the obsolete OpenCode
  migration notes and stale v45 flowcharts. Updated README/AGENTS links and
  refreshed the English teacher guide for v59. No code change.
- **Mobile scenario layout (v59.07).** The authoring tab height is content-
  driven (`auto`; 128px on desktop) and becomes icon-only on screens ?700px
  wide or ?520px tall: 20px icon, 56px minimum height, localized
  `aria-label`. The pinned authoring bar caps at `100vw` (was 480px); the
  unpinned bar caps at `calc(100vw - 40px)` so its handle stays on-screen.
  Measured at 360/390/430px: bar equals viewport width, panel fits, no
  horizontal overflow. The credits footer subtitle accent uses a dedicated
  vibrant-green token.
- **Portrait menu header (v59.08).** At ?768px portrait the menu title text
  is hidden and the authoring pick checkbox plus the collapse button form one
  centered group (picker first). Both are position-static, so the hamburger
  no longer jumps to the right edge or sits under the fixed scenario tab; the
  picker stays usable. The collapsed state keeps the picker hidden and
  centers the hamburger.
- **Mobile authoring refinements (v59.09).** Portrait authoring is now an
  in-flow accordion above the footer: the title row is always visible and
  starts collapsed, the scenario tab and close button are hidden, pinning is
  disabled, and the title/New/Import controls expand the panel. The collapse
  toggle uses the shared minimize/maximize icon. `#scenarioPanels` uses 5px
  side padding, and the molecule menu list caps at 210px. The dev/WIP notice is
  hidden by default and appears only during New/Edit molecule drafts; entering
  a draft also collapses the menu (previous state restored on teardown).
  Verified: `probe-scenario-quiz` and `probe-final` green; mobile authoring
  checked at 360/390/430px.
- **Native viewer/menu controls (v59.10).** The 2D representation row and
  3D controls now use native radios, checkboxes and a native style select
  (28px rows, was 36). Menu grouping is a native fieldset/radio group. Existing
  IDs/classes stay as compatibility hooks for scenarios and probes. The 3D
  style select replaces the custom dropdown; EN labels and scenario control
  sync were updated. Verified: `probe-final`, `probe-mode-quiz` and
  `probe-scenario-quiz` green; headless mode/zigzag/3D flag checks pass.
- **Viewer icon controls (v59.11).** The 3D style select is replaced by an
  icon dropdown in the 3D tool cluster: owner-drawn ball-and-stick, space-fill
  and sticks icons (`ui-icons.js` `visBall`/`visSpace`/`visSticks`), a
  current-style trigger, and an icon+label radio menu that opens above the
  tools. `vis3D` remains the source of truth; scenario apply syncs the trigger
  via `fSyncStyle3DUI()`. The 2D representation radios get the same treatment
  in `#view2DTools` with owner-drawn condensed/expanded/skeletal icons
  (`viewCondensed`/`viewExpanded`/`viewSkeletal`); the `.mode2DOption` labels
  and radios stay as the menu rows, so `fUpdateDiagr2DButton()`, scenario sync
  and the probes keep their hooks (`condensedZigZag` shows the skeletal icon).
  The CHₙ toggle is now an icon tool in the 2D cluster, left of the
  representation picker, hidden unless skeletal is active and reusing the
  condensed icon (`viewCondensed`). The 3D hydrogens
  and atom-symbols checkboxes are now icon-only toggles in the 3D tool cluster,
  styled like the rotate button (`hydrogens3D` / `atomSymbols` owner icons) and
  keeping the native checkboxes, keyboard focus and aria labels. Icon state is
  colour-only — unchecked `--lightBlue`, checked `--darkBlue`, no background —
  with a `--veryLightBlue` background only on hover. The rotate toggle follows
  the same colour-only model (off light blue, latched dark blue, hover
  background only). Boot re-asserts both states
  (`fSyncToolToggleUI`) so browser form restoration cannot leave atom symbols
  unchecked. Removes the wide native select/radio rows and the now-empty
  `#radio2DMode`/`#controls3D` bars; the tool clusters are overlays inside
  `#jsmeNomeclatureDIV` and `#view3DHost` (no overflow at a 288px viewer).
  A 1px `--lightBlue` divider (`#viewerSplit`) appears only when both viewers
  are visible; the inner host corners square while it is shown. The 3D host
  makes `.JmolContainer` a stacking context so its canvas cannot intercept
  clicks on the overlay. Probe selectors now use
  `#view2DTools .mode2DOption`. Verified: `probe-final`, `probe-mode-quiz`,
  `probe-quiz` and `probe-scenario-quiz` green; headless 1280/768/360 checks
  for selection, icons, EN/GR labels, keyboard/escape/click-outside,
  hidden-label probe clicks, menu geometry inside the hosts, divider
  both/single-viewer states, the hydrogens/atom toggles/focus and CHₙ
  visibility/selection.
- **3D sticks labels (v59.12).** Sticks mode keeps the element labels visible:
  the atom spheres stay `translucent 1.0` (invisible) so JSmol places each
  label plane on the sphere surface instead of inside the wireframe tube, while
  bonds stay `translucent 0.0` so the tubes render. The style is applied inside
  the 3D load script after `script spt/init-3-59.spt` (so the init style can
  never repaint over it), and the veil is re-asserted after every atom/bond
  color reset — `fClearHighlights`, `fMulerSelectClear3DPaint`,
  `fMulerSelectPush3D`, and the branch/chain/FG/multi-bond/single-bond 3D
  highlight painters. `spt/init-3-59.spt` also sets `zshade ON` / `zShadePower 1`,
  the 26 % / 0.15 base and opaque atoms. Verified: `node --check`; owner visual
  pass in sticks mode (molecule switch, picking on/off, name and bond
  highlights). No probes run for this UI-layer batch. The sphere surface was
  later raised from 40 % to 70 % (see the post-v59.14 tweaks below).
- **Draggable viewer split (v59.13).** The 2D/3D divider can be dragged to
  redistribute the existing combined viewer height; the total stays governed
  by the viewer-height settings. `viewerSplitRatio` is session-only (default
  0.5, clamped 0.2–0.8, never stored in a step), and the 50/50 default keeps
  the historic pixel rounding. The 1px line gains a 14px grab lane, ghost-line
  drag (applets resize on release), double-click/Home reset and Up/Down
  keyboard adjustment; it is hidden in Present and when only one viewer is
  visible. Verified at 1280px: drag 400/400 → 330/470, reset 400/400, keyboard
  416/384, split hidden in single-viewer mode; no page errors. No probes run
  for this layout batch.
- **3D label scaling + per-molecule zoom (v59.14).** Atom-symbol labels are
  built at `zoom 100` and the camera is restored in the same script, so label
  sizing is correct at any author zoom. Molecule-load calls pass the new
  molecule's own restore command (`moveto`, `initialZoom3D`, or the init
  `zoomto 0.0 out`) instead of reading the previous zoom; a load can no longer
  inherit the previous molecule's scale. Same-molecule toggles still preserve
  the live zoom. `spt/init-3-59.spt` sets `fontscaling TRUE`. Verified live:
  ethane at 150 → butane opens at its init 50; atom labels off/on at 150 keeps
  150; no page errors.
- **Post-v59.14 visual tweaks (unversioned commits).** Sticks sphere surface
  raised 40 % → 70 % (`fMolVis3DScript`), 3D label font 18 → 24
  (`spt/init-3-59.spt`), and the open `#viewerSettingsPanel` gets
  `z-index:120` so it stays above the viewer overlays. No asset-ref bump.
- **Empty authoring page title (v59.15).** Exiting Present clears `#pageTitle`
  instead of restoring the stashed app title: the non-present branch of
  `fScenarioFillStepPanel()` always writes an empty node, so every authoring
  path (Exit, Go, step re-apply) leaves no page heading and the CSS
  `#pageTitle:empty` rule hides the node again. Present still writes each
  step's title. Verified headless: empty title on load, step title in Present,
  empty after Exit; no page errors. No probes run for this UI-chrome fix.
- **Split/draft 3D fixes (v59.16).** The draggable divider's grab lane no
  longer sits above the 2D tool cluster (`z-index:50` vs the tools' 60), and
  its aria label is localized (`viewerSplit`: “Αλλαγή ύψους viewers” /
  “Resize viewers”). Draft 3D previews now use the draft SDF's init fit
  (`zoomto 0.0 out`) instead of borrowing `selectedMol`'s framing. Stale
  comments around the v59.15 title and the boot title stash were corrected.
  Verified: `node --check`; `probe-final` and `probe-scenario-quiz` green; EN
  aria label, split lane z-order and draft restore checks; no page errors.
- **7 Anastasia molecules (v59.17).** Student draft bundle
  (`mols/new-mols-molwave/MULERMOC_custom_20251125_7mols_data.js`, author Α.Θ.)
  converted to built-in shape: `methyl_3_hexane`, `ethyl_4_heptane`,
  `methyl_2_propane` (fills the C4 branched gap — isobutane), the advanced
  C14 `isopropyl_5_trimethyl_2_3_7_octane`, `ethyl_2_butene_1` (positional
  isomer of stored `methyl_3_butene_1`, not a duplicate), `methyl_2_butene_1`,
  and the school-rule enyne `propyl_3_hexen_1_yn_4` (hex-with-both-bonds
  parent; the OpenClatura hept-yne PIN reading stays an alias, never displayed
  truth — Greek has no PIN). Each record: school-rule main chains in numbering
  order, condensed linearized to the 1.17 frame, expanded derived (heavy
  order/coords preserved, H valence-complete at 0.78), skeletal from
  `fZigzagMol`, SDFs filed under `mols/nomeclature-moc2/`, 3D chains mapped by
  heavy-graph isomorphism. No formula/name dupes against the 147 by
  normalized-SMILES + CID check. Menu picks them up automatically
  (carbon-count order, last in band); flat-list positions 69/98/116/127/139/
  140/154. Verified: generation-time audit 7/7 clean (bonds ±3%, H counts,
  order identity, SDF match), `node --check`, VM load 154/154 registries with
  0 orphans; `?v=59.17`. Owner verifies live.
- **Skeletal zigzag branches (v59.18).** `fZigzagMol` laid branch
continuations straight, so multi-bond branches (ethyl/propyl/isopropyl legs)
rendered as single lines in skeletal — with implicit carbons the intermediate
vertices are invisible and uncountable. Branches now zigzag (±60° turns,
120° bond angles, triple bonds kept collinear, occupancy-checked with
mirror-side fallback); the first extra branch keeps its historical +90° so
the isopropyl fork opens to ~150°. Regenerated the 6 affected skeletals only
(4 new + 2 pack ethyls); the 7 methyl-only skeletals regenerate
byte-identical, confirming the change is limited to multi-bond branches.
Condensed/expanded/chains/formulas/3D untouched; `mainChain_Skeletal` order
preserved. Also fixes all future student-draft skeletals (the draft ladder
calls the same function live). Verified: `node --check`, regenerated-audit
clean (bonds ±3%, closest non-bonded approach 0.86 Å), `?v=59.18`. Owner
eyeballs #139/#140/#154.
- **Sticky 3D highlight freshness (v59.19).** With a selected component,
  switching molecules painted the *previous* molecule's atom indices onto the
  new 3D model: the sticky repaint runs synchronously while the 3D analysis
  refreshes async (fetch → parse → calc), and nothing repainted once fresh
  (the 2D path was immune — synchronous analysis — and had already gotten the
  analogous ghost-preselected fix). New `__muler3DAnalysisMol` key (reset in
  `fInitProps`, set after every successful parse): the seven classic 3D
  painters bail while stale, and a fetch-completion flush
  (`fMulerSticky3DFlush`) repaints from fresh globals — skipped in Present
  (the scenario layer owns the paint via `fScenarioOn3DParsed`) and when
  nothing is selected. Verified: `node --check`, `git diff --check`;
  `?v=59.19`. Owner verifies live (sticky chain A→B, rapid A→B→A).
- **Echo fontscaling dance (v59.20).** 3D numbering echoes (and pick-sequence
  echoes) baked the live zoom into their base size — tiny numbers after a
  large-zoom definition — while atom labels were fixed in v59.14 by building
  them at zoom 100. Per the JSmol doc, echo scripts now wrap the definition:
  `set fontscaling OFF` first (absolute size), `ON` after (scale from that
  base), so numbers track zoom like the labels. Labels keep their zoom-100
  patch (OFF/ON moves nothing on that path: labels set no size on toggle).
  Verified: `node --check`, `git diff --check`; `?v=59.20`. Owner verifies
  live (numbering size across zooms, moveto steps, PNG caption unchanged).
  *Superseded by v59.21 — an echo defined while scaling is OFF never rescales
  again, so the numbers froze at a fixed size.*
- **Echo zoom bake (v59.21).** Echoes now get the labels' treatment instead
  of the OFF/ON dance: `fMulerEchoZoomWrap()` reads the live zoom, defines the
  echoes at `zoom 100` with scaling on, and restores the camera in the same
  script (one repaint, no flash, present framing intact). Applied to
  `fShowNumber3D` (numbering, animated + sync paths) and `fMulerSelectSeq3D`
  (pick-sequence numbers). Measured in the live applet before/after: an echo
  defined at zoom 100 keeps scaling with the view (box 28 px → 61 px between
  zoom 100 and 150), one defined with scaling off stays 28 px at every zoom;
  after the change the numbering echoes carry the neutral zoom-100 bake factor
  while the applet remains at the author's zoom. Verified: `node --check`,
  `git diff --check`; `?v=59.21`; live screenshots at zoom 30/50/150 show the
  numbers tracking the labels. Owner confirms correct.
- **Branch triple bonds stay linear (v59.22).** `fZigzagMol` forced only the
  bond *entering* a branch triple bond straight, so the bond *leaving* it took
  the ±60° zigzag turn and bent the alkyne at the far sp carbon (measured
  180° / 120° on a branch `–CH₂–C≡C–CH₃`). Queue items now carry `pt`
  (incoming bond was triple) and the first-child rule is
  `kids === 0 && (bo(...) === 3 || it.pt)`, matching the chain walk's
  `oPrev === 3 || prevTriple`: both sp carbons keep 180° in the chain and in a
  branch, while the sp³ neighbours keep their 120° kink. Asserted (synthetic
  branch alkyne, branch nitrile, chain alkyne) and the six `fZigzagMol`-built
  alkane skeletals regenerate byte-identically; the 148 JSME-derived stored
  skeletals are untouched (their 8 triple-bearing molecules already measured
  180°/180°). Verified: `node --check`, `git diff --check`; `?v=59.22`. Owner-side
  visual check of a branched-alkyne draft.
- **Engine test molecules + decline diagnostics (v59.23).** The engine's 18
  fail-closed scope guards no longer block authoring. `fDeclineNaming()` now
  attaches `mulerDecline` (reason, source call site from the stack, full frame,
  timestamp, a feature audit covering every decline class and an engine-state
  snapshot); `fMolDraftSandboxAnalyse` maps that to
  `{ ok: true, unsupported: true, decline }` (rings and unparseable drawings
  still block), and Submit accepts the structure as an **engine test molecule**:
  warning toast + status line, a preview block with reason / guard / offending
  atoms or groups instead of name rows, no Greek→EN transliteration and no
  oracle auto-verdicts, Accept stores `grName: ""` plus a `naming` block
  (`status/reason/callSite/frame/at/features/snapshot`) in the custom record,
  and the name panel shows a note with a `<details>` diagnostics view when the
  molecule is selected. The 3D gate is bypassed for unsupported test molecules
  (naming work does not need a 3D model); normal molecules keep it. Record
  schema is additive: absent `naming` = normally named, and the update path
  deletes it once the engine learns the case. Generated `MULERMOC_*_data.js`
  headers say `Naming: UNSUPPORTED — <reason>`. Tests can now be handed off as
  JSON: a new title-bar action exports the new custom records as one JSON
  object/bundle (`format: "mulermoc-molecule"`, `schemaVersion: 2`); the legacy
  JS save remains for the current script loader. New GR/EN strings cover the
  diagnostics and JSON export.
  Plan/feedback loop: `docs/new-molecules-upgrade-naming-algorithm.md`.
  Verified: `node --check` all `js/*-59.js`, `git diff --check`, headless
  decline-trace check (reason/callSite/features/snapshot), JSON export shape,
  3D-gate bypass, and `fDetectMolType` checked against S/P/amine graphs (no
  throw, so those reach the decline guard). `probe-final` and
  `probe-scenario-quiz` green; `?v=59.23`; owner verifies the live
  Submit/Accept/save/export/select flow.
- **Common ethers: systematic group labels (v59.24).** The common ether frame
  now honours the Κοινή|Συστηματική (GR) / Traditional|Systematic (EN) toggle
  instead of hiding it: the frame stays `R-O-R'` + αιθέρας, and only the group
  labels switch, e.g. `ισοπροπυλο μεθυλαιθέρας` → `προπαν-2-υλο μεθυλαιθέρας`
  (EN `isopropyl methyl ether` → `propan-2-yl methyl ether`). Each ether arm is
  now a parent chain in its own right: `fGetEtherCommonParts()` returns the
  arm's numbering chain, the O attachment locant and both labels
  (`label/labelSys/labelSysEN`), reusing `GR_SYST_SUBST` / `EN_SYST_SUBST`
  (isopropyl → propan-2-yl, sec-butyl → butan-2-yl, tert-butyl →
  2-methylpropan-2-yl, isobutyl → 2-methylpropyl). Straight-chain arms keep the
  school name, matching the existing substituent-slot convention. Multiplied
  symmetric groups take parens (`δι(προπαν-2-υλο)` / `di(propan-2-yl)`), the
  digit-bearing P-16.3.4(a) analogue already used for substituents. The toggle
  appears only when an arm actually uses a retained name (`hasSysVariant`), so
  diethyl/dimethyl/ethyl methyl ethers are unchanged; box order and ids
  (`comp10/11/12`) stay positional, so quiz targets, highlights and scenario
  captures are unaffected. `fEtherSysLabelEN()` added in `name-en-59`.
  Verified: `node --check`, headless label check (GR+EN: isopropyl_methyl,
  tert_butyl_isopropyl, diethyl, ethyl_methyl — boxes, parent chains, attach
  locants, toggle visibility), `probe-branch-quiz` and `probe-final` green;
  `?v=59.24`. Owner verifies the live look.
- **English di-/bis- multiplying prefixes (v59.25).** P-29.1: `di/tri/tetra`
  multiply **simple** substituents and `bis/tris/tetrakis` multiply **compound**
  ones. New `fIsCompoundSubstEN()` classifies a systematic group as compound
  when its name starts with a locant (`2-methylpropyl`, `2-methylpropan-2-yl`),
  carries a hetero substituent (`chloromethyl`) or already contains a basic
  multiplier (`dimethylamino`); simple groups keep `di` (`propan-2-yl`,
  `butan-2-yl`, and the retained `isopropyl`/`sec-butyl`/`tert-butyl`).
  Applied in `fSystematicSubstSlot` (whole-word, parenthesized and hyphenated
  forms), the common-ether symmetric multiplier (school `di-tert-butyl ether`
  vs systematic `bis(2-methylpropan-2-yl) ether`) and `fENSubstSortKey`
  (P-14.5.1/2: simple groups ignore the multiplier, `di(propan-2-yl)` under
  **p**; compound groups sort under `bis`, under **b**). Fixes the pre-existing
  `di-2-methylpropan-2-yl` output for hyphenated retained names. Greek
  deliberately keeps `δι/τρι/τετρα` + parens for both classes (owner decision),
  so Greek boxes and joined names are byte-identical to v59.24. Verified:
  `node --check`, slot/sort/classifier checks (diisopropyl, di-sec-butyl,
  di-tert-butyl, diisobutyl, both parenthesized forms, dichloromethyl,
  dimethyl, diethyl), end-to-end `fPopulateEngineENFromGreek`,
  `probe-branch-quiz` and `probe-final` green; `?v=59.25`.
  Schema-freeze work continues in `docs/SCHEMA-V3-PLAN.md` (schema.json +
  samples, v3 export, v2 → v3 normalizer, validator skeleton; no runtime naming
  change).
- **Decline-audit semantics + frozen v3 decisions (v59.26).**
  `fNamingFeatureAudit` no longer flags every hetero group as “off chain”: the
  group check now tests each group atom's **host carbon** against the main chain
  (a heteroatom is never a chain atom), flattens nested arrays (ester, nitro),
  and reports `atoms` = host carbons + `heteroAtoms` = group atoms.
  `group-principal` follows the engine's P-41 seniority instead of object
  insertion order. The stored decline block now carries
  `rule: "school-pre2013"` and `engine` from the new `MULER_CORE_VERSION`
  (`core-59`), so a test molecule records which rules produced the trace.
  The v3 decisions were frozen in `docs/SCHEMA-V3-PLAN.md` /
  `docs/MOLECULE-DATA-ROADMAP.md`: human verdicts stored in
  `provenance.verdicts` (never `derived`); `formula` is the menu structural
  label with Hill notation in `derived.molecularFormula`; `oracle` holds
  PubChem/OpenClatura/identity inputs only; `ethers` stores the structure
  without label text; `reference.chains` is the hand-verified baseline while
  `derived.chains` is the engine snapshot (same-engine diff = failure,
  engine-version diff = report + `--bless`); chains/ethers are 1-based carbons
  only; validation is split into a Node structural validator and a Playwright
  naming audit; the menu is the only precomputed runtime projection (names,
  classification, search string, `MuSVG` thumbnails), while naming still runs on
  selection. No runtime naming result changes. Verified: `node --check` all
  `js/*-59.js`, `git diff --check`, and headless `fNamingFeatureAudit` cases
  (on-chain halogen emits no `group-off-chain`; branch halogen/ketone-O/nitro
  report the host carbon; nitro+multi-bond reports `nitro-multibond`;
  `group-principal` follows seniority). `?v=59.26`; no probes per working mode.
- **English C9 stem + mixed-script guard (v59.27, owner report).** A new
  9-carbon molecule produced `4-butyl-2-methylnonνεα-7-yn-2-ol`: `EN_STEM_GR`
  mapped the C9 stem with the two-letter key `εν`, so the slot transliterator
  replaced only the first two letters of the full Greek stem `εννεα` and left
  `νεα` behind. The key is now the full `εννεα` (the map is slot-positional, so
  it never needed to be shortened to avoid the `εν → en` infix). The joined
  English path also gained a fail-closed check: if Greek remains after the
  oracle-delegation attempt, it returns `null` instead of keeping a mixed-script
  name — drafts use the `__draft__` key, which has no oracle entry, so they were
  the visible leak. No stored molecule has a chain ≥ C9 (verified), so the 154
  are byte-identical; only 9-carbon molecules change. Verified headlessly: C9
  slot → `non`, C8/C10 unchanged, the reported molecule → the correct English
  name, an untransliterable stem with no oracle → `null`, and oracle delegation
  still returns the stored systematic name. `?v=59.27`; no probes per working
  mode.
- **Greek C9 elision (v59.28, owner report).** The engine joined the C9 stem
  `εννεα` with the vowel-initial infix verbatim, producing `εννεαάνιο`; the
  correct Greek is `εννεάνιο`. `_joinEuphony()` (core) now drops the stem-final
  alpha before a vowel-initial part, scoped to `εννεα` so `δεκατριάνιο` (iota +
  vowel) and `εννεαδιένιο` (alpha before a consonant) are unchanged. Output:
  `εννεάνιο`, `1-εννεένιο`, while `δεκάνιο`, `δεκατριάνιο` and
  `1,3-εννεαδιένιο` stay as before; the substituted C9 alkyne now elides too.
  Greek only; English (`nonane`) was already correct. No stored molecule has a
  C9 chain, so the corpus is unaffected. Verified with a headless engine run
  (stubbed JSME applet) across nonane, decane, tridecane, non-1-ene,
  non-1-yne, nona-1,3-diene and the substituted C9 alkyne. `?v=59.28`; no
  probes per working mode.
- **Greek ε+ι diaeresis (v59.29, owner report).** The v59.28 elision left the
  yne iota bare (`εννειν`), which reads as the `ει` diphthong. Per the owner's
  rule **ε+ι = εϊ**, the elided stem now takes a diaeresis when the join lands
  on the iota: `εννεϊνόλη`, `1-εννεΐνιο` (tonos kept when the infix carries the
  accent), and the substituted C9 alkyne reads
  `4-βουτυλο-2-μεθυλο-7-εννεϊν-2-όλη`. The alkane (`εννεάνιο`), alkene
  (`1-εννεένιο`), diene (`1,3-εννεαδιένιο`), decane and tridecane are
  unchanged. Greek only; no stored molecule has a C9 chain. Verified with the
  same headless engine run (nonane, nonene, nonyne, nonadiene, decane,
  tridecane and the substituted C9 alkyne). `?v=59.29`; no probes per working
  mode.
- **Chain solve auto-solves the locants (v59.30, owner request).** Solving the
  main chain now marks every capable locant component solved — number locants,
  bond positions, group locants, end numbers and branch locants — so they turn
  white (`.freeComp`, classic style, no tint) and stay interactive (a click
  falls through to the classic highlight/explain path) instead of remaining
  quiz tasks. `fMulerQuizSyncChainLocants()` walks the name boxes, keeps only
  capable locant modes and marks them in the run-state solved map for the
  current molecule/step scope. It runs when the chain is solved
  (`fMulerQuizMarkSolved("compCarbonsCount")`) and at the start of the quiz
  paint, so a chain that is *set solved* (restored entry) syncs too.
  `fScenarioQuizRequiredModes` keeps the v58.33 rule (locants are required
  while the chain is unsolved); once the chain is solved the auto-solve
  removes them from the todo. `fMulerChainSolved()` also honours
  `fMulerQuizIsSolved("compCarbonsCount")` for the current scope, so a chain
  that is set solved no longer redirects a locant click back to the chain.
  Applies in selection mode and Present; authoring stays settings-only (the
  solved map is live state, never written to the step). Verified:
  `probe-scenario-quiz` green (the suite uses ethane, which has no locant
  boxes, so the owner's live check is the acceptance: 2-methylpropane,
  chain+locants, solve the chain → locants white/interactive); `node --check`,
  `git diff --check`. `?v=59.30`.
- **Locant selection UX (v59.31, owner request).** Three rules for selection
  mode, quiz mode and authoring:
  (1) clicking a locant number shows the chain numbering **only** — the 2D/3D
  atom/bond paint is suppressed for locant modes (`compNumber1/2`,
  `compBondPos`, `compEndNumber`, `compSuffixLocants`, branch locants) via
  guards in `fHighlightFG`/`fHighlightFG3D`/`fHighlightMultiBonds(3D)`/
  `fPaintBranchHighlightAtoms`; authoring included.
  (2) clicking a solved (white) name component that carries a locant now also
  shows the numbering and outlines its locant box (`.locantCompanion`, green
  outline) — but only when that locant is also open (solved); the component's
  classic atom/bond highlight stays. In **free authoring** (selection tool
  off) the companion + numbering apply to any name component with a locant,
  with no solved gate; deselecting the component (or switching boxes) clears
  both. Locant clicks get no companion.
  (3) solving a name component in selection/quiz shows numbering only when the
  chain/locants are open (the v59.30 auto-solve makes them open with the
  chain). The post-switch hook in `fExplainNameComp` applies (2)/(3). Verified:
  `probe-scenario-quiz` green (no page errors); `node --check`,
  `git diff --check`; owner live check on 2-methylpropane (click “2-” →
  numbers only; click the solved “μεθυλο” → numbers + atoms/bonds + outlined
  “2-”). `?v=59.31`.
- **Locant companion mapping + numbering colours (v59.32, owner report).**
  Two mapping bugs in `fLocantModeForComponent` fixed: the split second-slot
  branch (`compBranchSub1`, e.g. “ισοπροπυλο” beside an “αιθυλο” slot) had no
  companion box and now maps to `compNumber2`; the second multiple-bond label
  (`compBondType2`, e.g. “-ιν-”) mapped to the *double*-bond locant
  (`compBondPos`) and now maps to `compEndNumber`. Verified on
  `CC/C(C(=O)O)=C(C#CC(C)(C)C(=O)O)/C(C)C`
  (2-αιθυλο-3-ισοπροπυλο-6,6-διμεθυλο-2-επτεν-4-ινοδιικό οξύ): “-ιν-” →
  outlined “-4-”, “ισοπροπυλο” → “-3-”, “διμεθυλο” → “-6,6-”, “-εν-” →
  “-2-”, “αιθυλο” → “2-”. The rendered numbering now uses the locant
  emphasis colours from the companion locant (same dark `#193F8F` /
  light `#9ac1ed` as a locant click) via
  `window.__mulerLocantCompanionMode`, cleared with the companion. A component
  whose locant box does not exist for the current molecule (e.g. an acid
  suffix with no suffix locant) clears any previous selection's numbers instead
  of leaving them on screen.
  Follow-ups from the same report: the number overlay now survives every SVG
  rebuild while a companion is live (`fMulerNumberAid` replays it), so solving
  a component in selection/quiz shows the 2D numbering again instead of only
  the 3D echoes; deselecting under an armed viewer clears the companion (and
  the numbers) before `fExplainNameComp`'s selection-mode guard returns; and
  the functional-group suffix resolves its locant per molecule
  (`fSuffixCompanionMode` + `fPrincipalFGChainLocants`): split locants
  (`comp9loc`), fused suffix locants (“-2-όλη”, sentinel `compSuffix`,
  emphasis only), or the number box that carries the senior FG's locants
  (`compBondPos` / `compEndNumber` / `compNumber1`). Seniority prevents a
  prefix group from linking (3-αμινοβουτανικό οξύ: the acid suffix has no
  locant, so nothing is outlined), while 2-βουτανόλη/2-πεντανόνη outline
  “-2-” and the diol outlines “-1,2-”.
  Verified: headless click-through on the molecule
  above (all five companions + emphasis + suffix clear), suffix click-through
  on 2-βουτανόλη, 2-πεντανόνη, 2-μεθυλο-1,2-προπανοδιόλη, the enynol
  (split `comp9loc`), 3-αμινοβουτανικό οξύ and προπανοδιικό οξύ, plus the
  selection-mode solve/deselect and reward-repaint order (numbers present
  before and after the repaint). `probe-final` and `probe-scenario-quiz`
  green, `node --check`, `git diff --check`. `?v=59.32`.
- **Aligned chain/locant quiz block (v59.33, owner request).** In the drawer’s
  component list (`scQuizReqList`) the main chain and its locants are now one
  block driven by the chain: requiring the chain requires every capable locant,
  deselecting it frees them all (white, `chain-locked` cleared). Locant tags are
  mirrors — clicking one only shows “Η θέση ακολουθεί την κύρια αλυσίδα / The
  locant follows the main chain” and never changes the set. A stored
  locant-only set is repaired by pulling the chain in (drawer render and the
  runtime resolver), so molecule steps no longer carry locant-only quizzes;
  the “keep at least one component” guard still protects a block that is the
  only required set. `fScenarioQuizAlignChainLocants()` is the single
  normalizer, `probe-scenario-quiz` gained a chain-toggle/locant-mirror/legacy
  repair section (pentanone_2) and stays green; `node --check`,
  `git diff --check`. `?v=59.33`.
- **Bond-type companion only on unsaturations (v59.34, owner report).** In
  `CC(C)C(=O)C(C)C` (2,4-διμεθυλο-3-πεντανόνη) clicking “-αν-” outlined “-3-”,
  which is the ketone’s locant. `compBondPos`/`compEndNumber` are shared slots:
  for “en”/“yn” they hold the C=C/C≡C position, in a saturated molecule they
  hold the principal FG locant. `fLocantModeForComponent` now links
  `compBondType` to `compBondPos` only when the molecule has a C=C or C≡C
  (`multiBondsObj.CCd`/`CCt`), and `compBondType2` to `compEndNumber` only on an
  en-yn; the saturated connector returns `null`, so no companion and no
  numbering (the FG suffix keeps its locant through `fSuffixCompanionMode`).
  Verified headlessly: 2,4-διμεθυλο-3-πεντανόνη (“-αν-” → none, “one” → “-3-”,
  “διμεθυλο” → “2,4-”, locant click “3-” → numbers only), 2-πεντανόνη and
  2-βουτανόλη (“-αν-” → none), 2-πεντεν-1-όλη (“en” → “-2-”, “ol” → “-1-”),
  4-πεντιν-2-όνη (“yn” → “-4-”, “one” → “-2-”). `probe-final` and
  `probe-scenario-quiz` green, `node --check`, `git diff --check`. `?v=59.34`.
- **Bond locant resolved from the rendered name (v59.35, owner report).** In the
  Greek layout of `C#CCC(C)=O` (4-πεντιν-2-όνη) the triple-bond locant is
  rendered in `compNumber1` (“4-” = comp0) and `compBondPos` does not exist,
  while the English layout puts it in `compBondPos` — so the fixed
  `compBondType → compBondPos` mapping left “-ιν-” unlinked in Greek.
  New `fBondLocantCompanion(mode)` resolves the companion by chemistry: the
  relevant bond set (DB for the first label, TB for the second — only on an
  en-yn), its chain locants via `bondList` + `fMainChainLocant`, then the
  rendered number box whose digits match, preferring `compBondPos` >
  `compEndNumber` > `compNumber1` > `compNumber2` > branch locants. The
  saturated gate stays (no C=C/C≡C → `null`); a label whose locant the name
  omits (position 1 on a short chain, e.g. προπένιο) has no box and gets no
  companion. Verified headlessly in GR and EN: 4-πεντιν-2-όνη “ιν” → “4-” (GR
  comp0 / EN comp4), 3-πεντεν-1-ίνιο (first label → “3-”, second → “-1-”),
  2-μεθυλο-2-προπενικό οξύ “εν” → the bond “-2-” (not the substituent “2-”),
  2-πεντανόνη/2,4-διμεθυλο-3-πεντανόνη “-αν-” → none, προπενικό οξύ → none.
  Corpus sweep of the resolver on the working tree: 51 C=C / 31 C≡C / 20 en-yn
  molecules all match a rendered locant box. `probe-final` and
  `probe-scenario-quiz` green, `node --check`, `git diff --check`. `?v=59.35`.
- **Default scenario swap (v59.36, owner request).** `scenarios/` now holds a
  single stored scenario, `Το_όνομα_της_κύριας_ανθρακικής_αλυσίδας.scenario.json`
  (9 steps: the naming-component walkthrough, the “Ανακάλυψε το όνομα…”
  propionic-acid quiz, main-chain choice on propane/2-methylpropanoic
  acid/2-methylpropene, and the “Ανακάλυψε την κύρια ανθρακική αλυσίδα”
  2,2-dimethylpropane quiz), and it is the boot default:
  `MuLERMoCScenario.defaultScenarioUrl` points at it, so S1 loads it and S2
  stays the empty card. The previous `Αλκάνια-Αιθάνιο-τεστ.scenario.json` is
  deleted (git history keeps it; `?scenario=` deep links to it now 404).
  Verified headlessly on the served page: S1 title/author/9 steps from the
  file, `fScenarioValidate` returns no warnings, S2 empty; `?present=1` enters
  step 1 and `fScenarioPresentBegin(s1, 2)` shows “2ο Συνθετικό” on butane;
  `node --check`, `git diff --check`. `?v=59.36`.
- **Present pick mode only with a live quiz target (v59.37, owner request).**
  A presentation quiz step used to keep the selection tool (crosshair, hover
  ring, atom/bond picks) on for the whole step, so clicking a **solved**
  component left the canvas pickable while the step still had todos.
  `fMulerSelectPresentBlocked()` now blocks unless a live `MulerQuizTarget`
  exists (or `__mulerStudentArming` is lifting the gate for an arm sequence):
  the solved-component classic view, the idle start prompt and the
  target-less states are non-pickable. The name-box click that creates a
  target runs with the arm lift (manual arms use the same mechanism as the
  `startMode` auto-arm), so todos still arm. `fMulerPresentSyncPickChrome()`
  keeps the `.selecting` crosshair in step with the gate (called from the
  selection repaint, disarm and quiz apply), and the Present apply no longer
  adds `.selecting` unconditionally. Practice targets still pick (they are live
  targets). Verified headlessly: idle → blocked/`.selecting` off; todo arm →
  target + crosshair + picking script on; solve → blocked, script OFF; solved
  component click → classic highlight with no crosshair/picks; legacy
  all-capable step practice arm → picks on; authoring unaffected.
  `node --check`, `git diff --check`. `?v=59.37`.
- **Condensed CHn labels on vertical bonds (v59.38, owner report).** In the
  condensed / condensed-zigzag 2D forms `fAddHydrogens2SVG()` rewrote each
  `C` label into `CHn` and shifted the text 160 units left (backplate 120), so
  the **whole group** stayed centred on the atom; a vertical bond therefore
  pointed between the C and its H. The function now collects the SVG bond
  lines and, for a CH₂/CH₃ label whose touching bonds are **all vertical**
  (`|x1−x2| < 1`), keeps the unshifted JSME text `x` (the C glyph on the bond
  axis) and moves the backplate with it (`+40`, width 600). Horizontal and
  diagonal labels keep the centred look, and mixed-bond branch CH atoms stay
  centred (aligning them would break their horizontal bonds). Heteroatom
  labels are JSME-native and untouched.
  Verified headlessly: 2,2-dimethylpropane and 2-methylpropane vertical CH₃
  text x = atom − 90 (bond axis through the C, backplate at +40), horizontal
  CH₃ unchanged; propane fully unchanged; corpus sweep in condensed over all
  154 molecules (150 vertical CHn labels) → 0 text overlaps, 0 foreign bond
  crossings through the moved backplates; condensed-zigzag spot checks align
  the same way. `probe-final`, `probe-compact-main`, `probe-coverage56` green,
  `node --check`, `git diff --check`. `?v=59.38`.
- **Skeletal CHn labels keep the C on the atom + terminal Hn flip (v59.39,
  owner request).** The CHn toggle on a skeletal molecule switches to
  `condensedZigZag`, whose bonds are diagonal, so the v59.38 all-vertical test
  never fired and the label stayed group-centred (text x − 160): the C glyph sat
  a third of a bond left of the atom. `fAddHydrogens2SVG()` now takes a `keepC`
  path whenever `mode2D === "condensedZigZag"`, a label is on a **terminal
  carbon**, or a condensed label has all-vertical bonds; it keeps the unshifted
  JSME text x, so the C sits on the atom. A terminal carbon (exactly one heavy
  neighbour; double/triple bond lines merged by far-endpoint clustering) whose
  neighbour is to the **right** renders **HₙC** — H first, C on the atom, Hₙ
  away from the bond — in both `condensed` and `condensedZigZag`; other terminal
  labels keep `CHₙ`, and non-terminal condensed labels keep the v59.38
  group-centred look (non-terminal zigzag keeps the C on the atom). The C tspan
  carries `dy="-70"` in the flipped form to cancel the numbered-H subscript
  baseline, and the white backplate is fitted to the text (10-unit margin)
  instead of the old 600-wide plate, so a terminal bond reaches the C. This
  gives the textbook `H₃C–CH₃` condensed form. CH/CH₄ and heteroatoms are
  untouched. Verified headlessly: flipped and non-flipped C centres all 16.8
  units from the atom (the double-bond case straddles the atom at 45.6), plain
  condensed keeps non-terminal horizontal labels at 153.2, and a 14-molecule ×
  2-mode sweep found 0 foreign bond crossings through the fitted backplates.
  `probe-final`, `probe-compact-main`, `probe-coverage56` green, `node --check`,
  `git diff --check`; `?v=59.39`.
- **Present solved-component 3D green (v59.40, owner report).** A solved
  substituent stayed green in 2D but not in 3D in presentation quiz mode. Two
  causes: (1) since v59.37 `fMulerSelectPushState()` treated a Present step with
  no live quiz target as “hide the selection” and erased the 3D atom colours on
  every repaint — the shared colour channel took the component green with it;
  it now erases only when there is actual pick paint (3D selection atoms/bonds)
  and no classic `.selected` display; (2) the SDF load tail (`select all; color
  atoms none`) clears any paint issued before the model finished loading.
  `fMulerPresentSolved3DFlush()` re-asserts the selected solved/classic
  component after the 3D analysis is fresh, and the load script now ends with
  `javascript "fMulerAfter3DLoad()"` so the same flush runs after the queued
  load+init clears (authoring sticky flush + the scenario pending highlight are
  included there too). Verified headlessly: solved substitute
  (dimethyl-2,4-pentanone-3, `compSecondSub1`) → last 3D colour script is the
  green `X79dc6d` set after a forced reload and after a classic solved click;
  `probe-scenario-quiz`, `probe-final`, `probe-compact-main` green,
  `node --check`, `git diff --check`. `?v=59.40`.
- **Docs resync (2026-11-23, docs-only).** Current-tree references were synced
  to v59.10 across `README`, `AGENTS`, `PROJECT-PLAN`/`PROJECT-PLAN-GR`,
  `LAYERS-PLAN`, `didactic-scenario-plan` and the harness README; the EN
  teacher-guide encoding is repaired; the harness README records the v59.04
  settings-only quiz contract. No code change.
- **Verification:** `node --check` clean; 422/422 byte-identical round-trip
  (v59.00 corpus); audit 147 molecules / 0 issues (heavy 1.17 ± 3%, H 0.78 ±
  3%, expanded =
  condensed atom/coordinate/bond-table prefix, chain arrays, charges,
  S-groups, no overlaps, expanded valence-complete);
  `probe-final`, `probe-coverage56`, `probe-fg-quiz`, `probe-compact-main`,
  `probe-explain-all`, `probe-scenario-quiz` green on v59 (run at v59.16);
  the 7 v59.17 molecules passed the same generation-time audit (bonds ±3%,
  H counts, order identity, SDF graph match); visual pass on the
  two owner-reported flipped molecules, the 5 relayouts, the 22 +H molecules
  and the 6 new alkanes.

## [v58] (scenario quiz contract; frozen under v59)

Forked from v57 (`mulermoc-nom-58.html` + `js/*-58.js` + `css/*-58.css` + `jsme-nick-nomeclature-moc2-data_58.js` + `spt/init-3-58.spt` + `zz-test-core58.html`, `?v=58.51`; `ui-icons.js` stays shared). v57 files untouched (frozen). No chemistry changes.

### Scenario authoring (v58 working tree)
- Audit first: step schema vs quiz state, Present-guard inventory, `nameClick=true` chain, step-change vs quiz state, solved sets vs steps, capture requirements, draft interplay, probe surface. Findings note → schema → consolidated contract (see `docs/learning-activities-Plan.md`, Stage 0).
- Quiz steps (owner-reviewed, live-verified): capture rides Add/Update — live target → just-solved answer → shown comp (if resolvable) → main-chain default (if resolvable) → classic; disarmed Update clears with toast; any menu-carrying Add stores a deferred task (`quiz.mol: ""`) from the armed/solved/intent molecule — the quiz follows every picked molecule (pinned-`mol` mismatch stays fail-closed for menu-less steps). Select button stays usable in pick mode. `step.quiz {kind, mode, mol}` + `requireSolution` (default on, drawer checkbox); `is-quiz` badge; Διάδραση row hidden on quiz steps (interaction forced on). Present auto-arms with fresh picks + solved-state cleared (revisits re-quiz); gate holds forward moves only on a live task-mode target; solved steps unlock free exploration (reps pickable, other comps armable as ungraded practice). Quiz intent (`__mulerQuizIntent {mode, mol}`) survives menu-building teardown, mol-guarded; cleared on toggle-off, explicit deselect, reselect, Present entry. 15 Present-blocked pick/arm/paint/hover/Esc guards; menu picks arm deferred quizzes via the menu-pick hook (pure-deferred apply never arms stale). Reselect/resume-Present clears solved sets. Menu picks start blank (leaked mode/box/paint cleared on switch); unsolved picks arm blank-but-live, solved picks show the solved display (green, no re-arm), same-mol re-click stays a retake. Any unsolved component arms (task or ungraded practice); solved components fall through to the classic highlight without killing a live task. Gate holds while the step task is unsolved for the relevant molecule once armed (fail-open when never armed). `fClearHighlights` now resets the component-green records (no ghost repaint); quiz steps capture a clean naming mode and the exact authoring comp state (`quiz.preSolved`), restored as solved display on apply — revisits never re-quiz. Probe `tools/muler-harness/probe-scenario-quiz.js` (+ blank-slate, solved-display return/stay-solved, free practice, disarm-guard, preSolved). `?v=58.7`.

> Superseded later in v58: `Update` keeps an authored task (58.11); the step stores its required set (`quiz.modes`/`modeLabels`) and `preSolved` is scoped (58.11); Esc on a quiz step clears picks instead of exiting Present (58.11); the per-component eye is three-state (58.17).

- Multi-comp steps (`?v=58.8`): quiz done = every `.quizTodo` solved, not just the primary auto-arm mode (`fMulerQuizTodoModes()` = capable − solved − hidden, mirrors paint). Author pre-solved comps get `.freeComp` (normal classic, marker only); auto-arm prefers primary else first todo; gate/task/unlock all use the todo set (fail-open when never armed kept). Non-quiz steps in Present tear down student mode (disarm, picks cleared, select off, debounce cleared, classic repaint) so no tint stall. Post-solve stays unblocked while todos remain (next box arms with blank picks); full-done unlocks free exploration. `node --check` clean.
- Went live 2026-11-18: `index.html` redirect (meta + script + fallback link) → `mulermoc-nom-58.html`; the 15 headless 2D probes retargeted to `-58.html` (`probe-compare55-56.js` stays cross-version by design), harness README describes the v58 live tree. v57 files untouched/frozen. Browser Present matrix remains owner-side.

- Quiz steps hide the drawer's “Εμφάνιση ονομασίας” master (a quiz with hidden naming is unanswerable) and force `show.naming`/`nameClick` on at capture, Update, validate (imported/legacy files coerce silently) and apply; the master can no longer store `false`. `?v=58.9`.
- Drawer rows carry `data-sc-row` (`viewers|naming|quiz|menu-groups`) and every checkbox a `data-sc-role` (`ctl-2D`, `ctl-3D`, `naming`, `name-settings`, `name-click`, `name-eye`, `require-solution`, `menu-group-*`); no ids (drawers repeat per card). `requireSolution` moves out of the name row into its own `.scShowRow.scStepQuizSettings` row (`data-sc-row="quiz"`), rendered only on quiz steps — classic steps show no quiz settings. Probe prefers the roles (text match kept as fallback) and asserts quiz-row presence/absence. `?v=58.10`.
- Review follow-ups (`?v=58.11`, see `docs/REVIEW-V58.md`). H1 was reframed as "invisible rule, not wrong rule" (the all-`.quizTodo` completion is the 58.8 owner decision), so the step now stores its required set: `quiz.modes` + author `modeLabels` (semantic labels, capture language) captured from the step's molecule (deferred menu steps stay per-pick), `fMulerQuizTodoModes(required)` filters gate/tint/auto-arm by it, and the drawer quiz row lists the components (new `data-sc-role="quiz-requirements"` + `quiz-remove`) — a capability change in the engine can no longer re-scope an authored lesson. `Update` no longer destroys or retargets an authored task when the capture had no quiz signal; the quiz row carries an explicit Remove action (the old "disarmed Update clears with toast" flow is retired). Esc on a quiz step now clears picks instead of exiting Present — it used to end the whole lesson mid-quiz (the scenario key handler exits Present; only `<` `>` navigation was guarded). Gate edges: deferred menu steps cannot be left before a molecule is picked (empty todo used to read as "done"); forward jumps (hash edit, `fScenarioGo`, `#step=N`) land on the next step so a gated step cannot be skipped (cold teacher deep links still enter directly via `fScenarioPresentBegin`); the arm debounce is keyed per step and runs after the solved-display branch. Robustness: a missing naming panel returns `null` (unknown) instead of `[]` (completed) and the guard's outer catch fails closed; the todo set is computed once per guard; the solved display repaints the tint classes (`.freeComp` was missing because only the arm/disarm tails painted); `preSolved` stores only the step's modes and is omitted when empty; `quizIntent` is cleared on Present exit and non-quiz teardown; unknown modes warn on import; `prompt` is no longer written; the empty `.freeComp` CSS rule is gone and the badge text/tooltip are localized. Pre-existing 58.8 regression fixed while re-running the suite: the "fresh arm starts blank" reset now applies to student mode only — in authoring it wiped the fragment→anchor normalization, so compacted-label main-chain picks armed empty and the toggle/exact flow drifted (`probe-compact-main` is green again). `probe-scenario-quiz.js` rewritten for the contract (13 sections incl. stored-set narrowing, explicit removal, pre-pick gate, jump clamp, authored pre-solved restore) and green; `probe-quiz`/`probe-final`/`probe-mode-quiz`/`probe-explain-all`/`probe-fg-quiz`/`probe-loc-quiz`/`probe-bond-quiz`/`probe-branch-quiz`/`probe-coverage56`/`probe-smoke56`/`probe-compact-main`/`probe-shift`/`probe-skel-joints` re-run green; `node --check` clean.
- Student-mode 2D hover + 3D picking restored (`?v=58.12`, owner reports). Hover: `fMulerHoverTick` and its `mousemove` binder still carried the pre-student-mode raw `fMulerSelectPresenting()` early returns (the 58.7 student-aware check sat below the tick's raw one and was dead code), so the ring never appeared on a Present quiz step; both now use `fMulerSelectPresentBlocked()` (authoring, passive steps and reps-lock unchanged). 3D picking: the applet's picking mode was written only by the 3D load tail — computed *before* `fScenarioApplyQuiz` arms and while select mode is off after a non-quiz teardown — and by `fMulerSelectSyncRepsLock` on a lock transition, which never happens in Present (Present never locks reps). Quiz steps therefore kept `picking OFF`; the first step often "worked" only by inheriting the authoring-loaded model. `fMulerSelectSync3DPicking` is now idempotent (script-string marker, zero traffic on plain repaints) and is called from the repaint tail, `fMulerQuizDisarm`, and the `jmol_isReady` hook; the 3D load writers record the tail they appended so a reload can't leave the marker stale. Jmol queues scripts, so the post-arm sync runs after the load's `picking OFF` tail (verified live: `show picking` = `atom` on every quiz step, `off` on passive steps; 0 commands on idle repaints). Probe extended with the student hover ring + applet-side picking assertions; `probe-scenario-quiz`/`probe-quiz`/`probe-mode-quiz`/`probe-final`/`probe-compact-main`/`probe-coverage56` green.
- Clearing picks no longer erases the solved 3D green (`?v=58.13`, owner report: empty-space click in 2D cleared the 3D highlight after a component was solved). 3D cyan selection and classic green share the atom-color channel; `fMulerSelectClear()` wiped it unconditionally while armed (the old assumption "green only lives under an armed-but-empty state, never on this path" is false in student mode, where a solved step is exactly armed + no target + green). The 2D viewer kept its component channel, so only 3D went dark. Fix: only wipe when there was 3D pick paint to erase, and re-assert the classic display afterwards through the exact-reward opt-in (`fMulerRestoreClassic3D`: no-op with a live target / no live component paint; `__mulerQuizReward` + `fExplainNameComp`); `fMulerSelectClear3DIfEmpty()` (toggle-to-empty) restores the same way. Armed-quiz clears still wipe cyan with no green. Probe asserts a wipe is followed by the green restore and that a no-pick empty click sends no 3D paint script at all.
- Step-row (`.srow`) architecture rebuilt (`?v=58.14`, owner request). Head is now two explicit rows: a meta rail (drag grip · number · badges · collapse/delete) and a title + actions row; body is `.scStepText` (note toolbar + editor) above `.scStepSettings` (the `data-sc-row` rows). No more absolute corner buttons: the grip, collapse and delete are in flow, the language badge is a normal flex item in `.scStepBadges` (no `left:-8px !important`), and the quiz badge no longer needs an insert-before special case. New stable structural classes (`srowHeadTop`, `srowHeadMain`, `scStepBadges`, `scStepTopSpacer`, `scStepToggles`, `scStepActions`, `scStepText`, `scStepSettings`) let CSS stop depending on child order; the tooltip anchors moved from `.srowHead>button…` to `.scStepActions`/`.scStepToggles`. Icons are assigned by class (the old positional `querySelectorAll("button")` pass would have silently mislabelled buttons after any reorder). Collapse gets `aria-controls`/`aria-expanded`; action/toggle groups get group labels. Drawer behavior unchanged (accordion, drag arming, title commit, Update/Remove/Add); probe asserts the structure + in-flow controls.
- Step-row corners without absolute positioning (`?v=58.15`, owner request). The head is a 3-column grid (`grip | content | toggles`) with the drag handle pinned top-left and the collapse/delete pair top-right, both spanning the two head rows; number/badges and title/actions sit in the middle track. This restores the old corner landmarks while keeping every control in flow — long badge lists or titles can no longer run under the corners, and no reserved-padding math is needed. `.scStepTopSpacer` is gone. Probe asserts the grid display and that the grip/toggles are direct head children. CSS offsets/insets are owner-tweakable (no negative margins shipped).
- Step-row density pass + hardening (`?v=58.16`, owner tweaks): the grip overlays a zero-width left track (small fixed negative margin), the collapse/delete pair keeps a real right track, and the title/actions row spans the full width (`"grip top toggles" / "grip main main"`). This keeps the condensed owner-tuned look while restoring the badge-row guard: a long badge set now wraps instead of sliding under the toggles (the previous `margin-left:-50px` collapsed the toggle track to 0px and made that overlap inevitable). The hidden title label stays; top-rail offsets use padding instead of a content-dependent left margin.
- Component eye is a three-state cycle (`?v=58.17`, owner request): shown → veiled (dash cover, `.comp-hidden`) → removed (`.comp-gone`, `display:none`; the wrap + eye row stay to cycle back). Icons: `eye` / `eyeState` (master-toggle icon) / `eyeOff`; tooltips name the next action (`hideComp` → `removeComp` → `showComp`). State model: `fNameCompState(id)` / `fNameCompInvisible(id)`, stored as `nameHiddenComps` (veiled) + new `nameGoneComps` (removed). Step schema additive `styleName.gone` (capture, validate, apply, Present stash/restore; old files → `[]`). Removed components are skipped everywhere veiled ones are (quiz todo/arm gates, stored-highlight replay, narration, all-visible checks) and are excluded from the quiz todo set; overview rows stay for both. Owner decision 2026-11-19: eyes stay available on quiz steps (teacher aid); hiding/removing a required comp removes it from the todo set — revisit if users report it.
- Explain overview rows follow the eye state (`?v=58.18`, owner request): veiled components keep their row as a dashed chip (class renamed `row-hidden` → `chipHidden`), removed components hide the whole row (`.explainRow.row-hidden { display:none }`). Row scrape/cache unchanged; gone takes precedence when both flags would apply.
- Draft preview author input (`?v=58.19`, owner request): three fields at the bottom of `draftPreview` — Submitted by, Proposed name, Comments (textarea) — i18n GR/EN, values stored on the draft and preserved across preview rebuilds (focus + caret restored). Accept writes `rec.author`/`rec.proposedName`/`rec.authorNote` (trimmed; update path copies them, history entry records author/proposed name); Edit seeds the fields from the source custom record. Generated `MULERMOC_*_data.js` header lists `Submitted by / Proposed name / Comments` (comments indented); the JSON body carries the fields. `.draftAuthorBox` styling added.
- Oracle rows split into parts (`?v=58.20`, owner request): each named `draftOracleRow` now renders the source label in `.draftOCSource` (e.g. “IUPAC (PubChem): ”) and the molecule name in `.draftOCName`; the agreement glyph keeps `.draftOCMark`. Text content keeps the separating spaces; both classes are CSS hooks. Applies to IUPAC (PubChem), Common (PubChem), Systematic and IUPAC (OpenClatura) rows.
- Present spin switch follows the step (`?v=58.21`, owner report): the rotate checkbox was synced before the async spin restore, so a spin step rotated with an unchecked switch. New `fScenarioSyncSpinUi()` runs after the final `rotate3D()` in both branches (delayed moveto and immediate), and the delayed restore now only runs while still presenting (Exit’s exit-step apply can no longer re-spin authoring). The author’s rotate switch is stashed on Present entry and restored on Exit (`authorSettings.rotate` → `rotateFlag` + bar + `rotate3D()`).
- Full-height viewers clamp to the measured column top (`?v=58.22`, owner report): the budget’s magic header/margin constants under-counted the real offset (dev banner, play bar, note card, gaps), so “both viewers + both settings bars at full height” in authoring clipped ~30px off the bottom bar. `fViewerHeights2D3D` now clamps `total` to `viewport − measured viewerCol doc-top − 16px` (clamp-only; `Full`, both-viewer split and phone caps inherit it). Measured: 341 → 326px per viewer in authoring (column bottom 904 < 917), Present 307 each (bottom 903).
- Pinned author bar fits above the footer (`?v=58.23`, owner report): the docked bar (`body.scPinned` → absolute, `bottom:0`, `max-height:none`) stretched over the credits footer (measured bar −31→1342 vs footer top 924), so its lower drawer rows needed page scroll and left the app out of view. New `fScenarioFitAuthorBar()` caps `maxHeight` at `min(footer top, viewport bottom) − bar top − 8px` in document coordinates (scroll-stable, 220px floor); scheduled on build, resize, pin toggle, drawer open/close, authoring toggle, and a footer `ResizeObserver`. Unpinned keeps the CSS 85vh/fixed-top sizing (inline cap cleared). Measured: pinned bottom 853 on an 861px viewport; footer raised above the fold → cap 559 / bottom 559 (8px gap); unpinned unchanged.
- Pinned footer fills the page width (`?v=58.24`, owner follow-up): the credits strip kept the 480px bar reservation and left a white band under the capped bar. `body.scPinned #creditsUs` is now full width (`margin-right:0`); the fitter closes the gap when footer-limited (`gap 0`, seam 0px) and keeps 8px when viewport-limited. Measured: credits width = footer width (1905px); footer-limited bar bottom 624 = footer top 624; viewport-limited bottom 909.
- Pinned bar merges into the footer (`?v=58.25`, owner follow-up, after the decorative-bridge attempt was rejected): the fitter adds 10px only when footer-limited, so the bar’s own 10px bottom border overlaps into the footer and the seam disappears. Viewport-limited keeps the 8px gap (no overshoot past the viewport). Measured at 1100×640: footer-limited bar bottom 477 vs footer top 467 (10px merge, screenshot clean); viewport-limited bottom 632 / 8px gap; restore returns to the viewport cap. Scroll detection hardened (body/documentElement/scrollingElement) so a refit while scrolled stays correct.
- Menu-groups drawer row joins the shared show-row (`?v=58.26`, owner request): `.scMenuGroupsRow` now also carries `.scShowRow`, so the last settings row gets the same dotted bottom separator/padding as the viewers/name/quiz rows (its nowrap single-line layout is kept by the later `.scMenuGroupsRow` rule). Markup-only; no schema or behaviour change.
- Quiz row moves below the menu-groups row (`?v=58.27`, owner request): in `.scStepSettings` the render order is now viewers → naming → menu groups → quiz. The quiz block is appended after the menu-groups block; on classic steps (no quiz row) the menu row remains last. DOM order only — conditions, state and the `data-sc-row`/`data-sc-role` probe surface are unchanged.
- Step-row settings polish + hardening (`?v=58.28`): `.scShowRow` gets the dotted bottom separator (last settings row suppressed), the menu-groups row joins the shared row class, the `.scStepSettings` top rule is retired, and the eye glyph is normalized to 14px (the 18px `eyeState` no longer makes the veiled button larger; `.nameCompContainer` aligns wraps to the top so a removed comp's eye row lines up). Draft file headers now neutralize `*/` in Submitted by / Proposed name / Comments (and names/source fields) so a generated `MULERMOC_*_data.js` can never be broken by user text. Docs synced to 58.28 (README, plans, reviews, harness), and the pinned-footer CSS comment is a valid block comment again.
- Settings rows get section titles (`?v=58.29`, owner request): every `.scShowRow` in the step drawer starts with a `span.scRowTitle` — Viewers, Naming, Menu, Quiz (new i18n keys `rowViewers`/`rowNaming`/`rowMenu`/`rowQuiz`; “Viewers” is identical in GR/EN). The menu row's old `scMenuGroupsTitle` label is replaced by the `Menu` title (`menuGroupsTitle` retired), and the shared title style (Roboto Condensed, 0.72rem, bold, dark blue, nowrap) sits beside the existing row separator rules. Drawer-only; no schema, behaviour or probe-hook changes.

- Locant re-click keeps the chain-first quiz (`?v=58.30`, owner report): clicking a number-locant box while the main chain is unsolved redirected to the chain quiz on the first click, but a second click hit the same-box deselect (the chain box was selected by the redirect), disarmed the task and fell through to a classic locant selection with no target. `fMulerQuizArmForBox` now records the clicked box and only applies the same-box deselect when that box is the armed target; a locant re-click re-asserts the chain quiz (target, prompt, chain-box selection kept, `__mulerQuizReturnTo` preserved) until the chain is solved. Probe `probe-loc-quiz` adds a re-click/re-arm assertion before the chain solve.
- Quiz component editor (`?v=58.31`, owner request): the quiz row is always rendered — classic steps get **Enable quiz** (seeds all capable comps); quiz steps show the **Συνθετικά κουίζ / Quiz components** collapsible header (count `selected/total`, session open state) over one tag per name component (`data-sc-role="quiz-mode-<mode>"`). Selected tags = required (`quiz.modes`); unselected capable tags = pre-solved. Tags write `quiz.modes`/`modeLabels` directly (no solve-first), keep name order, block emptying the set, mark hidden/atom-less modes incapable, and keep stored orphans removable. Enable requires the step's own molecule to be loaded (toast otherwise); a step showing another molecule lists its stored tags only. Present derives the free set as `capable − required`: those comps are marked solved, get `.freeComp`, click classic, and never gate; `fMulerQuizPaintSolved` marks non-required capable comps freeComp. `Update` keeps the drawer-authored set (capture refreshes primary mode / baseline only). Retired the `quizRequires` label (“Απαιτούνται”) — the gate keeps its own “Απαίτηση λύσης κουίζ για συνέχεια”. Probe: tag list/selected count, header name, toggle off/on, Update keeps the set, collapse/expand, and freeComp vs quizTodo in Present.
- Quiz editor polish (`?v=58.32`, owner follow-ups): tag clicks update in place (classes, aria, tooltips, count, badge tooltip; no list rebuild) so the step row stays expanded and the drawer keeps its scroll. Solved components render as **free** tags (selected = required AND unsolved); clicking a solved tag only explains the state. Capture subtracts authoring-solved comps from `quiz.modes` (solved → free; primary kept when everything was solved), and a just-solved capture refreshes an existing step's set while tag edits remain authoritative otherwise; the primary mode is forced into the final set. The component list starts collapsed; the session flag remembers the author's toggle.
- Chain rule for locants (`?v=58.33`, owner report): a number-locant comp may be free only when `compCarbonsCount` is free. Locant tags are detected from the box text (digit-leading; static fallback for stored-only tags) and, while the chain is a required task, are forced selected + `chain-locked` (click only toasts “Η θέση απαιτεί την κύρια αλυσίδα στο κουίζ”); re-selecting the chain re-adds its locants and any tag write persists them. Runtime enforcement in `fScenarioQuizRequiredModes` unions capable locant modes when the chain is required and unsolved, so legacy chain-only steps tint/gate the locants (never `.freeComp`); `fScenarioApplyQuiz` free-marking uses the same effective set.
- Quiz master checkbox (`?v=58.34`, owner request): the Remove button (and the separate Enable button) are gone. One `.sshow` checkbox `data-sc-role="quiz-enabled"` controls quiz existence — checked seeds all capable comps (with the chain rule), unchecked clears `quiz`/`requireSolution` and returns the step to classic; row title “Κουίζ”, tags/gate only while checked. `.scQuizRemove`/`.scQuizEnable` CSS and their lang keys retired; probe section 3 toggles the checkbox instead of clicking Remove.
- Master checkbox keeps the row open (`?v=58.35`, owner follow-up): checking/unchecking rebuilds the row structure (classic ↔ quiz), so the toggle now records the step row's expanded state and index, re-expands the rebuilt row (collapse icon + aria) after the render. Tag clicks already update in place.
- Quiz checkbox works after Go (`?v=58.36`, owner report): the same-molecule guard was captured at drawer render, so a row rendered before the author pressed Go kept a stale “open the step first” toast even with the molecule loaded. The guard now compares `selectedMol` with the step molecule inside the onchange; the enable render then builds tags from the loaded molecule. Probe section 15 (two-molecule scenario + Go + checkbox) added.
- Menu quizzes (`?v=58.37`, owner decision): menu-carrying quizzes are deferred all-capable tasks — each picked molecule must solve every capable component (minus its authored `preSolved` tuning) to pass the gate. The drawer keeps the master + gate checkboxes but replaces name tags with a read-only **quiz-types** list (main chain, locants, bond type/position, FG suffix/group locants, branches, substituents) plus a hint and per-molecule pre-solved counts; enabling a menu step stores `quiz {mode:"compCarbonsCount", mol:""}` with no `modes`. Runtime: `fScenarioQuizRequiredModes` returns null for deferred tasks (all capable), `fScenarioApplyQuiz` skips the free complement for them, paint/todo/gate stay all-capable; capture now records `preSolved` for every menu-carrying subset molecule (molecule+menu included), so hand-solved exemptions work per molecule. Probe section 16 (drawer types + pick + all-todo + gate) added.
- Switchable menu quiz types (`?v=58.38`, owner request): the type chips are now toggle buttons (`data-sc-role="quiz-type-<key>"`, selected/free/`chain-locked`) persisting `quiz.types` in place. Required set for a picked molecule = capable comps whose type is selected (absent types = legacy all-capable); unselected types are marked pre-solved/free for every picked molecule. Main chain + locants obey the chain rule at type level (locant locked while mainChain selected; freeing the chain also frees locants). New `fScenarioQuizModeType`/`fScenarioQuizModesForTypes`; enable seeds all types, capture keeps them, validation sanitizes the keys. Probe section 16 extends to a type-off free check.
- Quiz step independence + menu-type semantics (`?v=58.39`, review follow-ups): scenario solved state is keyed by `scenario:<id>#<step>|molecule`, so a comp solved or freed in one step cannot satisfy another step (same-step revisits keep progress); authoring capture uses the row scope with a molecule fallback. Menu type subsets now distinguish absent (`legacy all-capable`), non-empty (filtered), and empty/no-capable (empty task → gate passes, never all-capable). Zero-type drawer cascades are blocked; validation warns on invalid/empty types; `Update` preserves the authored `quiz.types` and `preSolved`. Chain-locked menu types now include `bondPos` and `groupLocants`, and the runtime locant union uses the same type map. A required tag that becomes hidden/atom-less stays removable (`quizTagRemoveTip`); a just-solved capture stores the solved baseline for the remaining task. A menu-less molecule quiz now stores `quiz.mol` on enable (legacy missing `mol` is inferred at render/validation), so its editor keeps the real name tags; any menu-carrying step (even with a selected molecule) is treated as a menu quiz (deferred when enabled) and keeps the component-type chips. Probes 17–22 cover two-step independence, no-capable menu types, zero-type cascade, Update type preservation, hidden-tag removal, and the molecule-tags/menu-types split; `probe-scenario-quiz`, `probe-loc-quiz`, `probe-final`, `probe-explain-all` and `probe-coverage56` are green. `node --check` clean.
- Pinned authoring footer + presentation chrome (`?v=58.40`, owner decision): in pinned authoring `#authorLayout` receives a measured min-height (`viewport height − author top + 1px`) so the credits footer starts at/below the viewport bottom regardless of the scenario drawer state; the app keeps its natural height and the extra area is white space. The min-height is recomputed on pin/unpin, resize, title/dev-notice height changes, and cleared when unpinned; the bar fitter then caps at the viewport (8px gap). Presentation keeps the header (navigation + Exit) but hides the credits footer (`#pageContainer.presenting > footer { display:none }`); Exit restores it. `?v=58.39` → `?v=58.40`. Layout checks at 1400×900 and 1100×640 (drawer open/closed, presentation/exit) green.
- Shared viewport tooltip layer (`?v=58.41`, owner request): every `[data-tooltip]` now uses one fixed `#mulerTipLayer` on `<body>` (`js/mulermoc-nom-tooltip-58.js`), so bubbles cannot be clipped by the scenario drawer/panel/bar overflow. It flips above/below, clamps to the viewport, wraps long text, follows the shared navy skin, hides on scroll/resize/leave/pointerdown/Escape, and supports focus. Pseudo-element tooltips are suppressed while the layer is active and remain as the no-JS fallback. Fixes the quiz tag/type-chip and last-row show-toggle clips. `?v=58.40` → `?v=58.41`. Headless checks at 1500×900 and 1100×640 green.
- New step opens and reveals (`?v=58.42`, owner request): after Add, the new last row is expanded (collapse icon + aria updated) and the drawer scrolls only as far as needed to show it; tall rows align their head to the scrollport, mostly-visible rows do not jump, and the old unconditional scroll-to-bottom is gone. Checks run after rAF and after the 280ms row transition. `?v=58.41` → `?v=58.42`.
- Two-state viewer-height controls (`?v=58.43`, owner request): the redundant `#viewerMaxHeightCheck` / `#viewerBothHeightCheck` Auto/Manual checkboxes are removed from Ρυθμίσεις. Each row is now label + `Full` button (in the checkbox slot, before the slider) + slider + px readout. The slider is disabled while Full is active and enabled for a specific height; the px readout is hidden in Full and shows `Npx` only when the slider is active. No `Full`/`Auto` text. Moving the enabled slider stores that specific height (Full turns off); clicking Full returns to the responsive height. The range input gets a flat skin (no thumb shadow, no track border). Legacy `null`/Auto values still load, show their computed height and store a number on the first slider move; the internal null fallback is unchanged for old scenario files. The readout resyncs on resize while the panel is open. No schema change (`full` and px values unchanged). `?v=58.42` → `?v=58.43`. Headless checks at 1400×900 and 1100×640 green (initial Full, slider→specific, Full click, legacy null, step apply/capture).
- Explicit quiz start + no Present auto-arm (`?v=58.44`, owner request): the drawer quiz row adds a `Start component` select (None by default; options = required comps) and marks the chosen tag `.is-start`. Present no longer arms the first/primary required comp: it arms only the stored `quiz.startMode` when still required/capable, else stays idle and shows `.scQuizStartPrompt` (“Select a component to solve the quiz”) in `#nameAnalysisExplain` until the student picks one. The nav gate holds on the authored required set even before the first arm (fail-open only when the task is unresolvable). Select mode alone no longer creates a quiz on Add/Update; the master checkbox or an armed/solved capture is the explicit signal. `Update` preserves `startMode`, and removing the start comp from the required tags clears it. Also repairs a deferred quiz marker (`quiz.mol:""`) left on a menu-less molecule step (load/render/Update/apply): it is pinned to `selectedMol`, the menu-only `types` are dropped, and capable modes are materialized when the molecule is live. The drawer's menu-vs-name-tag choice now uses the step shape (`selectedMol`/`menuSubset`) exactly like the master checkbox, never `quiz.mol`, so a molecule step cannot fall back to type chips after another step is added. No schema break (`startMode` additive; old steps start idle). `?v=58.43` → `?v=58.44`. `probe-scenario-quiz` updated for the new contract and green.
- Cache-busted asset refs (`?v=58.45`, fix): the 58.44 fixes (start select, idle prompt, pin repair, step-shape menu/name decision) were edited while the HTML still referenced `?v=58.44`, so a browser could keep the earlier 58.44 JS — which already had `fScenarioQuizPinMolecule` but still used the old `quiz.mol` type-chip decision. Every asset ref is bumped to `?v=58.45` to force a fresh fetch. No behavior change beyond loading the current 58.44 code. Hard reload once.
- Real quiz component labels (`?v=58.46`, owner report): non-live steps were showing `scQuizTag` text such as “main chain / bond type / functional group” because `quiz.modeLabels` stored the generic mode/type names. New `fScenarioQuizModeLabelsFor()` stores the live name-box text (eth/an/ol…) when the step molecule is live, keeps a per-molecule label cache, and falls back to old labels/type names only when nothing else exists. Used by capture, the master checkbox, tag toggles, the pin repair, Update and the drawer render refresh, so stored/orphan tags show real component fragments. Existing steps self-heal after one Go/render (or a recheck while the step is live). No schema change (`modeLabels` is still a string array). `?v=58.45` → `?v=58.46`. `probe-scenario-quiz` extended with the real-label assertions and green.
- MolWave public brand (`?v=58.47`): add the `MolWave • Organic Nomenclature` lockup to the app header and credits footer, with `Mol`/`Wave` styling. The browser tab title is branded and language-aware (`MolWave: Organic Nomenclature` / `MolWave: Ονοματολογία Οργανικών Ενώσεων`); the educational page heading remains language-specific. The footer uses the same bullet separator as the header. README and current-tree docs use the official `MolWave` capitalization. `?v=58.46` → `?v=58.47`. CSS/branding visual check; no chemistry or quiz behavior change.
- Footer lockup polish (`?v=58.48`, owner follow-up): remove the unused footer separator span and CSS override. The header keeps its bullet; the footer's MolWave badge sits directly beside “Organic Nomenclature”, with no separator. `?v=58.47` → `?v=58.48`.
- Branded heading + no empty title gap (`?v=58.49`, owner follow-up): the header MolWave lockup is the accessible page heading (`role="heading" aria-level="1"`), while the descriptive `#pageTitle` remains empty in authoring and is hidden when empty via `#pageContainer:not(.presenting) #pageTitle:empty`. Presentation still writes/step title into `#pageTitle` and shows it. Logo texts remain English for now. `?v=58.48` → `?v=58.49`.
- 3D rotation moves to the viewer toolbar (`?v=58.50`, owner request): the `#rotateCheck` checkbox leaves the 3D settings bar; the owner-supplied `imgs/rotate-3D.svg` is registered as `MuLERIcons.rotate3D` and becomes the latched `#rotate3DBtn` in `#view3DTools` (rotate · zoom − · zoom + · save, first so it sits left of zoom out). New `fToggleRotate3D()` flips the same `rotateFlag` global and sends the same `rotate spin 60;` / `rotate off;`, and `rotate3D()` now ends with `fSyncRotate3DBtn()` so every existing caller (Present apply, Exit restore, 3D reload, initial load) keeps the button's `.active`/`aria-pressed` truthful. Scenario spin capture/apply/stash are unchanged (`step.view3D.spin` → `rotateFlag`); only `fScenarioSyncSpinUi()` and the pre-load sync now mirror into the button. The button rides the same 3D tools cluster as zoom/save in Present (the step's `3D controls` row owns its visibility, exactly like zoom — no extra per-step gate); each step still applies its stored spin on entry, and the teacher can stop/start it manually. EN gets `rotate3D` ("Rotate 3D"), and the dead `#rotateCheck` handler/selector/CSS are removed. `?v=58.49` → `?v=58.50`.
- Quiz prompts share one wrapper (`?v=58.51`, owner request): the pick prompts (`quizPick*`, `quizChainFirst`) stopped being bare text in `#nameAnalysisExplain`, so only the idle prompt was classed. New `fMulerQuizPromptEl(extraCls)` clears the panel and appends one `div.scQuizPrompt`; `fMulerQuizPrompt()` writes its pick string into it and `fMulerQuizIdlePrompt()` uses `div.scQuizPrompt.scQuizStartPrompt`. Styling is unchanged (no new CSS): the start prompt keeps its dashed box via `.scQuizStartPrompt`, other prompts stay visually plain and now have the generic `.scQuizPrompt` hook. Authoring preview parity: `fScenarioQuizIdlePrompt()` now also runs with picking active in authoring (the previewed quiz step must still match its molecule, no live target, todos remaining), so turning pick mode on — and Go onto a quiz step while it is on — shows the same start prompt (plus the required/free tints). `fToggleAtomSelect()` re-asserts it after `fClearHighlights()` and drops a lone `.scQuizPrompt` when pick mode is switched off; the authoring apply tail cancels `pending3D` so the stored-highlight replay cannot repaint over the prompt. Outside scenario mode (default app), switching pick mode on with a molecule loaded shows the same start prompt directly. The verdict line (`#mulerQuizVerdict`) and all quiz logic are untouched. `?v=58.50` → `?v=58.51`.

## [v57] (3D atom/bond picking via JSmol pickCallback; LIVE, `index.html` → v57)

Forked from v56 (`mulermoc-nom-57.html` + `js/*-57.js` + `css/*-57.css` + `jsme-nick-nomeclature-moc2-data_57.js` + `spt/init-3-57.spt` + `zz-test-core57.html`, `?v=57.0`; `ui-icons.js` stays shared). v56 files untouched. No chemistry changes (`core-57.js` is a byte copy of `core-56.js`).

### 3D picking (v57 working tree)
- Spike (owner-run, corrected against bundled sources): `set pickCallback` delivers `(htmlName, strInfo, atomIndex, map)` — the page function is applied to the data array. Each atom click fires twice (bitset echo with index -1, then the authoritative 0-based index); each bond click fires once with index -3 and a `["bond", identity, x, y, z]` payload, but only with `set bondPicking true` (the reporting path needs the flag; without it bond clicks are silent). `show picked` reads back empty; drag-rotate emits no callback.
- `window.__mulerPickCb` (`molview-57.js`): armed/draft/Present/molecule guards; the page function receives `(htmlName, strInfo, atomIndex, map)` — `>= 0` toggles that atom, `-1` is the bitset echo (ignored, exactly-once per click), `-3` reports a bond with a `["bond", identity, x, y, z]` payload (identity head = 1-based bond position, `#N` pair = endpoint atomnos, cross-validated against `bondList3D`). Bond picks mirror into `bonds2D` and are ignored by atoms-only quizzes; armed H picks fold onto the heavy parent in state and paint (mirrors the 2D armed pick), except target hydroxyl/aldehyde H which stays atomic and is now selectable from 3D. Free-mode H picks mirror H↔H by sibling rank in bond-list order (the connectivity table has no H rows, so all H neighbor lookups use the live `bondList`/`bondList3D` instead).
- Mirror-at-toggle both directions through the cached heavy map (`fMulerHeavyMapCached`, same discipline as `fTranslateChain2D3D`): 3D picks land in `atoms2D/bonds2D` too, so quiz compare/refresh/verdicts work unchanged. Unmappable atoms fail closed (3D-only record, documented).
- Paint: `fMulerSelectPush3D` strict full-rebuild cyan (`MULER_SELECT_CYAN`) via `fMulerSelectPaintSets3D` — atom picks paint atoms only, bond picks paint exactly the picked bonds (never endpoints/cross-highlight, 2D parity); condensed/skeletal group completion is paint-only (fully-selected compacted fragments add member heavies + internal 3D bonds, every picked heavy adds H neighbors + C-H bonds, skeletal branch picks add the whole alkyl branch off `mainChainAtoms3D`); condensed 3D atom picks delegate to the 2D unit (whole fragment, or anchor-only under main-chain carbon rule) through the shared toggle. Empty state is a no-op (never auto-resets, reward-green safe); skipped when off/Present. Picking scoped to armed sessions (`set picking atom` + `set bondPicking true`), appended to both `fLoadMol3D` scripts so `init-3-57.spt` (`picking OFF`) cannot override; restored on disarm.
- 3D background double-tap clear: single silent taps do nothing (bond tap vs background is unknowable page-side); a second silent tap within ~450ms/~8px clears via the 2D empty-canvas path. Any genuine pick breaks the chain, so fast atom picking can never misfire it; empty state never fires (mirrors the Esc guard), so no spurious `select all` console echoes.
- No automatic chain numbering while selecting: arming never paints locants in either viewer (leftover 2D badges are wiped by the re-render; 3D echoes were never painted). Instead, picked carbons show pick-sequence numbers in cyan in both viewers — 2D `mulerSelNum` badges and new 3D `mulerSelSeq3D` echoes (`fMulerSelectSeq3D`, rebuilt per repaint, main-chain purpose only, auto-renumbered on toggle, cleared on disarm/empty/exact). 3D settings toggles (`showAtomSymbols3D`, `showHydrogens3D`) no longer resurrect classic 3D numbering while armed (viewer-owns-viewer guard). Verdict line is class-only now (`mulerQuiz-<kind>` + `mulerQuiz-hidden`; the stale `col = "var"` inline override is gone) — restyle freely under `#mulerQuizVerdict` in `css/jsme-nick-57.css`, seeded to match the previous rendered colors.
- Quiz progress tints (armed only): quiz-capable unsolved components get `.quizTodo` (`--veryLightEarth`); solved boxes return to default white and fall back to the classic path with active highlights (the viewer-owns-viewer guard admits solved modes, so green + numbering + explanation paint even while armed; unsolved modes and deselect stay quiet). Solved boxes never re-arm. Per-molecule solved sets (`window.__mulerQuizSolved`), cleared when select mode toggles off (fresh round); hydrocarbon `-io` and other atom-less boxes stay default. Chain-first redirects skip solved chains (stash task arms directly).
- Reps lock on solved/target-less display: reps accept picks only with free selection (nothing selected) or a live quiz target; a selected box with no live target (solved classic view, atom-less `-ιο`) locks 2D clicks (total no-op), 3D picks + double-tap, hover ring, and drops the crosshair cursor (`repsLocked` class) with the applet picking script OFF (change-only sync from repaint + teaching classic path). Esc still clears (draft/Present guarded out); compare/tints/classic paint unchanged.
- Review follow-ups (working tree): explicit 3D-erase on exact before the reward paints (Push3D no-ops on empty) and on draft entry; Present entry erases 3D via PushState (repaint restores on exit). Heavy-map key now includes `mode2D` (condensed↔skeletal same-count switches rebuild). Unmappable 3D picks fail closed (armed/free H with no mappable parent, 3D bond with no 2D counterpart) instead of painting 3D-only cyan. Bond-head validation requires payload `#N` endpoints to match (head-only picks still adopt the entry). `condensedZigZag` joins the condensed 3D completion family (H/C-H; compacts stay condensed-only). Esc guarded out in draft/Present.
- Headless 3D regression probe `tools/muler-harness/probe-3d-pick.js` (atom/bond/mirror/double-tap/quiz-exact/model-unchanged; model-load gate + settle polling for slow applets; solved-display reps-lock + deselect-to-free assertions on the ethane chain exact; `MULER_BROWSER=firefox` drives Playwright's Firefox build). Browser run pending on a machine with working 3D.
- `node --check` clean on all 9 v57 JS files (`node.exe` v26.13.1 via Windows path); skew identical to v56. Re-verify on the current tree (H-rank, strict paint, reps lock postdate the last clean run). Browser re-test pending: arm → tints on quiz-capable boxes only; solve chain → white + green, click replays classic without re-arming; branch atom outside chain stays silent, target armed; switch molecule → tints follow per-molecule progress; toggle select off/on → fresh round; 2D/3D pick-sequence numbers track renumbering and disarm/exact cleanup; full regression.

## [v56] (2D atom/bond selection entry; authoring-only, `index.html` → v55)

Forked from v55 (`mulermoc-nom-56.html` + `js/*-56.js` + `css/*-56.css` + `jsme-nick-nomeclature-moc2-data_56.js`, `?v=56.0`; `ui-icons.js` stays shared). v55 files untouched, v55 stays live.

### Main-chain quiz bond picking
- Bond hover and clicks are disabled while the main-chain quiz is armed; bond clicks leave existing picks intact. Atom picking and free-selection bond behavior remain unchanged. The viewer script URL is cache-busted to `?v=56.2`.

### Chemistry review fixes (v56 working tree, 2026-11-13)
- Review report: `docs/archive/reviews/REVIEW-CORE-MOLVIEW-56.md`. Regression page `zz-test-core56.html` (141 stored molecules + 3D mirror identical to HEAD; 31 drawn probes pass).
- `core-56.js`: numeric locant sorts; multi-group naming rewritten per substituent type (halogens now named as prefixes, principal alcohol/ketone locant emitted); fail-closed whitelist of supported elements/groups (`fDeclineNaming` for amines, imines, nitroso, S/P, ether/ester mixes, multi-FG + C=C); polynitro multiplier; nitro detection tightened (exactly C + 2 O) and nitro O no longer misread as ketone/aldehyde (2D and 3D); `fAnchorCarbonOf` for nitro anchors; only the senior of alcohol/ketone/amine is "principal" for numbering; acid outranks ester for C1.
- `molview-56.js`: expanded-mode hydrogen picks remain distinct hydrogen atoms in quiz comparisons; the proposed H-to-carbon fold was reverted. Its script URL is cache-busted to `?v=56.1`.

### Selection-mode button (v56 working tree, 2026-11-12)
- New `MuLERIcons.selectAtoms` (from `imgs/mouse-click-svgrepo-com.svg`; shared registry, additive — no v55 impact). `#selectAtomsBtn` first in the title bar (`molview-56.js`), `window.MulerUserSelection.active` flag (`fToggleAtomSelect`), pointer cursor on `#jsmeNomeclatureSVG.selecting` (owner choice).
- Gated by new Ρυθμίσεις "Allow selections" (`allowSelect`, default checked; fail-open); entry hidden when off, unchecking while active exits the mode. Dimmed with no molecule (mirrors Edit), blocked mid-draft (`draftLocked` toast), hidden in Present.
- Draft entry (Edit/New) force-exits select mode and dims the button (`btnInactive`, cursor class cleared); teardown restores via the normal reselect → sync path. Verified live (on → Edit → dimmed/off → Cancel → restored).
- Phase 1B — 2D click selection (v56 working tree): delegated clicks on `#jsmeNomeclatureSVG` (armed mode only; draft/Present/no-molecule guarded) resolve atoms via the established order maps and bonds via `svgBondList` index ranges, with topological vertex fallback for unlabeled skeletal carbons (common atom of incident bond pairs; deterministic leftovers). H is its own pick in expanded mode; condensed CHn selects the heavy atom (+group record). Independent cyan SVG overlay (`#mulerSelectLayerSvg`, mirrors the JSME g transform, pointer-events none) — no JSME background-channel use, so component highlights never clobber and vice versa; repaint hook at end of `fUpdateSVG` keeps it across repaints/zooms/mode switches (molecule/mode change drops contents, stays armed). Shift accumulates, plain click replaces (re-click clears), Esc/empty-canvas clears, invalid states fail closed. Verified headless: atom/bond/vertex/H/double-bond picks, shift/Esc/empty/mode-switch, zero page errors.
- Phase 1B follow-ups (v56 working tree): compacted-group pick — in free selection, clicking a compacted label (e.g. COOH) selects the whole fragment (anchors + skipped atoms, fail-closed on ambiguity; the main-chain-only carbon override is recorded below); halos render translucent (`fill-opacity 0.5`) under labels so text stays readable; empty-canvas click clears; stale group metadata cleared on bond picks.
- Phase 1B halos under content (v56 working tree, 2026-11-12): translucent sibling overlay (`#mulerSelectLayerSvg` + g-transform mirroring) replaced by opaque-cyan `<path data-muler-sel>` halos inserted right after the white bg rect inside the main JSME SVG, so labels/lines paint on top and text stays readable with no translucency. Paths only (never rect/text/line/g, circle, or polygon) so order maps, bond line groups, compacted-geometry circle scans, highlight scraping, and the logo strip stay blind to them; 2-line `data-muler-sel` skip guards added to both circle loops as future-proofing. `fMulerSelectClearLayer` clears halo paths (legacy overlay selector kept for one-generation overlap). `node --check` unavailable in this environment; `git diff --check` clean, brace/paren skew identical to HEAD, path-data shapes validated.
- Phase 1B look rework (v56 working tree, 2026-11-12, replaces the path halos above): under-content halos are dropped — label rects are white-filled and occluded them (cyan rim + white inside). Selection now paints through the native JSME background channel: palette slot 2 → `#22d3ee` (JSME slots are 1-based — slot N is `bgAtom[N-1]`; slot 9 green untouched), boot-time wrapper merges component + selection args per channel on every paint, so a pick looks exactly like the default highlight in cyan (same rects/rx/circles/bonds, opaque, text on top, all 3 modes, no DOM shapes). Precedence is component-wins (single merge-order switch); empty selection passes args through byte-identical. Clears go through applet resets (JSME ignores empty-string sets — setting `""` would add but never remove); resets re-apply selection-only (clear never wipes the pick); Present pushes component-only; molecule/mode change drops contents + recorded component set. Condensed hidden members (compacted FG atoms) are paint-filtered via the compaction skip set — only the anchor paints, the compact label inherits its fill; highlight circles near removed texts are dropped by a fill-restricted circle twin of the near-text collector. Install verified + self-healing retry; draft applet untouched. Still to verify on the browser machine: `node --check`, green-unchanged-with-selection-off, cyan look × atom/bond/vertex/H/compacted × 3 modes, overlap → green, clear-keeps-selection, molecule-switch drop, draft/Present.
- Phase 1B pick accuracy, root cause (v56 working tree, 2026-11-12): browser dumps proved the rect map off by one in compacted renders — the white canvas bg rect is collected as "near removed texts" and deleted every render, so the `rectIdx = 1` bg-skip eats the first label's rect and every rect-derived anchor sits one label right (text map was correct throughout). Fixes: (a) anchors prefer text centers via `getBBox` (visual truth, immune to rect-list surgery), rects only as fallback; (b) near-text collector skips index 0 (bg, same convention as the rect map). Still to verify on the browser machine: scripted center-picks return identity, real clicks match, rect census shows the bg surviving, green-vs-number alignment spot-check on a hetero branched molecule, skeletal acid/aldehyde O/vertex/bond picks (hetero anchors geometric via bond-endpoint proximity; C-side multi-line bond ends adopt the nearby resolved joint since the free-atom rule gave them to the far atom), hover ring on label/bond + no ring on empty canvas (rAF-throttled, DOM-only stroke ring, per-render geometry cache), `node --check`, screenshots.
- Quiz mode 1C (v56 working tree): name-box click while armed sets a quiz target (main chain first) instead of highlighting; live set-compare with exact/subset/wrong/disjoint verdicts, wrong picks reported by count in the verdict line (no red paint, per owner), exact match replays the classic green path as the reward. Sequence badges (pick-order numbers below each label, white text + cyan halo) + walk validation: consecutive picks must be bonded (direction enforced: C1-first order greens, full reverse gets a `direction` verdict, scrambled sets an `order` verdict; symmetric chains accept either direction (orienter-indifference oracle). Accepts any tied pool chain (auto-adopts a non-live match via the stepper path; adopted-only in data mode). Probe `probe-quiz.js` (ethane: arm → box → both carbons → green + success).
- Additive selection + exact paint (v56 working tree): plain clicks toggle atoms/bonds/fragments in/out (JSmol-style; shift identical), Esc/empty-canvas clears, kinds stay exclusive. Push is now reset-first per channel because JSME background sets accumulate — highlight always equals selection exactly. Mode hygiene: arming select clears all highlights + deselects components; disarming clears selection paint + arrays; exact quiz match clears the pick so green stands alone.
- Main-chain compacted-carbon picks (v56 working tree, 2026-11-13): when the selection purpose is main-chain (`compCarbonsCount` quiz target), a carbon-anchored compact label (`COOH`/`HOOC`/`HCOOH`/`CHO`/`OHC`/`CN`/`NC`) now selects its anchor carbon only, even from the whole-label/backplate hit area; free selection keeps the existing whole-fragment behavior, and N/S-anchored groups (`NO2`, future NOx/SOx) are never converted. Arming a main-chain target normalizes an already-selected compact carbon fragment to its anchor. Paint keeps the group backplate white, hides the oversized native atom ellipse, and draws a C-sized rounded path behind the carbon glyph; the sequence badge follows that glyph and hover previews the same atom box. `fMulerSelectNormalizeMainChainCompacts` owns the state collapse. Probe `tools/muler-harness/probe-compact-main.js` (free vs main, COOH/HCOOH/CN, NO2, hover, badge, exact reward).
- Main-chain compact-pick hardening (v56 working tree, 2026-11-13): the enlarged backplate hit area is now main-chain-only — free selection keeps the pre-v56 glyph-run box (`textBox`), so the wider backplate can no longer steal picks from adjacent atoms/bond stubs. The paint pass is idempotent (a `data-muler-compact-white` marker on the backplate it whitened, instead of re-testing the cyan fill), so a repaint that runs without a fresh JSME render cannot drop the C-only path after the clear step; a green component backplate is still never overpainted, and Present stays hidden. The C-sized path and the ellipse hide no longer require a tagged backplate, so a label without highlight geometry still gets the cue; the ellipse hide is ownership-guarded by the label backing rect so a neighboring atom's highlight is never hidden. Probe extended with the free-mode backplate edge, clear/marker restore and methanal.
- Skeletal vertex joints (v56 working tree, 2026-11-13): offset ends of multi-line bonds (parallel-line spacing, ~60 SVG units) are now merged into their true joint in `fMulerSelectVertices` before the vertex→atom assignment, so the joint's atom is resolved topologically instead of by the greedy free-atom rule. Fixes skeletal aldehydes (only one drawn single bond at the carbonyl carbon, so the old joint-adoption pass — which requires a multi-bond target — never fired): clicking the carbonyl carbon selected the oxygen in propanal/butanal/pentanal/propynal, while ethanal mapped the true joint to the methyl carbon and left the methyl end unresolved. Ketones/acids/esters keep their previous assignments; methanal is unchanged (no second bond to merge into). Probe `probe-skel-joints.js` (16 molecules: aldehydes, ketones, acids, ester, alkene, alkyne, nitrile, nitro): every vertex picks an endpoint of all its bonds, no unmerged multi-line offset end remains, and every carbonyl carbon's incident-bond line endpoints pick the carbon.
- Quiz verdicts are final-only (v56 working tree, 2026-11-13; supersedes the count-based intermediate verdicts above): while the user is picking, `fMulerQuizRefresh` leaves the verdict line hidden — no `◐ n/m σωστά`, no "some atoms are outside the main chain", no "no overlap" — and the arm prompt no longer shows the neutral "pick atoms" line. Final feedback stays: `exact` success (unchanged, green reward) plus `direction`/`order`, which only fire once the picked set already equals the target set (full reverse / scrambled complete set). The other kinds remain in `fMulerQuizVerdict` for future FG/branch targets but are not pushed during picking. `probe-quiz.js` now asserts silence on partial picks and on an out-of-chain branch atom, and still checks exact, direction and order. (Superseded by the live numberless hints below.)
- Quiz live numberless hints (2026-11-14; supersedes final-only silence): `fMulerQuizRefresh` now pushes live feedback with no chain-length leak and no pick positions — hetero (`quizHetero`) > gap (`quizGap`) > count (`quizMore`/`quizFewer` by unique-pick vs adopted target) > generic outside (`quizWrong` numberless). `direction`/`order` stay final-only on full-set equality; `exact` unchanged (green reward). Renderer adds `more/fewer/hetero/gap` kinds (CSS `mulerQuiz-*` classes); `subset` aliases to `more`, old count-interpolated texts retired. Probes: `probe-quiz.js` asserts live `more` on ethane 1/2 and branch carbon, `hetero` on O pick, `gap` on C1+C3 skip, plus unchanged exact/direction/order; `probe-mode-quiz`/`probe-explain-all` empty-selection silence unchanged.
- Selection mode owns the viewer (v56 working tree, 2026-11-13): changing the 2D style (condensed/expanded/skeletal) while selecting no longer paints the name-component highlight or overwrites the quiz prompt — `fExplainNameComp` returns early whenever select mode is armed, with a one-shot `__mulerQuizReward` opt-in from the exact verdict, so the green appears only as the success reward. A main-chain quiz target is a molecule-level atom set, so a style switch drops the selection contents but keeps the quiz armed and re-asserts its prompt (only a real molecule change disarms). Probe `probe-mode-quiz.js`: style cycle keeps zero green shapes, target/prompt/comp5 selection intact and the verdict hidden; picking the chain in the new style yields the success line + green; a post-exact switch stays clean; with select mode off the classic component highlight still paints and survives style switches. (Molecule-switch disarm superseded by sticky re-arm below.)
- Sticky-quiz re-arm on molecule switch (2026-11-14): sticky selection restores `comp5` but `PushState` disarmed the quiz, leaving select ON + comp selected + purpose free — condensed CHO/COOH then picked the whole fragment (hetero hint, never exact). `fShowNameAnalysis` tail now calls `fMulerQuizRearmSticky` (guarded: select armed, no Present/draft/replay, target clear, restored box quiz-capable + visible): re-sets the target, normalizes compacts, re-asserts prompt, refreshes + repaints. Style/eye/stepper rebuilds keep their target and skip. Probe `probe-coverage56.js` asserts re-armed target + prompt + carbon-only anchor pick post-switch.
- Explain-all overview in selection mode (v56 working tree, 2026-11-13): the overview table builds again while selecting instead of failing or nesting. `fNameExplainTableBuild` scrapes per-component explanation HTML from `#nameAnalysisExplain` after `fExplainNameComp`, so the selection-mode guard now also admits `__mulerExplainQuiet` builds (paints stay suppressed by that same flag); the scrape defensively rejects its own `explainTable` markup. Closing the overview in selection mode restores the quiz prompt (or clears the panel) instead of leaving the table behind, and an armed/exact quiz repaints the table when explain-all is on. Selection fill detection now derives hex and `rgb()` forms from `MULER_SELECT_CYAN` (palette `#6ddcbe` in the working tree) with legacy cyan retained, so the C-only compact paint and the compaction circle cleanup work with the current color. Probe `probe-explain-all.js`: 3 open/close cycles without a quiz, with a quiz, a style switch while open, and exact with the table open.
- Next: 3D picking spike (ROADMAP 1A gate) + 1C FG/branch resolvers; owner tweaks kept as-is (`selectAtomsBtn` 20px icon, `spt/init-3-56.spt` picking/measurement off).
- Review fixes (2026-11-13, this batch): `__mulerQuizReward` + `__mulerExplainQuiet` now `try/finally` (stuck-flag safe); draft teardown + toggle-off clear `groups`; `fToggleAtomSelect` blocks Present entry (was draft-only); sequence badges use `MULER_SELECT_CYAN` + `.mulerSelNum` class and verdicts use `#mulerQuizVerdict.*` classes (`css/jsme-nick-56.css`); vertex/joint EPS now zoom-relative (median-bond derived, clamped, absolute fallback) with `fMulerSelectVertexAtoms(verts, groups)`; `molKey` documents view-only stability (eye/stepper keep indices, repaint only); legacy `#22d3ee` retained with removal timeline; `spt/init-3.spt` restored for v55 + new `spt/init-3-56.spt` (picking/measurement off) for v56 (`molview-56.js` retargeted); harness log-only probes promoted to hard-fail (`smoke56/final/pick7/shift/frag2`), env `MULER_CHROME`/`MULER_BASE`, `waitForFunction` ready gates, CTM-derived clicks (no hard screen coords), new `probe-coverage56.js` (H pick, molecule-switch, allowSelect gating, Present block). `node --check` still pending on the browser machine (no node here); `git diff --check` clean.

## [v55] (tiered 3D for drafts; LIVE, `index.html` → v55)

Forked from v54 (`mulermoc-nom-55.html` + `js/*-55.js` + `css/*-55.css`, `?v=55.0`). Draft 3D is now 3-tier: PubChem SDF → JSmol remote `load $SMILES` (`fMolDraftRemote3DFromJSmol`: applet proxy-routed, works CDN + local, no page-side fetch so no CORS wall; scriptWait + SDF read-back, validated) → local 2D-MOL + UFF minimize in JSmol (offline, `fMolDraftLocal3DFromMol`: inline `load data` + `add hydrogens` + blocking `minimize steps 500` via scriptWait — fire-and-forget raced read-back with pre-minimize coords — then SDF extracted back via `molFile`/`show MOL`, validated by `fMolDraftValidSDF3D` heavy-count + non-flat-z). Orchestrated by `fMolDraftFetchSDF3DTiered` with epoch/submitId guards; preview shows source-labeled 3D row (local flagged provisional), fetching note, all-miss 2D-only note. Accept ungated on any tier success (was PubChem-3D-only); provenance persisted as `sdf3DSource` (rec + update path + history + save-file headers). SDF read-back is `write MOL` alone (translate-test proved it the sole live-model serializer: `molFile` returns an unparseable layout, `fileContents` is a stale dump), logging length + heavy count + heavy-only z-spread + verdict. The V2000 parser now reads z (flat-2D text correctly fails the non-flat check, spread over heavies only so H-noise can't fake 3D). The planar-saddle trap (exactly-flat input freezes MMFF: zero heavy displacement) plus E=46000+ overlap divergence are broken by a pure-JS 2D untangle (spreads non-bonded heavy overlaps) + z-jiggle (±0.3 Å), both self-verifying, with tier-3 acceptance requiring heavy displacement vs the prepared input (`fMolDraftMovedEnough`, mean ≥ 0.05 Å) plus plain-`minimize` retry; `zap`-first loads with `calculate hydrogens`, live load-verify (heavy count + matches-loaded ≈ 0), always-show-flat-3D on total miss, and a manual Minimize-3D fallback button in the preview: pressing it runs the pipeline, then an OK-only dialog asks to save the 3D conformation once optimization completes — OK stores best-effort (`jsmol-min` when validated, `jsmol-unminimized` live model otherwise) and unlocks Accept (ESC/backdrop = back out, stay locked). Minimize is fire-and-forget (follow-up scripts interrupt the in-flight run — console-proven) with a single delayed read-back, explicit MMFF-then-UFF force fields, and iterative re-minimize from the live model on repeat presses (movement judged vs the pre-fire snapshot, no convergence requirement — partial descent counts). `?v=55.0` unchanged across all v55 commits — hard-reload (Ctrl+Shift+R) after pulling. No naming-engine changes.

### Minimizing status + wait window (v55, post-handoff batch)
- Auto tier-3 sets `#molDraftStatus` to `draftMinimizing` ("Ελαχιστοποίηση 3D σε εξέλιξη… / Minimizing 3D… please wait.") at local-phase entry and restores `Preview: ‹name›` (+ same/different hint) after the tier resolves; the manual path already had it.
- Blocking wait window (`#molDraftMinWait`, same overlay skin as the scenario confirm): flat 3D shown first in the viewer, Cancel aborts via `_submitId` invalidation (stale continuation guard-fails silently), ESC dismisses, backdrop deliberately does NOT cancel; live `(Ns)` countdown from a page-side interval (zero applet traffic), cleared on every close path.
- Wait budget scaled by system size (`fMolDraftMinWaitSecs`: 10 s base to 30 heavies, +1 s/heavy above, cap 120 s); the relax sleep, both window call sites, and the fire log share it, so countdown and read-back always agree.
- `minimize STOP` on Cancel-abort, Draw, and draft teardown (conditional no-ops when idle). Prophylactic STOP at run entries was tried and reverted the same session: sending STOP to the idle applet breaks the following inline load (verify reads heavy=0 deterministically, direct-Prepare split test) — noted at both sites so it is not re-added.
- Save dialog removed: manual runs store best-effort directly (`_storeBest`), no OK window; Accept itself is the author confirmation and provenance stays labeled (`draftMinDone` / `draftMinUnminDone` / neutral further-miss toasts unchanged in role). Dialog code + `#molDraftMinOK` CSS block + `draftMinSave3D` key deleted.
- Step budget consts: `MOLMIN_STEPS` (fresh/auto rounds, gated on ≥ 0.05 Å mean heavy displacement) + `MOLMIN_FURTHER_STEPS = 100` (further rounds from the last minimized geometry, no displacement gate — any valid candidate banks; a miss keeps the previous geometry with the renamed `draftMinFurtherMiss` "no valid result" toast, never a convergence claim). Verdict logs carry numeric `disp=`; further rounds skip preparation and deterministically reload the stored SDF first (zap + inline load + echo verify with echo-length logging) instead of trusting live applet state.
- Re-optimize entry: `draftMinMore` ("Ελαχιστοποίηση +100 / Minimize +100") button on `jsmol-min` previews; the manual guard admits fresh + unminimized-retry + further, still blocks PubChem/remote 3D.
- Root-caused this batch from console: the minimize command had been blanked to `" "` by an uncommitted worktree edit (bit-identical 2557-char read-backs, `unmoved — rejected` on both forcefields, small molecule included) — restored to `select all; minimize steps N`. In-tree owner tuning kept as-is: steps currently 500 (`MOLMIN_STEPS`), `spt/init-3.spt` sets a global `minimizationCriterion 0.005`, green `.viewerFullBtn` restyle.

### Settings panel cleanup + i18n rebuild (v55 working tree)
- `#customMolSetting` row removed (label + per-session download button + counter); the title-bar `#saveMolBtn` is the single save entry (`fMolDraftSaveAllCustom` untouched). `acceptKept` toast reworded to point at it. No dedicated CSS existed.
- `#atomSymbolsCheck` moved back to `#controls3D` (after hydrogens), out of the settings panel; all handlers/sync are id-based, no JS logic touched. Bar label translates via the value-matched bar list.
- Settings labels are now `data-lang`-keyed with one generic loop — the positional label↔key map is deleted (it had silently rotated EN labels from the autoLinearize row onward; each label now fetches its own key, which also fixes that shift). AutoLinearize id-block removed (covered by its key).
- `MULER_VIEWER_SETTINGS` registry + `fSyncViewerSettingsUI()` in molview: one entry per global-backed row (chain-mode radio, atom-color checkbox+radios+disabled state, both height sliders). Panel-open and scenario-apply sync go through it (replacing scattered per-id blocks); DOM-truth checkboxes (drawing, auto-tidy, highlight ×2, bond-atoms) keep their direct capture/apply paths. No DOM rebuild — all existing bindings survive untouched. Tabs hook: group by row id later.
- EN fixes found live: the new data-lang loop initially used `(root || document)` in a rootless function (ReferenceError swallowed → loop dead, panel stayed Greek) and wrote `firstChild` (indentation whitespace on multi-line labels) — now queries `document` and writes the first non-empty text node (span-safe for the bar checkbox). `atomSymbolsBar` key (`Σύμβολα ατόμων` / `Atom Symbols`) for the bar label; orphaned `atomSymbols3D` key retired.

### Follow-ups (v55 working tree, 2026-11-10)
- Step-budget drift fix: `MOLMIN_FURTHER_STEPS` 200 → 100 (`molview-55.js`) to match commit msg, CHANGELOG `=100`, and `draftMinMore` "+100" button; `MOLMIN_STEPS` stays 500 (console-proven), docs corrected from stale "300". `spt/init-3.spt` stays `minimizationCriterion 0.005`, docs corrected from stale "0.01".
- PubChem tier now enforces heavy count: `fMolDraftFetchSDF3DTiered` validates with `expectHeavy` instead of `0` (same guard added to the legacy direct-PubChem fallback); `expectHeavy=0` still skips the check as before.
- Present hides `#viewerCol` wholesale when both viewers are off (`fScenarioChrome`: `present && !show2D && !show3D`, same flex-recenter pattern as `menuCol`); authoring untouched. `fScenarioRestoreChrome` ids add `viewerCol` so Exit / authoring Go restores it. Text span/height helpers already skip hidden cols, `fResizeViewers` early-returns on zero width.
- Step drawer rows grouped: `.scStepViewersSettings` (2D/3D `show.controls`) + `.scStepNameSettings` (master `show.naming` "Εμφάνιση ονομασίας"/"Show naming" default checked + `nameSettings`/`nameClick`/`nameEye`); master off disables the 3 children, values kept. `.scMenuGroupsRow` unchanged. `fScenarioUpdateStep` preserves `show.naming`; legacy/absent = true. No schema bump.
- Naming master hides the whole right column: `show.naming===false` in Present now hides `analysisCol` (was only `nameAnalysisContainer`), so viewers + text card recenter; `fScenarioRestoreChrome` ids add `analysisCol`. Authoring untouched. Note: naming-off also hides rules (same column).
- In-tree owner CSS kept as-is: `.mu-note .note-embed` centered column (`scenario-55.css`), first-child embed capped at 400px.
- Present content width capped conditionally: any lone visible column gets the shared 900px max (viewer 620px base lifts only as `.present-single-viewer`; menu/analysis override their fixed widths via `.present-single-menu`/`.present-single-analysis`); multi-column steps keep base widths. `fScenarioChrome` counts visible Present columns and toggles `present-single-*` (+ `present-wide-viewer` viewer-only alias). `fScenarioSyncStepTextWidth` clamps only narrow spans to centered 900px; wide multi-column spans keep full measured width; all-hidden falls back to a centered 900px card instead of full page width.
- Present never shows the dev banner: `#pageContainer.presenting #devNotice{display:none !important}` (whole bar; viewer budget already skips it via `offsetParent`).
- Step rows collapse (accordion): `.srowHead`/`.srowBody` split, `.scCollapse` toggle (minimize/maximize icons from `imgs/`, `ui-icons.js`) pinned absolute left of delete; rows render collapsed, expanding one collapses the rest; head-space/row-padding click and title focus-in expand (buttons/inputs/grip excluded); `Update` re-opens its row. Slide + fade animation (`max-height`/opacity, `prefers-reduced-motion` off); expanded bodies use `overflow:visible` so inner bubbles aren't clipped.
- Sticky hidden components: `fInitProps` no longer resets `window.nameHiddenComps` — hiding follows across molecule switches (menu steps + main app hide the same slots); fresh reset only on cold boot and draft New; step apply/exit/capture contract unchanged.
- Drawer tooltips unclipped and content-sized: srow head edge anchoring (Go/Present left, Up/Down/Collapse/delete right, Update/Dupe centered, last-row flips above), wrapped bubbles use `width:max-content` with caps instead of fixed widths.
- Review fixes: Draw during a manual minimize invalidates the run (`_submitId` bump + `_minimizing` clear, was submit-only); Present entry aborts any in-flight minimize (STOP + wait-window close + submitId invalidation); the tier-3 outer catch closes the wait window; `fScenarioRestoreChrome` clears the five `present-single-*`/`present-wide-viewer` classes; drawer render no longer writes `show.naming` (display-only sync, Update still preserves it); drawer tooltips + Update toast localized (`collapseStep`, `showNamingTip`, `nameSettingsTip`, `nameClickTip`, `nameEyeTip`, `molOnlyNaming` keys + `fMulerPre` toasts).

- Draft preview 3D status rows factored + unclosed-div fix: the two copy-pasted tiered-3D blocks in `fMolDraftRenderPreview` are now one `fMolDraftSDF3DStatusHTML(d)` helper (the no-3D fallback had a literal `</div>` inside its string and never closed the first row); tier-2 comments now say `write MOL`-only read-back. In-tree owner scenario-drawer CSS polish accepted as-is (expanded `bodyBg` vs collapsed `veryLightGray`, lang-badge dock).
- EN narration toggle hijack fixed: `fWireENTTS` (capture) matched `#narrateAnalysisToggle` too, so in English the toggle spoke the whole name and `stopPropagation` killed its own flag flip — it now intercepts only `#readNameBtn`; the EN scrape also skips `.comp-hidden` like the GR path; toggle tooltip via `narrateOn`/`narrateOff` keys.
- EN component explanations speak English: click-a-component narration with the toggle armed called `fSpeakGreek` on translated (`fTX`) text — now `fSpeakMuler` (Zira, `en-US`) when `lang==en`, Greek path unchanged; same guard on the `#readNameBtn` fallback.
- EN box segmentation fixes (`name-en-55.js`): diene euphony vowel rides the stem box (`[penta] [-1,3-]`, GR convention) instead of `pent + a-1,3-`; `yn`/`en` regain `e` before locant-led di/tri-suffixes (`…-5-yne-2,7-dione`, same set as the `:350` engineEN precedent; mono `2-one`/`1-ol` untouched); fused suffix locants split post-`stripLoc` (`2,7-dione` → `[-2,7-][dione]`); fusion loop looks past `comp9loc`; `engineEN` applies the same `infix2` fusion so boxes and engine agree. Systematic-substituent diff tint retired (mint `.sysDiff` rule commented out; school-form tooltips kept).
- Viewer heights: never taller than wide (width/height ≥ 1) — `fViewerHeights2D3D` clamps `h2/h3/full` to live viewer widths, covering auto/stored/Full; plus a scroll-stable viewport cache (refresh on width change or >120px deltas only) so the mobile URL bar no longer recomputes heights mid-scroll and ping-pongs the column observer; settings panel keeps `vh` fallback with an `svh` override.
- Collapsible menu column: ☰ icon button first in the menu title (template-owned, survives rebuilds; `scPickToggle` keeps the left-absolute slot, collapse sits right, title centered); collapsed = 40px rail with icon + vertical-rl MENU (portrait: full-width bar, horizontal text); `#menuToggle` + `fToggleMenu` retired; state in `#menuCol.collapsed` + `localStorage`, stashed/expanded/restored across Present; freed 190px split viewer +80 (cap 700) / naming +110 (width 460, floor untouched), row total conserved, animated with `prefers-reduced-motion` guard; button follows toggle language (darkBlue expanded, darkEarth hover).

- Explain-all overview table: `Επισκόπηση`/`Overview` toggle in the naming toolbar (live-only flag like eye-edit, never stored) renders one row per visible component with its explanation (GR + EN + sys variants uniformly, hidden comps skipped like narration); box id→mode switch extracted to global `fNameAnalysisModeForBoxId` shared by clicks and table; per-mode scrape runs `fExplainNameComp` with paints suppressed (quiet guards in the 5 highlight/numbering/rule helpers, globals + rule-panel visibility restored, synchronous so nothing flashes); row clicks delegate to the box click (identical highlight/select/narration) then repaint from cache — no rebuild per click; rebuilds funnel through the `fShowNameAnalysis` tail hook (molecule/variant/eye). Quiz-mode hook noted in code, not implemented; no read-all button. Owner styling accepted: full-length flat rows with divider chips, selected-box stem connector off. Toggle-button tooltip skin was missing from the shared lists (bubble never rendered) — added.

- Console silence (working tree, 2026-11-11): all 109 active `console.*` calls across the five v55 JS modules commented out, none deleted — standalone statements via `//` line comments (incl. multi-line + ASI-style endings), mid-line calls via `/* … */` so surrounding `try`/`catch`/`return`/`if`/`for` bodies stay intact; three unbraced bodies (molview `if`, name-en `for` ×2) gained `{}` so no following line is swallowed. Gated `fMulerDebugLog` (`window.MULER_DEBUG`) untouched — debug path still available. `node --check` clean on all five files; restore any call by uncommenting.

- Overview-table scrape paints nothing (v55 working tree, 2026-11-11): toggling `Επισκόπηση`/`Overview` on scraped every row through `fExplainNameComp`, and five paint paths ignored the `__mulerExplainQuiet` flag — the last scraped row's highlight stuck on the 2D/3D viewers with no box selected. Added the same quiet early-return to `fHighlightAtomChain`, `fHighlightAtomChain3D`, `fHighLightMainChain`, `fHighLightMainChainBonds`, and gated the `esterEster` direct `fJSmolScript` bond loop; pre-toggle viewer state now simply stays, toggle-off repaint unchanged.
- Overview scrape, second leak family (v55 working tree, 2026-11-11): bond painters also ignored the quiet flag — `fHighlightMultiBonds[3D]` (every αν/εν/ιν row) and `fHighlightSingleBondsCC[3D]` (ester-acid rows) — so alkenes/alkynes/esters still highlighted with nothing selected after the first fix. Same quiet early-return in all four; full audit of the `fExplainNameComp` body confirms no other paint path remains.
- Sticky component selection across molecules (v55 working tree, 2026-11-11): selecting a component keeps it selected when another molecule is picked, if the new molecule has the same component — `nameAnalysisMode` is no longer reset in `fInitProps` (mode→box restore in `fShowNameAnalysis` now fires on select too, falling back to `"none"` when the box is absent/hidden). Explicit reset kept where clearing is intended: `fDeselectMol`, and scenario apply seeds the step's stored mode before the load so steps never inherit the author's live selection; the stored-highlight replay drops a pre-restored `.selected` first so the triggered click always takes the select branch (3D may not have been ready at restore time).
- Hidden overview rows stay visible (v55 working tree, 2026-11-11): eye-hiding a component no longer removes its overview row — the chip mirrors the hidden box (dash on hidden fill, `row-hidden`), the explanation cell stays informative. Row clicks on hidden boxes were already inert; toggle-off, narration skip and cache key unchanged.
- All-hidden table stays visible (v55 working tree, 2026-11-11): the Fix-3 visibility verdict hid `#nameAnalysisExplain` at zero *visible* boxes, so hiding the last component hid the whole table. All three verdict sites (render toggle + authoring/Present chrome) now keep it shown while the table is on and at least one box exists; zero boxes (menu-only/deselected), locked-without-highlight and menu-only force-hides still win.
- Overview toggle relabeled (owner tweak, 2026-11-11): `explainAll` tooltip/label `Επισκόπηση`→`Εξήγηση ονομασίας`, `Overview`→`Explain naming` (lang key + teaching fallback tip); no behavior change.
- Draft 3D PubChem tier via JSmol `load :` (v55 working tree, 2026-11-11): tier-1 is now `fMolDraftPubChem3DFromJSmol` (`load ":cid:"` preferred when the PUG hit carries a CID, else `load ":smiles:"` canonical-first) — applet proxy-routed, no page CORS. Page-side PUG fetch stays as tier-1b fallback (same PubChem data; covers applet-dead/proxy-blocked/headless); JSmol `$SMILES` stays tier-2 and is now documented as NCI/CADD Cactus (generates 3D, not a PubChem lookup), local minimize unchanged. Shared zap→load→`write MOL` core factored into `fMolDraftJSmolLoadAndReadBack`; `MULER_SKIP_REMOTE3D` now skips all three network tiers; labels/toasts say Cactus (`draft3DRemote`, `draft3DFetching`, `submitNo3DAll`); provenance split `pubchem-jsmol`/`pubchem-fetch` with matching `draftOracleRow` labels (`draft3DPubchemJsmol`/`draft3DPubchemFetch`, legacy `pubchem` still renders generic); `fFetchSDF3D_PubChem` kept for enrichment/batch paths. `node --check` clean; live dual-mode (`?libs=`) + novel-SMILES verification pending.
- Collapsed menu rail expands on title click (v55 working tree, 2026-11-11): clicking anywhere on the collapsed rail's `.panelTitle` (vertical MENU) expands via `fMenuCollapseSet(false)` — expand-only, never collapses; button `stopPropagation` + target guard against double-toggle; `cursor: pointer` on the collapsed title. Keyboard behavior stays on the button alone.
- Dead tooltips revived (v55 working tree, 2026-11-11): `.draftVBtn` (verdict ✓/?/✕), `.ruleTheoryToggleBtn`, `#devNoticeClose` and `#scScrollLeft/Right` set `data-tooltip` but matched zero skin/geometry selectors, so hovering showed nothing. Added to all six shared tooltip lists (skin + hover + centered-below geometry for the first three, with `position: relative` anchors for the two static buttons); the viewport-edge scroll buttons get below + near-edge-anchored geometry in `scenario-55.css`. Braces balanced, `git diff --check` clean; live hover pass for the edge-case rows (note-toolbar ends, play-bar edges, align menu) still pending — no browser in this environment.
- Tooltip clip audit via headless Chrome (v55 working tree, 2026-11-11): new `muler-harness` (Playwright driving installed Chrome over a local no-cache server) measured every `[data-tooltip]` bubble against its overflow ancestors + viewport (GR/EN × 1500/1100px, drawer open, one row expanded, align menu open, big-note modal open, collapsed rail). Fixed, all re-verified to zero spills: `#devNoticeClose` + `#scPin`/`#scCloseBar` right-anchored (banner/title-bar right edge); `scDragHandle` left-anchored; `scUpdate`/`scDupe` moved to the right-anchored head group (11px spill); `sshow` bubbles re-anchored row-relative (`.scShowRow` positioned, `max-width: 100%`) so long hints always fit; `.scLangBadge` added to the skin lists + left-anchored; collapsed `menuCollapseBtn` bubble scoped per state (right-anchor expanded, below + left-anchor on the rail) with rail overflow lifted while collapsed; modal first-button bubble left-anchored; dead `.scenarioAuthor` input tooltip dropped (+ `setTip` call and orphaned lang key retired — inputs cannot render `::before/::after`). Still open: `#scScrollLeft/Right` need the pinned scrolled state, and Present-mode bubbles were out of scope.
- Bond-atoms highlight on by default (v55 working tree, 2026-11-11): `#bondAtomsCheck` ships `selectedCheck` (was `unselectedCheck`); step-capture/stash fallbacks and the new-step template `styleHighlight.bondAtoms` flipped `false`→`true`. Legacy steps keep their stored value. Verified live: fresh load reports `selectedCheck` + `fShowBondAtoms() === true`.
- Chain-mode row hidden from settings (v55 working tree, 2026-11-11): `#radioChainMode` ("Υπολογισμός κύριας αλυσίδας:") commented out in `mulermoc-nom-55.html` (restore note inline, ORGNL precedent). Functionality kept: `mainChainMode` global, the stored-data engine path, step capture/apply, `fUpdateChainModeButton` fallback/sync (jQuery empty-set safe) and the `chainCalc` lang key all stay; default remains algorithmic. Verified live: row absent, manual `fUpdateChainModeButton()` safe, select works with mode `algorithmic`, zero page errors.

- Detached `sec-`/`tert-` in italics (v55 working tree, 2026-11-12): new display-only `fMulerItalicSecTert(html, withN)` (`molview-55.js`, tag-safe + idempotent, letter-boundary guarded so `butan-2-yl`/`isopropyl` never match) applied at four choke points — `fNameCompBox` body (all panel boxes GR/EN/common/sys), the four draft-preview name rows post-escape, the explanation HTML (single + overview scrape), and the final rule-panel HTML with `withN` (covers alkyl/alkoxy tables, `(n-)` headers per owner request, systematic `<small>` notes, and the `ισο-, sec-, tert-` sentence in both languages, post-`RULE_GR2EN` so translation keys still match), plus the overview-table `explainChip` (escape-then-wrap, mirroring the box). Raw engine/oracle strings, `title` attributes, tooltips, TTS text (reads `.text()`), matching and stored data untouched. Verified live: GR/EN boxes (`<i>sec-</i>βουτυλ`, `<i>tert-</i>butyl`, sys `butan-2-yl` correctly plain), box click → highlight + explanation intact, sys toggle, alkyl table rows + note with screenshots; zero page errors.

## [v54] (molecule edit/create draft flow; LIVE, `index.html` → v54)

New parallel file set `mulermoc-nom-54.html` + `js/*-54.js` + `css/*-54.css`, forked from v53. v54 went live 2026-11-04 (was authoring-only before).

### Draft editor applet (v54)
- Dedicated `jsmeEditDraft` applet in pure edit mode by construction (next to the depict-only display applet). Runtime `options()` cannot flip depict/edit (proven in-browser against the bundled JSME), so there is no mode flipping anywhere: the display pipeline never leaves depict, drafts live entirely in the edit applet. The earlier single-applet `options()` enforcement pair was removed.
- Title-bar Edit/New buttons (new `editMolecule`/`newMolecule` icons in `js/ui-icons.js`, left of the gear; `.active` entry, mutual `.btnInactive`, hidden in Present; Edit dimmed with no selection). New `#viewerSettingsBtnDiv` flex row (the shared `.settingsBtn` absolute rule used to stack them).

### Draft session (v54 Stage 2)
- Enter Edit (template = visible variant's MOL) or New (blank canvas); `selectedMol` never touched, Cancel restores via full `fSelectMol`. Sandbox runs algorithmic-or-nothing (stored chains belong to the old atom order); 3D hidden not zapped; naming cleared to a placeholder; radios locked; functional guards in `fSelectMol`/name boxes/step capture plus page-wide `.drafting` dim. Present forces read-only.
- Submit → engine + PubChem preview: empty/cyclic guard (union-find cycle check — core only warns-and-falls back), engine name, verbatim PubChem rows (IUPAC/ether-Common/Systematic, same verbatim-only rule), PubChem SDF 3D via inline `load data` (blob: URLs are rejected by JSmol's file loader online — `fJSmolLoadInlineSDF`; record-without-3D and novel drawings stay 2D-only with an explanatory note, never a failure). Preview renders in the depict SVG view; a Draw button flips back to the editor. Submit/Accept/Draw/Cancel form a freshness state machine with stale detection (live JSME callbacks + authoritative Accept-time SMILES re-check with self-heal).
- Accept: forks stored templates into `custom_*`, updates custom templates in place (key stable, history appended). Readable keys (`custom_2_methylpropane`, systematic preferred, Greek-letter expansion, collision suffix, hash fallback). Duplicate guard (normalized SMILES + PubChem CID). PubChem-3D gate blocks 3D-less accepts (RDKit TODO for local ETKDG generation).
- Manual per-molecule save from a new Ρυθμίσεις row (`MULERMOC_<name>_data.js`, merge-safe `Object.assign` so collected files coexist); boot merge folds them into `nameExamples`. No auto-download; no schema change.
- Expanded structural formula generator for menu labels (`CH3CH(Br)CH3`, `HOOC`/`COOH` end rules, `CH=O`/`O=CH`, keto `CO` drop, `NO2` merge; 24-vector headless matrix green). Menu renders a key fallback for formula-less entries and rebuilds on Accept (grouping switches already did).

### Draft flow fixes (v54, live day)
- Inline SDF 3D for drafts and accepted customs (`fJSmolLoadInlineSDF`, `load data ... end`): JSmol's `load <url>` rejects `blob:` URLs online (remote `j2sPath`/`serverURL`), so Blob-URL loading was replaced everywhere SDF text is at hand.
- Edit identity rule: an Edit that redraws the SAME molecule updates the custom entry in place (CID-first, normalized-SMILES fallback); an Edit producing a different molecule always forks a new `custom_*`; stored (141) templates are never overwritten (same-molecule redraw of stored blocks as a duplicate). Accept-button label (`Update`/`Accept`) follows the runtime decision; the dup guard excludes self only on the true update path.
- Draft bar state machine, hardened: Submit dims once a fresh preview is up and re-lights on Draw; Accept and the Draw flip are lit only in preview view (edit mode dims them); Draw returns to the editor and hides 3D like Edit entry; `molDraftDrawBtn` reads Επεξεργασία; draft-status names the edited variant. The strand this fixes: Submit can never be dead while drawing is possible (every drawable state goes through Draw).
- Toasts: overlapping toasts no longer hide each other early (pending timer cleared on re-toast); `#scenarioToast` is `pointer-events: none` so the faded notice never blocks clicks behind it.
- Chain stepper 3D tracking: per-molecule 2D↔3D heavy-atom isomorphism map translates the adopted chain atom-by-atom (symmetry-safe — neopentane's 6 identical C–C–C paths cycle correctly); signature match then ordinal are fallbacks. Also applied at load-time snap.
- Draft preview now shows the predicted EN name under the GR engine name (sandbox-safe transliteration, PubChem systematic fallback for Greek-common esters/complex ethers) under a "Πρόβλεψη Ονομασίας" title.
- Tri-state name verdicts (`[✓|?|✕]` per predicted name, correct/wrong/unconfirmed): EN auto-checks via the shared oracle comparator when untouched (human always wins); tints (green/red/neutral); reset on resubmit; persisted as `nameCheck` (+ history + save-file header line) so each saved file is labeled eval data for engine work. Accept stays non-blocking with an outcome toast.
- Three-slot 2D derivation at Accept (drawn variant verbatim + generated siblings): drawn MOL in its slot, school-condensed via main-chain linearization, expanded via topped-up explicit H, skeletal via JSME-first ladder (display applet → edit applet on PubChem canonical SMILES, built-in zigzag as guaranteed fallback; each rung validated at acquisition so a bad rung can never strand the ladder) with drawn-geometry fallback; update-in-place rewrites all three slots; the accepted menu row is marked, grouped open, and scrolled into view.
- Linearize button (`Γραμμικοποίηση`/`Linearize`, school slots only; renamed from Beautify/Ομορφοποίηση): rewrites the canvas with the linearizer, marks stale so resubmit recaptures. Shares one sandbox engine pass with Submit (`fMolDraftSandboxAnalyse`, chain rebuild included) — the earlier split caused pre-submit beautify to lay out on the template's stale chain. Shared core factored into `fMolDraftAutoTidy` (read → sandbox → linearize → write back → re-read).
- Auto-linearize (Ρυθμίσεις `Αυτόματη γραμμικοποίηση`, default on): school drawings are tidied to the canonical linear layout automatically at the start of Submit, before the naming run — preview and stored MOLs always come from tidied geometry, with no extra submit cycle. Skeletal drafts pass through untouched (zigzag path owns that slot). Manual Linearize button only shows when auto is off.
- Drawing master switch: the old `Επεξεργασία/Σχεδίαση 2D` Ρυθμίσεις checkbox is now "Σχεδίαση και προσθήκη μορίων" (default on, entries visible at boot); Edit/New entries exist only while enabled, mid-draft toggle blocked, Enter refuses while off.
- Canonical SMILES end-to-end (no extra fetch — already in the PUG payload, now propagated): `fEnrichMolWithIUPAC` + Accept store `canonicalSmiles`; the skeletal JSME rungs depict canonical-first (canonical input order → reproducible layout), drawing SMILES as fallback; molecule info panel shows canonical SMILES with copy, and SMILES + IUPAC names link to the PubChem compound page when a CID exists.
- HOOC orientation fix: the linearizer's terminal chain branches now lean outward in x, so the geometry-based HOOC/COOH test decides correctly on both ends (was: tied at anchor x, always forward COOH — the reported "CH2 on the carboxyl carbon" was this overlap artifact on C2, not an H-count bug).
- Ether links stay linear: R-O-R oxygen on a terminal chain atom is laid out horizontally outward (same outward-lean family as the HOOC fix) instead of kinking the R groups orthogonal.
- Condensed slot hardening: hand-drawn explicit H are stripped before storing condensed (the overlay adds implicit H itself, so kept H would double-render); expanded generation unchanged (strip → linearize → top up).
- V2000 counts-line located by shape, not position: JSME depict output uses a 2-line header (counts at index 2) vs 3-line stored files — `fParseMolV2000` (plus `fMakeAnnotatedSkeletal` and the horizontal-equivalent chain check) now scans for the counts line instead of hardcoding index 3. Without this every JSME rung failed validation and the ladder always fell through to drawn geometry.
- Depict layout-race fix: `fMolDraftDepictSmiles` is now async — inputs once, then polls `molFile()` (up to 6 reads × 120ms) until the output parses with the drawn heavy-atom count, instead of a same-tick read that caught JSME mid-layout (truncated ~151-char stubs, `heavy 9 vs 0`). `fMolDraftAccept` is async (sole caller is a fire-and-forget `onclick`, so safe); `fParseMolV2000` additionally fails closed on truncated input (body-length check, non-empty element fields, no phantom `C@(0,0)`). Cache-busters bumped to `?v=54.3` so mixed old/new file versions can't recur. Verified live: the `display(canon)` rung now wins via read-until-stable (`depict settled`, `skelSrc=display`), builtin remains as fallback.
- 2D bond-length vars (hardcoded, owner-tuned): `MOLGEN_CC_LEN = 1.0` (all heavy–heavy bonds in every slot) + `MOLGEN_CH_LEN = 0.5` (half of C–C, against branched-alkyl H overlap) in `core-54.js`; linearizer, zigzag and expanded H top-up read them (was: hardcoded `1.17` / `0.78`). Headless-verified: linearized + zigzag C–C uniform at CC, topped-up H all at CH. Stored 141 keep their geometry. Headless H–H overlap sweep (141 regen-expanded MOLs, non-vicinal H pairs): CH=0.5 least-bad (worst 0.170, 3 complex branched offenders) vs 0.004–0.156 at 0.55–0.78; stored hand layouts clean (min 0.321) — residual collisions are bisection *placement* on canonical orthogonal layouts, not length; collision-aware placement queued as the real fix. Cache-busters `?v=54.5`.
- Per-mode C–C pixel equalizer (`molview-54.js`): JSME rescales each loaded MOL by whole-input bond statistics (measured: uniform MOLs render 1.40 regardless of stored scale — butane 0.825→1.40, customs 0.10→1.40; mixed heavy+H MOLs inflate: expanded 2.17–2.36), so expanded rendered bigger C–C than condensed from identical stored skeletons. New `fMol2DModeScaleFactor()` (= meanAllBonds/meanHeavyBonds of the loaded MOL, 1.0 when heavy-only) feeds `fMol2DModeScale()`/`fApplyMol2DScale()`; all display scale writes (`fLoadMol2D`, `fReapplyZoomScale2D`, both scenario apply sites) route through it — user zoom stays in `molZoom2D`, factor recomputes per load, nothing stored. Expanded-only label compensation (`fApplyMol2DFont()`, boot base 9, clamp 7–20, reset elsewhere): the scaled-down view shrinks atom labels with it, so the font counter-scales to condensed pixel size; set before `readMolFile` in `fLoadMol2D` (first paint correct) and re-asserted on every scale write. Same treatment for overlay numbering (`fShowNumbering`: font 380→380/factor clamp 296–844, stroke + anchors scaled, expanded only; other modes byte-identical output). Collision-aware H placement (`fGenExpandedMol` + `MOLGEN_H_MINSEP = 0.4`): each new H tries angular gaps largest-first and takes the first clearing 0.4 against placed non-vicinal atoms (maximin fallback); clean molecules keep byte-identical coords, only colliding placements move. Symmetric-splay refinement: when the offender is a placed H, both rotate ±δ (equal/opposite, bond lengths kept) so each stays near its ideal sector instead of one jumping sides. Headless sweep: CH=0.5 global min 0.404 with zero sub-0.25 pairs; with splay ALL of 0.5–0.78 clear 0.4 (0.55→0.413, 0.6→0.443, 0.65→0.455, 0.7→0.403, 0.78→0.404). Headless-verified under the depict model: every expanded test case equalizes to exactly 1.40 (condensed level); methane-style H-only MOLs fall back to 1.0. Edit-applet/draft-preview scale writes untouched (true coords there). Cache-busters `?v=54.12`.
- New ignores the 2D radio (always full triple generation; heavy skeleton linearized at Accept so hand lengths land on `MOLGEN_CC_LEN`); Edit updates only the edited slot in place on same-molecule redraws (history `updated-slot:<variant>`, siblings byte-untouched; skeletal still via ladder, never verbatim). Fork ⇒ full generation (New always + Edit-different: `drawnVariant` ignored, linearize → top-up → ladder; outcome-based, not entry-based). Edit producing a different molecule asks via confirm ("fork as new", stored source untouched). Edit skips auto-tidy (custom deltas survive Submit→Accept verbatim; manual Linearize stays explicit). Stray-H guard at Edit-expanded Accept (H32 class: flags H beyond 1.75× the drawing's min H-bond + unbonded H; 0/141 stored expanded flagged, H32 synthetic flags exactly). Draft bar names the contract at entry + preview (same/different hint). Cache-busters `?v=54.12`.
- OpenClatura second oracle, Phase 1 (display only): `fFetchIUPAC_OC` (`iupac-54.js`, `/name?smiles=` + `format=json`, parser verified live against CCO/benzene/garbage incl. 422 shape; single attempt, fail-soft, no bulk) feeds an "IUPAC (OpenClatura)" row (OPSIN status shown only when unmatched) in the molecule info panel (select-time fetch via `fLogMolSelectWithOC`, cached on entry, molecule-guarded repaint) and in the draft preview (post-PubChem, canonical-first SMILES — speaks on no-record amber drafts), persisted as `openclaturaEN`/`openclaturaOpsin` on accepted customs (saved files carry it; header untouched). Verbatim display only — no verdicts, no auto-correction (Phase 2: shared-comparator second verdict). 4 new lang keys (labels identical GR/EN; `molInfoOCMissing`/`draftOCFetching` translated). Cache-busters `?v=54.13`.
- OpenClatura second verdict, Phase 2: `fMatchENvsOC` pure comparator + `fMatchEngineEN_OC` entry wrapper + `fValidateENAgainstOC` batch table (`name-en-54.js`, `[EN-VALIDATE-OC]`/`[EN-MISMATCH-OC]`, headless-verified incl. stereo-strip). Live `OC` badge + outline on the name panel (EN only, `verdict-oc-*` classes composing with PubChem fills, combined tooltip; painted at build and in place via `fMulerOCVerdict`/`fMulerApplyOCVerdict`/`fMulerOCFetchDone`) and a read-only ✓/✕/? glyph on the draft-preview OC row — verdicts never merge, engine names never auto-correct. 4 new lang keys (`ocMatchTip`/`ocMismatchTip`/`ocMissingTip`/`ocPendingTip`, translated). REVIEW §O stubbed pending a live run. Cache-busters `?v=54.14`.
- Merged display verdicts (owner choice): OC accepted as valid even against PubChem — draft auto-check is OR (PubChem 3-way via shared `fMolDraftPCMatch` helper, or OC `fMatchENvsOC`; untouched-only; source recorded as `enAutoSource` in `nameCheck` + save-file header), both oracle rows carry read-only ✓/✕/? glyphs (`draftPCMatchTip`/`draftPCMismatchTip` added), name panel stays untinted when either oracle agrees (red only on disagreement, amber/lavender rules unchanged), green OC-match badge removed (match = quiet; mismatch/missing badges stay). Batch REVIEW tables stay per-oracle; GR untouched. Cache-busters `?v=54.15`.
- Stale-marker fix: each oracle completion hook recomputes both markers (`fMulerOCFetchDone` re-runs the PubChem apply first so a build-time red clears once OC data lands; `fMulerENFetchDone` re-asserts the OC marker whose tooltip the PubChem repaint would wipe). Cache-busters `?v=54.16`.
- Draft hardening + engine strictness (2026-11-06): Accept gains `_epoch`/`_submitId` guards + `accepting` re-entrancy block (no ghost Accept after Cancel during depict polls; Draw mid-fetch invalidates in-flight oracle/3D so the old drawing's oracle never paints the new canvas); fork/stray-H confirm callbacks re-validate identity and release the lock. Oracle HTML injection closed (`fMolDraftEsc` now escapes `"'`; verdict tips + bar labels escaped). Depict restore routes through `fApplyMol2DScale()` (no scale/font drift after skeletal rungs); sandbox sync uses the equalizer too. Inline-SDF loader rejects `end "model.sdf"` terminator lines and surfaces the pending-3D path when JSmol is not live instead of recording an invisible 3D model. Engine: `fGuessNameEN_simple` honors all 20 stems (was `>10`), `EN_ALKYL`/`EN_MULTIPREFIX` extended to C20, `MOLGEN_*` frozen to `const` (divergent `typeof` fallbacks removed), `MOLGEN_STDVALENCE` adds S:2/P:3, `fParseMolV2000` fails closed on non-finite coords, maps V2000 aromatic type 4 → single (connectivity preserved for the ring-reject) and drops other bond orders outside 1..3. Fork-accepted customs now set `openclaturaDone` like the update path.
- Draft preview carbon labels (2026-11-06): the sandbox sync now feeds the display applet `[C]`-annotated MOL (`fMakeAnnotatedSkeletal`, same as `fLoadMol2D`), so the linear preview renders C labels + H counts instead of a bare skeleton; engine-safe (JSME normalizes to label `C`, atom order untouched). `_acceptSkel` strips `[C]` echoes before skeletal-slot storage. Cache-busters `?v=54.18`.
- OC outline OR fix (2026-11-06): a plain PubChem side now suppresses the `verdict-oc-mismatch` outline in `fMulerApplyOCVerdict` (either oracle agreeing = white/correct, e.g. propanedioic/propanenitrile) — the one-way gap in the merged-verdict rule; first attempt checked a nonexistent `status === "match"` (`fMatchEngineEN` emits systematic/retained/title), corrected to `fMulerVerdictState(key, true) == null` as single source of truth. OC disagreement stays on record (console, info panel, REVIEW tables). Cache-busters `?v=54.17`.
- OC badge removed (2026-11-06): the `OC` pill (`::after` on `.nameCompContainer`) is deleted, not hidden — mismatch keeps its red outline + combined tooltip, match/missing have no visual marker.
- Linearizer overlap fix (2026-11-06): `fLinearizeMol` gave every extra fork the identical +90° rotation, so two methyls of one tert-butyl centre landed in perfect overlap; adjacent bulky branches compounded it. Extras now alternate +90°/-90° then ±45° diagonal relief (length-preserving), chain neighbours stagger opposite sides (isolated branches unchanged), and an occupancy guard (`LIN_MINSEP = 0.3×CC`, claimed + placed) with pop-time recheck falls through to the next free angle — clean molecules keep byte-identical coords, only colliding placements move. Verified on a synthetic adjacent-di-tert-butyl graph (min non-vicinal heavy–heavy distance 0 → 1.0×CC).
- Review follow-ups v54.19 (2026-11-07): OC transport errors now distinct from no-answer (`openclaturaErr`: unnameable/4xx → quiet amber `molInfoOCMissing`/`ocMissingTip`; timeout/network → lavender `molInfoOCError`/`ocErrorTip`/`draftOCError`; verdict state `error`, OR-suppressed like `missing`). `fFetchIUPAC_OC` gains internal 150ms throttle gate (documented 10 req/s/IP) + 8s `AbortController` timeout; success chatter gated behind `window.MULER_DEBUG` (failures stay `console.warn`). Fork/stray-H confirm callbacks re-validate `_epoch`/`_submitId` (same draft object survives Draw with bumped `_submitId`, so identity-only checks could accept a stale dialog). `fParseMolV2000` maps V2000 aromatic type 4 → single (dropping it disconnected rings and defeated the draft ring-reject; acyclic-only drafts never reach H generation). `_acceptSkel` fails closed when a `[C]` echo survives stripping (rejects the rung, never stores contaminated MOL). Draft status hint HTML-escaped in `fMolDraftClearNaming`. Order-ignorant 2D↔3D fallback now `console.warn`s (REVIEW can tell strict maps from fallbacks). Expanded-label sizes named (`MOL2D_FONT_BASE/MIN/MAX`, values unchanged). Cache-busters `?v=54.19`.
- Blue Book EN audit fixes, v54.20 (2026-11-07, QMul HTML source, same 2013 V3): C20 stem `eicos*` → **`icos*`** (Table 1.4 P-14.2.1: 20 = *icosa*; `icosane`, `icosyl`; 7 sites in `name-en-54.js` + `iupac-54.js` shape regex; no 141 impact). Retained-acid oracle normalization: new general pattern in `fResolveSystematicEN` maps oracle `X formate/acetate/propionate/butyrate` → systematic `X methanoate/ethanoate/propanoate/butanoate` (functional-class PINs keep retained stems; engine builds systematic alkyl alkanoates) — PIN-correct `tert-butyl methanoate` now matches; substituent rows (`isopropyl ethanoate`) stay red correctly. Elision comments re-cited P-14.4 → **P-16.7.1(a)** (behavior unchanged, verified against *pentanal/butan-2-one*). Locant policy settled by P-14.3.4.2(b)(d) (*ethanol*, *propene* PINs): engine omissions are PIN-correct, no code change; 2-methylpropene §N row is stale (rule fires on stored slots → `2-methylprop-1-ene`), expected to clear on re-run. §C documented with exact refs (isopropyl/sec-butyl/isobutyl general-only P-29.6.2.3/P-57.1.3; *tert-butyl* preferred P-57.1.2). Cache-busters `?v=54.20`.
- Blue Book EN follow-ups, v54.21 (2026-11-07): EN-alphabetical substituent order (P-14.5.1) in `fPopulateEngineENFromGreek` + `fNameENBoxes` — school data arrives in Greek-alphabetical order, which diverges from Latin order for pairs like chloro/fluoro or hydroxy/alkyl; the two substituent groups now swap (locants travel with their group) when the transliterated names are out of Latin order. Box ids stay attached to content (highlight/explain mapping untouched); swap branch carries explicit separators so the joined row reads cleanly. No-op on all 141 molecules (verified against `slots141.json`); 2 synthetic vectors prove the swap. Rank-table consolidation: single `gFunctionalGroupsOrder` const (P-41 seniority) — the shadowing `functionalGroupsOrder` let/reassignment removed, zero references left. Cache-busters `?v=54.21`.
- Traditional/Systematic substituent toggle, v54.22 (2026-11-07, QMul Blue Book source): EN name panel gains a `Παραδοσιακή|Systematic` radio (same pattern as the ether IUPAC/Common toggle, shown only when a systematic variant exists that differs; "Traditional" per the Blue Book's own term for retained names, P-10 — avoids colliding with the ether Common (= PubChem common name) concept). Systematic variant maps retained substituents (`isopropyl→propan-2-yl`, `isobutyl→2-methylpropyl`, `sec-butyl→butan-2-yl`, `isopropoxy→propan-2-yloxy`, `sec-butoxy→butan-2-yloxy`; `tert-butyl` stays — preferred, P-57.1.2) with P-16.3.4(a) parens for multiplied locant-bearing groups (`4,4-di(propan-2-yl)` — matches the PubChem PIN; exposes the OpenClatura `bis(propan-2-yl)` over-application as an oracle-side error, see REVIEW §Q). Changed boxes get a tint + "Traditional form: …" title; verdicts/OC marker follow the displayed variant; highlight mapping untouched (ids travel with content). Traditional stays default; per-molecule, session-persistent, travels with scenario steps (absent = school). Paint-order fix: the systematic variant is computed before the first panel build (it was missing on cold select until a rebuild). Explain/narration stay school (documented limitation). Name-settings panel rows: buttons row first, then one row per control set (ether radios, subst radios, stepper) instead of the shared left cell; ether/subst radio groups labelled (`Αιθέρες:/Ethers:`, `Υποκαταστάτες:/Substituents:`). Cache-busters `?v=54.22`.
- Decorated-branch naming + fail-closed locants, v54.23 (2026-11-07): the `0,0-dichloro` bug (off-main-chain hetero → `indexOf()+1` = locant 0) is fixed at the root — new `fMainChainLocant` (1-based locant or `null`) + `fDeclineNaming` guard all 7 naming-output sites (halogen, nitro, ketone/alcohol O, multi-FG substituents, branched-alcohol OH, unsaturated-ketone O, C–C multi-bond locants); unclaimed off-chain hetero now declines to the existing "engine failed" path (all three `fGuessName` callers already catch) instead of emitting a wrong-but-plausible name. Halo/nitro single-FG molecules gain substituted-alkyl branch naming (v1: single-hetero saturated acyclic branches only — `χλωρομεθυλο`, `2-χλωροαιθυλο`, nitro analogs; multi-hetero/unsaturated/non-halo branches stay declined): longest carbon path from the attach atom, Greek parens iff multiplied AND locant-bearing (`διχλωρομεθυλο` vs `δι(2-χλωροαιθυλο)`, P-16.3.4(a) analogue; bare `διισοπροπυλο` untouched), merged Greek-alphabetically with direct/plain groups (legacy byte-identical when no decorated branch exists). EN side: transliteration composes from existing maps (no new pairs); systematic slot upgrades multiplied substituted stems `di/tri/tetra` → `bis/tris/tetrakis` + parens (`4,4-dichloromethyl…` → `4,4-bis(chloromethyl)heptane`, matching the PubChem PIN for the reported molecule; paren-aware hyphen split so `di(2-chloroethyl)` survives segmentation; `yl$` anchor keeps direct `dichloro`/`dinitro` bare). The reported molecule now names school `4,4-διχλωρομεθυλοεπτάνιο` / systematic `4,4-bis(chloromethyl)heptane`. No-op proven on all 141: zero `0`-locants in `slots141.json`, 70/70 stored MOLs scanned (zero off-chain halo/nitro, zero bridging halogens, zero decorated branches), slots contain no decorated-like content, and the 2 direct-dihalo molecules (`διχλωρο`, `τριχλωρο`) stay bare under the fixed rule. New Greek word forms await P3 blessing before UI exposure is claimed. Cache-busters `?v=54.23`.
- Draft preview systematic EN row + either-variant auto-check, v54.24 (2026-11-07): the v54.23 school transliteration (`4,4-dichloromethylheptane`) is actively ambiguous (`dichloromethyl` already denotes –CHCl₂), and the draft preview showed only that form — the systematic `bis(...)` variant lived solely behind the `?lang=en` name-panel toggle, and the oracle auto-check compared school-only, so the reported molecule could never auto-validate. Submit now also computes `fPopulateEngineENFromGreek("__draft__", "sys")` (`engineEN_sys`, same store-back guard); the preview shows a second Systematic row when it differs (Traditional first, shared verdict state); PubChem 3-way + OC auto-checks and both read-only row glyphs match school OR systematic, with `enAutoSource` extended (`pubchem-sys`/`openclatura-sys`) through the save-file header. Traditional default unchanged; no panel-toggle changes (post-Accept EN path offers the variant — browser-confirmed 2026-11-07: both preview rows show, auto-check green, toggle offers the bis form; full 141 EN sweep not yet run). Cache-busters `?v=54.24`.
- Save-all custom molecules, v54.25 (2026-11-07): `#customMolSaveBtn` ("Λήψη .js") downloaded only the selected custom molecule and stayed disabled otherwise. It now downloads one file per session-new custom molecule in a single press (same per-file format/headers/filenames — each file stays individually loadable). Provenance: Accept marks every key it writes (forks + in-place slot updates); untouched boot-loaded file customs are skipped since their files exist; stored 141 excluded as before. Button enables whenever this session drew anything, independent of selection. Chrome may show a one-time "multiple automatic downloads" permission prompt when several files queue from the single click. Cache-busters `?v=54.25`.
- Save-all bundle file, v54.26 (2026-11-07): the v54.25 per-file loop lost all but the last file on browsers set to "ask where to save each file" — N Save dialogs fired in one tick stack and supersede each other. Save-all now writes a single `MULERMOC_custom_<date>_<n>mols_data.js` bundle holding one merge-safe `Object.assign` statement per session-new molecule (same JSON bytes as single files, human-splittable section comments). One download = one Save dialog under any browser setting; dropping it into `js/` + registering works like single files. Provenance/enable rules unchanged. Cache-busters `?v=54.26`.
- Bilingual footer credits, v54.27 (2026-11-07): `fShowCreditLibs` rebuilt into titled sections (about / chemoinformatics libs with JSME+JSmol links / team + supervisor / MSc program) driven by 9 new `lang-54.js` keys (`creditTeam…creditSupervisorLabel`, GR+EN) with a hardcoded bilingual fallback; dead first-assignment block removed; `rel="noopener"` on external links. CSS: stacked centered `.creditsContainer` + `.creditsLib/.creditsTitle/.creditsAbout` styles, fluid `#creditsUs` height. Review fix: `&bullet;` → `&bull;` (the former is not a valid entity and rendered literally). Cache-busters `?v=54.27`.
- Footer excluded from viewer budget, v54.28 (2026-11-07): the content-driven v54.27 footer (~300px vs the old fixed ~100px) is subtracted live in `fViewerHeights2D3D`, costing each viewer half its growth (sim: 265→165px each at 800px viewport with both viewers on "Full", while single-viewer stayed usable — exactly the reported symptom). The footer no longer enters the budget at all; the page scrolls for the excess. Single-viewer path and settings untouched. Cache-busters `?v=54.28`.
- Spurious Traditional/Systematic toggle on cold select, v54.30 (2026-11-07): the sys variant was computed before the name panel builds but school `engineEN` only after — on a molecule's first select the toggle compared the fresh sys string against a stale/undefined school name and showed on nearly every molecule (then vanished on rebuild). Both variants are now computed before the build (school call moved up; the later duplicate removed — `getMolData` touches only the debug readout). The chain stepper also refreshes both variants after `fGuessName(true)`, so toggle/boxes/verdicts follow the stepped chain. Toggle logic and Traditional default unchanged. Cache-busters `?v=54.30`.
- Product naming + WIP banner + credits (owner commit `926768f`, naming corrected 2026-11-08 — see below): platform is **Molwave**; **MuLERMoCs** retained as the research-framework codename (README + project plans). (`Namelecule` is a separate variant by Yiannis, not the product name.) Dismissible dev WIP notice banner (budgeted in-flow while visible — compatible with the v54.28 footer exclusion) + bilingual credit updates. This entry also carries the `?v=54.29` bump (shipped CSS/JS changed). Cache-busters `?v=54.29`.
- Κοινή|Συστηματική toggle (Greek systematic substituents), v54.31 (2026-11-08): the EN Traditional/Systematic toggle gains its Greek counterpart — school retained forms stay default (`ισοπροπυλο`, `διισοπροπυλο`, `sec-βουτυλο`…), systematic substitutive forms on demand (`2-προπανυλο`, `δι(2-προπανυλο)`, `2-βουτανυλο`, `2-μεθυλοπροπυλο`, alkoxy `2-προπανοξυ`/`2-βουτανοξυ`; `tert-βουτυλο` stays, P-57.1.2). Render-time slot transform (no stored variant — the v54.30 staleness class cannot recur); same shared `substNamingMode`, language-exclusive radio, same box ids (highlight/explain untouched), changed boxes tinted with `Κοινή μορφή: …`; digit/paren sys names use the whole-box fallback like decorated/EN-sys. Draft preview gains a Συστηματική row when it differs (shared GR verdict, GR manual-only, no save-schema change). Theory tables document both: alkyl `<small>` notes gain `· Συστ.: …`, alkoxy rows gain `Συστ.: …` (GR mode only, no new rows). New Greek word forms follow the v54.23 P3-blessing practice (`2-προπανυλο-` pattern user-confirmed). Common render byte-identical (transform runs only in sys mode). Cache-busters `?v=54.31`.
- Greek systematic refinement + radio-only-if-needed, v54.32 (2026-11-08): two follow-ups. (1) The toggle compared transformed≠common per slot, but the transform coerced `null`→`""` — slot 3 (`comp0bText`, null on single-group molecules) and slot 10 (`compAlcoholEster`, null on all non-esters) flagged phantom changes, so the toggle showed on all 141 molecules; empty slots are now preserved as-is (13 genuine toggle candidates remain). (2) Numbered forms revised per user choice (a): EN-aligned internal locants — `προπαν-2-υλο`, `βουταν-2-υλο`, `προπαν-2-υλοξυ`, `βουταν-2-υλοξυ` (`2-μεθυλοπροπυλο` unchanged, EN locant-first); single renders bare (`3-προπαν-2-υλο…`, no stacking), multiplied keeps parens. Theory notes updated to the revised forms. Cache-busters `?v=54.32`.
- Systematic Greek stays atomic in slot 3, v54.33 (2026-11-08): the option-(a) internal-locant forms (`προπαν-2-υλο`) pass the branch splitter's odd-length Greek/digit/Greek check, so a systematic slot-3 group shredded into 2–5 boxes (`προπαν|2|υλο`, fused mis-pairings) and piece lookup by shredded name matched no branch group — no highlight, no numbering. The slot-3 split is now skipped for systematic text (whole `comp3` box stands: one component, standard click mode; global-based explain/highlight/numbering work unchanged, explanation text stays common). Unchanged slot 3 still splits exactly as common. Cache-busters `?v=54.33`.
- Systematic slot-3 splits sys-aware, v54.34 (2026-11-08): the v54.33 whole-box fallback merged fused multi-group slots (`προπαν-2-υλο-4,5-διμεθυλο` rendered as one component with a grouped explanation). Split the *common* fused text for group boundaries and transform name pieces instead — `[προπαν-2-υλο][-4,5-][διμεθυλο]` through the standard piece loop, ids and positional lookup unchanged, so click → highlight + numbering + explain work with zero dispatch changes (no new modes). Changed name pieces get the diff-mark; common-unsplittable fused strings (sec-/decorated-parens) keep the whole-box fallback. Single-group sys slot-3 was already atomic. Cache-busters `?v=54.34`.
- Systematic names nest in parens after locants, v54.35 (2026-11-08): a bare systematic name with an internal digit right after a parent locant run (`2-προπαν-2-υλο`) is ambiguous, so the alkyl box nests it — `-2-(προπαν-2-υλο)-` — whenever the preceding component is a number locant (`fGRSysNeedsParens`: changed + digit-bearing + paren-free + non-empty digit locants before it; multiplied/decorated already carry parens, tiny chains and the locant-free ester tail stay bare). Applied uniformly in panel boxes (slot-1, slot-3 pieces and whole-box fallback) and the joined preview name. Toggle visibility, tips, euphony, EN, Accept untouched. Cache-busters `?v=54.36`.
- tert-butyl systematized in both variants, v54.38 (2026-11-08): at the owner's request the toggle shows the fully substitutive construction for teaching, in both languages — `EN_SYST_SUBST += tert-butyl→2-methylpropan-2-yl`, GR `tert-βουτυλο→2-μεθυλοπροπαν-2-υλο` (+ λ-form; multiplied via the existing parens rule). Deliberate, recorded divergence from the preferred-prefix policy (P-57.1.2): EN systematic will now differ from PubChem systematic on tert-butyl molecules, same standing as the noted OpenClatura bis case. Draft auto-check unaffected (school half still matches retained/title). Teaching case: `CC(C)(C)OC=O` (`tert_butyl_methanoate`: school `tert-butyl methanoate`, sys `2-methylpropan-2-yl methanoate` / GR sys `2-μεθυλοπροπαν-2-υλο...`). 14 rows gain variants per language; everything else byte-identical. Cache-busters `?v=54.38`.
- Systematic internal numbering for O-linked alkyl fragments, v54.39 (2026-11-08): on-canvas numbers now follow the substituent's own numbering — the attachment atom carries the free-valence locant (2 for propan-2-yl), the parent chain runs sequentially outward, and a sub-branch takes the next free number (isobutyl shows 1, 2, 3, 4) so every shown atom stays traceable. Applies to ester alcohol/acid parts and ether alkoxy groups (2D + 3D); straight chains are byte-identical by construction (fixed-point check), branched/unsaturated/cyclic fragments fall back to today's order. Highlight and TTS/narration untouched; numbering is identical in both languages and toggle states (rules don't toggle). Cache-busters `?v=54.39`.
- Locants-box explanation scoped to the selected alkyl, v54.35 (2026-11-08): clicking second-group locants (`comp0b`) described ALL remaining groups ("πρώτης από τις υπόλοιπες… (ισοπροπύλιο στις θέσεις 2 · μεθύλιο στις θέσεις 4, 5)") while 2D/3D highlight already narrowed to the first one — text and highlight disagreed. The explain path now narrows identically (first-of-rest members only), so the existing single-group sentence fires and multi-group behaves exactly like the single-group case. Numbering, highlight, rule table, EN (same bilingual sentence), preview/Accept untouched. Cache-busters `?v=54.35`.
- sec-butyl/sec-butoxy unreachable in EN systematic map, v54.37 (2026-11-08): `EN_SYST_SUBST` has held `sec-butyl→butan-2-yl`/`sec-butoxy→butan-2-yloxy` since v54.22, but `fSystematicSubstSlot` split on hyphens before whole-word lookup, tearing `sec-butyl` into `["sec","butyl"]` — the entries could never fire (bare `isopropyl`-style names have no hyphen, which is why only those were ever seen working; found via the all-classes EN coverage audit, 13/14 rows green). Shield `sec-`/`tert-` hyphenated forms before the paren-aware split (same protected-prefix idea as `fSplitENBranch`), restore per segment, run the unchanged checks: bare/multiplied/fused `sec-but*` now map (`butan-2-yl`, `di(butan-2-yl)`); `tert-*` still falls through by design (preferred prefix). 141-row scan: exactly one output changes (`sec_butyl_ethanoate` fixed; `tert_butyl_methanoate` provably untouched). Cyanide/amine single-FG and multi-FG drop plain alkyl branches in Greek (`fSupportsAlkylBranchPrefixes` gates them out) — no retained name arises there to systematize; pre-existing engine limit, separate from toggle coverage. No amine single-FG molecules in the 141. Cache-busters `?v=54.37`.
- EN systematic slot-3 shredding + locant-preceded parens, v54.40 (2026-11-08): systematic `propan-2-yl` rendered as 3 boxes (`propan` + `-2-` + `yl`) — the EN slot splitter ran on the already-transformed sys text, so the internal locant validated as a group boundary. Fixed sys-aware (mirrors GR v54.34): split the *school* text for group boundaries (`fSplitENBranchSys`), transform each name piece individually, keep locants; school-unsplittable keeps the whole-box fallback (never a wrong-but-plausible split). Single locant-bearing sys names now nest in parens when preceded by number locants (`4-(propan-2-yl)-…`, fused `3-(propan-2-yl)-2-methyl…`, `2-(propan-2-yloxy)-…`; new `fENSysNeedsParens` mirrors GR v54.36 — differs-from-school + digit-bearing + paren-free + digit locants before it; leading ester slots and locant-free positions stay bare). Applied uniformly in sys panel boxes (slot-1, slot-3 pieces and whole-box fallback, slot-10) and the joined `engineEN_sys` (single source of truth — boxes and joined agree). School render byte-identical (all new branches `sys`-gated; sort keys strip parens). Headless-verified: esprima clean, sys transform idempotent (20 vectors), 141 scan shows 14 sys-differing slots (unchanged set) with 9 paren gates firing; oracle impact nil (only `tert_butyl_isopropyl_ether` has a PubChem record among the 9, red before and after; leading ester slots stay bare and green). Cache-busters `?v=54.40`.
- Alphabetical branch order in EN + GR systematic names, v54.41 (2026-11-08): systematic `2-ethyl-3-(propan-2-yl)-6,6-dimethylhept-2-en-4-ynedioic acid` misordered — the v54.21 two-group swap never reached *inside* fused slot-3 (correct: `2-ethyl-6,6-dimethyl-3-(propan-2-yl)…`). Full group sort now (slot-1 group + every slot-3 piece, by DISPLAYED name per language/variant, locants traveling with their group, box ids traveling with content, separators positional) in EN name boxes + joined `engineEN` (both variants) and GR systematic panel + joined preview; GR common untouched (core already emits Greek order). Sort keys upgraded for P-14.5.2 (compound substituents sort by complete-name first letter — `difluorobutyl`/`bis(chloromethyl)` under d/b; verified against the QMul Blue Book P1.html: P-14.5.1 simple di/tri/tetra ignored, P-14.5.3 italics only break ties, P-14.5.4 identical letters fall back to lowest locants, P-15.1.7.1.5 carries locants). The v54.21 swap stays as the fail-closed legacy fallback (sorter-null ⟹ today's exact output, incl. middle order and empty-locant shapes). Headless-verified: esprima clean; old-vs-new sort keys agree on all 141 swap decisions; new-vs-legacy end-to-end (boxes + join pre) shows exactly the 4 EN-sys fused rows reordering (4 EN-sys swap rows byte-identical via the new path; EN school and GR common byte-identical everywhere); 8 GR-sys rows reorder (4 fused + 2 heptanol/dione + 2 ethers); zero oracle flips (no records on reordered rows); no euphony spans in any pre-section (all 141, both variants); click→piece→highlight mapping preserved on reordered rows (traveling ids); synthetics cover middle-fallback, tie-break, compound keys, empty-loc gate, G1-absent. Noted limitations: G1 strictly inside pieces falls back to legacy (unattested); non-halo alkyl-substituted multiplied compounds sort simple (narrowed P-14.5.2 limitation). Cache-busters `?v=54.41`.
- Title-bar Save-all entry + footer credits polish, v54.42 (2026-11-08, co-editor): the Settings save-all (`fMolDraftSaveAllCustom`, one bundle file since v54.26) gains a title-bar entry (`#saveMolBtn`, `saveMolecule` icon in `ui-icons.js`, `saveNewMols` bilingual string + tooltip; hidden entries + inactivity state follow the drawing master switch and the save-button state mirror; hidden in Present mode; CSS sizing/cluster/presenting rules). Footer credits pass: `&bullet;` separators (`ΑΠΘ &bullet; 2025-26`, `2D/3D Viewers and Editors`), `creditsTitle2` class + color, link-label copy (`JSME:`/`JSmol:`/`Openclatura:`/`PubChem:`), `#ruleContainer .ruleText` block. Oracle side: OC fetch passes `verify=0`; the red OC-mismatch panel outline is disabled (rule commented out — mismatch stays on record in console/info panel/REVIEW tables). Headless-verified: esprima clean on all touched files; cross-reference check (icon key, button id, lang key + fallback, CSS var/class definitions, OC fetch URL). No naming-engine changes (naming boxes/join untouched). Cache-busters `?v=54.42`.

## [v53] (English version: full UI + molecule naming in English, Greek default preserved)

New parallel file set `mulermoc-nom-53.html` + `js/*-53.js` + `css/*-53.css`, forked from v52. Single codebase with `?lang=` toggle (no `-en` file fork); Greek remains the default. Scenarios stay author-language; new EN scenarios to be authored later by teachers/MSc students.

### Molecule info panel (v53)
- Info button left of the naming gear (icon from `imgs/info-svgrepo-com.svg`): opens `#moleculeInfo` with the cached SMILES (copy button included), the verbatim PubChem IUPAC name, a gated systematic row (locant-shaped `systematicEN` only, e.g. `methanoic acid` but never `*yndioic`-style artifacts), and — for ethers — a Common row showing the verbatim PubChem Title *only* when it actually looks like a common ether name (ends in "ether"); systematicTitles are skipped, never translated or locally reconstructed. Pending (`fetching…`), no-record and offline states; in-place refresh on fetch resolve, molecule-guarded. Live-only toggle, no scenario-schema change. GR/EN labels via `lang-53.js`.
- Sits above the name boxes, so opening it re-pins the floating Explain sheet (same helper as the settings panel).

### JSmol cold-boot robustness (v53)
- All `Jmol.*` calls go through fail-closed `fJSmol*` wrappers (pending-3D note instead of throwing), so a slow/blocked CDN can no longer abort molecule loading after the 2D paint — naming, menu and selection always complete. A readiness-gated resend in the `jmol_isReady` hook replays the pending 3D load (plus scenario highlight) once the applet reports ready.
- Root-fixed the cold-boot abort the wrappers exposed: naming tables (`nameMainCompObj3` et al.) were only populated by teaching's `$(document).ready`, while the JSME-boot `fSelectMol` doesn't wait for it — `fGuessName` threw on the empty tables (`TypeError: reading 'suffix'`) after the 2D paint but before naming/menu/3D. `fInitNamingProps()` now runs in `jsmeOnLoad` and defensively at `fGuessName` entry (idempotent), so every path is order-independent. Verified with cold hard-reloads: full app, no `[COLD-BOOT]` errors.
- Applet creation stays parse-time (`Jmol.getApplet` writes via `document.write`, unsafe post-parse); the library keeps its parse-time `document.write` include with the `?libs=` switch. The applet binding is conditional (`typeof` guard) so the molview declaration can never wipe the live applet object. A hard CDN failure toasts once ("3D unavailable") and the app continues 2D-only.
- Cold-boot diagnostics + recovery: `fGuessName`/`fUpdateSVG`/`fShowNameAnalysis` in the select path are tagged (`[COLD-BOOT] … failed`) and fail open instead of aborting the select; the ready-hook resend replays the *full* select when the naming panel never rendered. First-party `js/*`/`css/*` includes carry `?v=` cache-busters.

### Language switch keeps menu state (v53)
- Header toggle reloads, so the menu rebuild used to lose everything except the mode. Now: `?grouping=` travels on toggle (validated, non-default only) and is restored once at boot; in-place repaints preserve selection visuals, scroll and group header (tracked live, visual-only, no reload); the boot `?mol=` path marks the group header too.
- Methane boot default no longer marks the menu or force-opens Alkanes (the JSmol warm-up load itself is kept); `?mol=` is carried only for explicitly chosen molecules (row click, deep link, scenario step), never the silent default.

### UI translation (chrome)
- 207-string `?lang=` table (`mulermoc-nom-lang-53.js`), every Greek value source-verified. Value-based `data-tooltip`/`aria-label`/`title`/`placeholder` translation with debounced MutationObserver, dynamic-prefix rules, dialog/bar/menu/step text nodes. All render paths translate at build time (no Greek-first flip; verified observer-neutered); GR output byte-identical, no EN leakage.
- Header GR/EN two-button switch (`#langSwitch`, plain `langButtonClass` buttons, `selected` on the active language; clicking the active side is a no-op). Toggle carries the selected molecule (`?mol=`, dropped when a scenario owns the selection); boot restores viewer + menu highlight + group open via the normal click path. Also enables `?lang=…&mol=…` deep links.
- Per-step scenario language (`step.lang`, EN/GR badge on step rows): applying/presenting a step re-renders naming + UI in its creation language (in-memory override read by `fMulerLang()`); present exit restores session language. Legacy steps without the field default to Greek.

### EN molecule naming + explanations
- Slot-transliterated systematic English names (`fPopulateEngineENFromGreek`) with per-box EN layout reusing stable Greek box ids (`fNameENBoxes`); PubChem/CIR as oracle (`fValidateENAgainstOracle`, stereo prefixes stripped) — validation only, except Greek-common esters/complex ethers which fall back to the audited `systematicEN` (flagged `engineDelegated`).
- Ester fix: suffix component is `-oate` not `-anoate` (`methyl methanoate`, not `*methananoate`); alcohol word leads (`isobutyl 2-methylpropanoate`).
- Oxocarboxylic merge per IUPAC: acid+ketone now classifies as `oxoCarboxylicAcids` (ketoAcids series retired, label kept as harmless alias); substitutive prefix `κετο-` → systematic `οξο-` with derived chain-position locant (`2-οξοπροπανικό οξύ` / `2-oxopropanoic acid`, `4-oxobutanoic acid`). Locant suppression is lifted only under carboxylic principal; group nouns (`Κετονομάδα`) unchanged.
- P-16.7.1(a) terminal-`e` elision at EN box seams (`fFuseEnInfixSuffix`): `en`/`yn` directly before a consonant-initial suffix box regains its `e` (`hex-2-en-4-ynedioic acid`, not `*yndioic`); vowel-initial suffixes fuse bare. Engine path was already correct — boxes now match it. 19 `FUSE` unit vectors in `zz-test-en53.html`.
- `fIsSystematicName` now accepts systematic esters (`anoate`/`enoate`/`ynoate`/`dioate` endings): the molecule-info Systematic row appears for retained-name esters (row 2 verbatim “methyl formate” + row 3 “methyl methanoate”); same fix benefits oracle resolution of raw systematic ester names.
- Explain line, rule panel (titles/texts/tables via 91-pair `RULE_GR2EN`), rule theory (9 texts) and alkyl/alkoxy systematic tables fully translated; EN rule narration with en-US voice.

### Live oracle verdicts (EN panel)
- Each name carries a verdict: plain = engine agrees with PubChem/CIR (systematic/retained/Title); red = differs; amber = fetch done, no record; lavender = fetch itself failed; blue = oracle-supplied display or Greek fallback. Shared comparator (`fMatchEngineEN`) feeds validator and live marker alike; fetch completion updates the marker in place (molecule-guarded, no rebuild; pending fetch never flashes). Console logs predicted vs displayed (`[EN-CHECK]`); the full oracle strings live in the molecule info panel. Live-only common-name reprieve for ethers: when the engine mismatches but the locally built common name matches the PubChem title, the red is withheld (plain + explanatory tooltip).
- Live full run: 100 match (92 systematic + 8 retained), 10 mismatch (implied-locant omissions + retained common groups/names, §B/§C/P3 queue), 34 missing (15 novel §E molecules + 19 bulk-run throttled), 0 pending/delegated/Greek-fallback.

### Docs
- `docs/archive/reviews/REVIEW-EN-53.md`: human-review handoff (§A–§E oracle queues, §F–§N validation log).
- `docs/TEACHER-GUIDE-EN.md`: short teacher guide (switching, authoring, per-step language, marker legend).
- `docs/CHEM-LIBRARIES.md`: evaluated 2D/3D/cheminformatics/naming libraries with links, pros/cons, project fit.

## [v52] (unified rich note editor: inline WYSIWYG, modal WYSIWYG + HTML source, lazy legacy text upgrade; was live, `index.html` → v52 before v53)

New parallel file set `mulermoc-nom-52.html` + `js/*-52.js` + `css/*-52.css`, forked from v51. v52 was live until v53: `index.html` pointed to `mulermoc-nom-52.html`; v51 and earlier remain runnable at root. No scenario-schema change (`scenarioVersion` stays 1); `noteFormat` remains `"text"` / `"html"`.

### 2026-10-30 — Review follow-ups (v52)
- Locant number emphasis (`molview-52.js`): clicking a locant/position component keeps its number(s) blue (`#193F8F`) and dims the rest to light blue (`#9ac1ed`) in 2D (all viewer modes) and 3D (echo color, black shadow kept). Applies to main-chain locant modes (`compBondPos`, `compEndNumber`, `compSuffixLocants`, `compNumber1/2`, `compBranchLocN`); whole-chain and override-chain modes stay all-blue. Parse failures fall back to all-blue. Browser verify pending.
- Ester acid length (`core-52.js`): the name stem now uses `mainChainAtomsList` only when the chain is rooted at the carbonyl C and contained in the acid fragment, else `esterInfo.acidLen` (mirrors the `fGetEsterAcidParentChain` viewer guard). VERIFY pending: headless 141-name re-check, 136 old names byte-identical.
- Explain reserve (`molview-52.js`): dropped the `(sheetH - 1)` fallback `top` (it ignored `#ruleTheory` height); rect-only pinning, keeps previous `top` when rect math is unavailable.
- Narration (`teaching-52.js`): extracted shared `fPickGreekVoice()` used by `fSpeakGreek` and `fSpeakNameWithPauses` (behavior-identical).
- Viewer heights (`scenario-52.js`): new steps now default to `"full"` for `viewerMaxHeight`/`viewerBothHeight`, matching the live v52 default (was `null` = Auto). `overflow-y: hidden` on the name row is intentional (single nowrap row; vertical overflow clipped).
- Checks: brace/paren balance + `git diff --check` clean (no Node runtime for `node --check`); browser + headless naming matrices pending.

### 2026-10-30 — Name narration pacing (v52)
- `#readNameBtn` now narrates visible name components as a single utterance (space-joined), avoiding browser-added inter-utterance boundary delays.
- Read-name pacing is adaptive by component count: short names stay near normal speed, while long names are slowed (components remain space-joined).
- Adaptive read-name rates are now exposed as named constants in `teaching-52.js` (`NAME_RATE_SHORT`, `NAME_RATE_MEDIUM`, `NAME_RATE_LONG`) for easy tuning.
- Component visibility rules are preserved: hidden name boxes are skipped, and full-name fallback remains when component boxes are unavailable.
- Change is scoped to v52 read-name narration only; other TTS flows (for example rule explanation narration) are unchanged.
- Name narration helpers were moved from `core-52.js` to `teaching-52.js` so narration behavior stays in the UI/teaching layer.

### Rich note editor (`scenario-52.js`, `note-52.js`, `scenario-52.css`)
- The inline drawer is now a compact WYSIWYG `contenteditable` editor, not a textarea. It renders sanitized HTML via `renderEditable`, writes `st.note` live, and uses the existing expand button for the full modal. Long notes scroll inside a capped height.
- The expanded modal has one WYSIWYG editor and one `WYSIWYG` / `HTML` source toggle. The earlier **Simple** / **Rich** modes are removed; Simple was only the legacy text storage/rendering path, not a meaningful authoring mode.
- New steps default to `noteFormat: "html"`. Existing `noteFormat: "text"` notes render through a safe legacy conversion (literal `<` escaped, allowed simple tags preserved, newlines to `<br>`) without mutating the step. The first real edit upgrades the note to HTML; opening/closing or toggling source without editing leaves it as text.
- WYSIWYG formatting uses the live DOM selection: `B`, `I`, `U`, `sup`, and `sub` map to `execCommand` where available, with a Range-based fallback that wraps or unwraps the selected nodes; `✕` unwraps formatting inside the preview.
- The modal is staged: **Apply** commits the draft to the step, **Cancel** discards it, and Esc/close asks before discarding real changes. The confirm compares the current draft with the opening snapshot only after a real edit, so legacy notes and source-view toggles do not raise false dirty prompts. Focus returns to the expand button after close.
- HTML source editing sanitizes when switching back to WYSIWYG and again on Apply. Apply fails closed if DOMPurify is unavailable. Pasting into the preview sanitizes clipboard HTML (plain text is escaped) before insertion.
- Rule-table includes stay as `<div data-note-include="...">` placeholders in stored HTML; rendered embeds are `contenteditable="false"`, and `.note-table-scroll` wrappers are removed on serialization.
- The inline drawer and modal share the context-based rich toolbar. Image file and table inserts take the editing context, so async file inserts are dropped safely if the target editor has closed. The inline `TXT` / `HTML` toggle is gone.
- The modal source toggle is icon-only: `code` while HTML source mode is active and `itemDetails` while WYSIWYG is active, with Greek tooltips/aria that describe the click action; the modal title, footer, and placeholders remain Greek. New `code`, `orderedList`, `alignLeft`, `alignCenter`, and `alignRight` icons were added.
- `note-52.js` adds `sanitizeHtml`, `renderEditable`, `serializeEditable`, and `legacyTextToHtml`; `cleanNoteFragment` unwraps table-scroll wrappers and accepts `expandIncludes` / `wrapTables` options. Editable rendering skips the image-error fallback so broken image sources survive editing and serialization.
- Removed the obsolete textarea-format helpers and Simple-mode functions; `fScenarioSetNoteFormat` / `fScenarioNoteHtmlToText` are no longer used.

### CSS
- Added the compact inline `.snoteRich` editor (max-height, internal scroll, placeholder, focus ring) and the modal body/preview/source/footer layout with the WYSIWYG/HTML source toggle. Removed the Simple/Rich segmented-control and Simple-textarea styles. The existing `.mu-note` typography is reused for both editable surfaces.

### Checks
- `esprima` parse passes for `scenario-52.js`, `note-52.js`, and `core-52.js`; `molview-52.js` / `teaching-52.js` report the same pre-existing modern-syntax parse failures as their v51 copies and were not modified for v52. No Node runtime is installed in the environment.
- Headless Chrome (file URL, no build step) loaded v52 with no JavaScript exceptions and passed smoke coverage for: legacy literal-`<` conversion, inline live upgrade, inline rule-table insert + non-editable embed, modal with no Simple/Rich controls, untouched legacy close without prompt, source toggle without upgrade/prompt, source edit upgrade, drawer live editing, and modal Apply refreshing the inline editor. A 1200×900 screenshot of the modal was visually checked.
- v51 files are untouched. Manual browser click-through for real scenarios, touch devices, and Firefox remains pending.

### 2026-10-26 — Note toolbar/layout refinement (v52, live)
- Removed the whole-note `Font Size` and `Width` inputs. The shared inline/modal toolbar now has UL/OL list buttons, a per-block font-size dropdown (`14/18/22/26`), and a left/center/right alignment dropdown. Alignment is WYSIWYG-only; source mode disables size/alignment but keeps lists.
- List alignment targets the list container: a selection inside an `<li>` applies `note-align-*` to its containing `ul`/`ol`, deduplicates multiple selected items from the same list, and clears stale per-item alignment classes. Font size still applies to the selected `<li>`. Centered lists use `list-style-position: inside` so bullets/numbers center with the text; left/right alignment is unchanged.
- New rich helpers: `fScenarioRichBlockTargets`, `fScenarioRichSetBlockFontSize`, `fScenarioRichAlignBlocks`, `fScenarioRichAlignTargets`, `fScenarioRichClearAlign`, `fScenarioRichMakeList`, and `fScenarioRichLiftLists` (lifts `execCommand` lists out of invalid `<p>`/`<div>` wrappers). `fScenarioRichClean` strips the new classes too.
- Image file insertion now opens a compact `<dialog>` with required alt and optional width/height (`16–2000` integer, blank = auto); the URL image tool and `fScenarioInsertNoteImageByUrl` are removed. `note-52.js` validates dimensions and removes invalid ones during sanitization.
- Stored `note-fs-*` / `note-align-*` classes are allowlisted; images keep explicit `height` (CSS only forces `height:auto` when no height attribute exists).
- Layout: the presentation top card now spans the union of the visible app columns (menu only when the step shows it, plus viewer + analysis) using measured `--scStepTextFitWidth` / `--scStepTextFitLeft` CSS vars, with a full-width fallback and the existing 1600px cap. Menu show/hide, viewer changes, and window resizes recompute it; the viewers refit when the card width changes. Side rails keep `align-self:stretch`, internal scrolling, and a JS max-height from the app row (no viewport cap). `styleText.textWidthPx` is still parsed for compatibility but no longer applied; `styleText.fontSizePx` remains the legacy base for old scenarios.
- Source toggle is now an icon button showing the current mode: `code` in HTML source mode and `itemDetails` in WYSIWYG mode. New `code`, `orderedList`, `unorderedList`, `alignLeft`, `alignCenter`, and `alignRight` icons are registered. The ordered-list icon was refreshed from `imgs/ordered-list-svgrepo-com.svg`; the bullet-list button now uses `imgs/unordered-list-svgrepo-com.svg` instead of the generic `list` icon.
- Inline toolbar scope: UL/OL stay inline; image, table, and predefined-content controls are now built only in the expanded modal (conditionally omitted, not CSS-hidden). The expand tooltip names the moved actions and now ends with “, κώδικας”; its bubble is left-anchored and wraps inside the step row. Inline spacing is compacted (`gap: 2px`) so the lighter toolbar stays on one row at the pinned 480px bar width.
- Modal toolbar tooltips now use the shared tooltip skin/geometry; source-button bubbles are left-anchored and align-menu option bubbles open to the right.
- The note font-size `<select>` is wrapped in `.scNoteFontSizeWrap` with the shared dark tooltip (native `title` removed); per-step `.sshow` toggles now use `data-tooltip` inside a new `.scShowRow` flex container, with wrapped left-anchored bubbles.
- Toolbar icons: re-synced `orderedList` from the updated `imgs/ordered-list-svgrepo-com.svg`; `columns1` / `columns2` now use the new outline `imgs/one-columns-svgrepo-com.svg` / `imgs/two-columns-svgrepo-com.svg` sources with the white knockout rects dropped.
- Verification: esprima parse OK for `scenario-52.js`, `note-52.js`, `ui-icons.js`; CSS braces `340/340` scenario / `305/305` main; headless Chrome at 1920×1080, 1400×900, and 1100×800 passed top-card column alignment with the menu hidden/shown, side-rail fallback, and 50+ earlier checks covering drawer/modal controls, font size, alignment, list lifting, source-mode disabling, image dialog insert, sanitizer classes/dimensions, list-container alignment, top-card fallback, and side-rail stretch; inline, modal, image-dialog, and right-rail screenshots were visually checked. Toolbar-scope checks: all 7 inline note bars had 2 list / 0 insert / 0 component controls; the modal had 2 list / 2 insert / 1 component; inline list clicks and modal image/component handlers fired; the pinned 480px inline toolbar measured 20px high on one row; actual inline and modal screenshots were checked. Centered-list checks passed for `#scStepText` and `.mu-note`: computed `list-style-position: inside`, zero left margin, and center text for UL/OL, with normal lists still outside/left; screenshot checked. Source-toggle check passed: WYSIWYG shows `itemDetails`, source mode shows `code`; active/`aria-pressed` and action tooltips follow the mode. Tooltip checks: the inline expand bubble is 320px wide, wraps to two lines, and stays within the pinned step row; modal source/component bubbles render with the expected left/centered geometry; the font-size wrapper and four `.sshow` hints use the dark skin with no native `title`; screenshots checked. Icon rendering was checked at 16px/64px on normal and white-currentColor hover backgrounds. Firefox/touch/screen-reader and real-scenario click-through remain pending.


### 2026-10-26 — Thesis-work data/engine port (v52, live)
- Data: 98 → **126 `nameExamples` keys**. Added 9 ketones/diones/ynones, 12 aldehydes/dials and 7 monoethers, each with three embedded 2D forms plus `mols/nomeclature-moc2/<key>_3D.sdf`; existing keys and order are unchanged.
- Core (`core-52.js`): ported acyclic aldehyde/ketone/monoether graph guards, ketone-locant preservation, C4 alkyl names (iso-/sec-/tert-), ether prefix/common-label grouping, and candidate-path filtering. Existing v52 ether naming remains covered by the new rooted-fragment logic.
- Viewer (`molview-52.js`): methanal (`HCHO`) keeps both hydrogens and avoids phantom compact-label rectangles; sequential ketone numbering wrapper plus ketone explanation/rule cases; ether branch groups, `etherInfo`-based common-name parts, and ether branch-highlight fallbacks; optional `initialZoom3D`; 3D atom-symbol restoration guard. Fitting/uniform-frame and palette experiments from thesis-work were not ported.
- Teaching (`teaching-52.js`): added the alkoxy rule table alongside the existing alkyl table; both remain available through `namingRules`. The note editor now exposes `rule-table:alkoxy` as a sixth predefined component.
- Docs: added `docs/archive/thesis/THESIS-WORK-V52-STEP-TEXT.md` (Greek feature brief for the thesis-work line, focused on the step-text/authoring upgrade) and refreshed current-state docs.
- Verification: data loads as 126/126 `nameExamples` + `window.MOL2D` keys with no missing MOL registrations; headless Chrome named all 28 additions without exceptions (ketones/diones, aldehydes/dials, ethers), methanal renders `HCHO` and explains as an aldehyde, and the alkoxy/alkyl tables resolve. Ether click checks: all 7 new monoethers render correct common names (including `ισοβουτυλοϊσοπροπυλαιθέρας`), IUPAC locant/prefix and common alkyl clicks produce 2D highlights/numbering, and alkoxy prefix selections populate/select the alkoxy table with the same collapsed-until-opened tile behavior as other rule tables. Hardened `fIsAcyclicMonoetherGraph` plus the `fShowRule` alkoxy call site against missing analysis arrays; cold page load and non-ether prefix clicks are clean. `git diff --check` clean.

### 2026-10-28 — Carboxylic-acid extension (v52, live)
- Data: 126 → **136 `nameExamples` keys**. Added 10 carboxylic acids (4 saturated mono, 4 unsaturated mono/di, 2 unbranched enynoic), each with three embedded 2D forms plus `mols/nomeclature-moc2/<key>_3D.sdf` (byte-identical to thesis-work sources); existing keys, order and MOL bytes are unchanged.
- Core (`core-52.js`): ported `fIsAcyclicSaturatedMonoacidGraph`, `fIsAcyclicUnsaturatedAcidGraph` and `fSupportsAcyclicAcidGraph` plus 8 integration sites (alkyl branch-prefix gate with off-parent unsaturation refusal, branch-locant tiers, diacid `forcedC1` tie-break, alphabetical ties, `fRankChainPool`, C3 multiple-bond-locant exception). File is byte-identical to the thesis-work core for these regions.
- Viewer (`molview-52.js`): extended `fSequentialKetoneNumberingTarget` with the 10 acid keys so analysis numbering animates; all existing highlight/label code is reused. Skeletal auto-layout, uniform-frame/`fFit2DSVG`, font-target/scale parameters, name-fit replacement, carboxyl backplate/mask tweaks and split acid-prefix boxes from thesis-work were deliberately not ported.
- Verification: `esprima` parse passes for data/core; 30/30 embedded MOLs (V2000 counts, `M END`, C/H/O only), 10/10 runtime SDFs (V2000, 3D coordinates, hashes match upstream), guard preconditions hold for all forms (4 saturated: 1 COOH + no C–C multiple bond; 6 unsaturated: 1–2 COOH + C–C multiple bond); `git diff --check` clean, data diff is purely additive. Real-browser naming/highlight/JSmol click-through remains pending (no JS runtime in this environment).

### 2026-10-27 — Scenario author + creation date (v52, live)
- Scenario cards carry two additive top-level metadata fields (no `scenarioVersion` bump, `scenarioVersion` stays 1): `author` (free text, optional) and `created` (ISO timestamp).
- `scenarioPanel` gains a compact `Author:` row under the header (`.scenarioMeta` / `.scenarioAuthor`); the field is optional and its placeholder reads `Unknown`. Typing keeps the card live (`input`), blurring normalizes the visible value (`change`).
- Blank, whitespace-only, non-string, or missing `author` stores `"Unknown"`; values are trimmed and capped at 120 characters. `created` is stamped with `new Date().toISOString()` when a card is created (`+ New`/Import/deep-link load) and replaced by the file's value when an import carries a valid date.
- Export emits `author` and `created` at the top level of the scenario JSON next to `scenarioVersion`/`app`/`scenario`/`title`; an empty author always exports as `Unknown`.
- Import (`fScenarioImportFile`, `?scenario=` deep link, default preload) applies the file's `author`/`created` to the created card; `fScenarioValidate` returns both, warns on a non-string author or an unparseable date, and silently defaults legacy files without either field (author → `Unknown`, created → card creation time).
- `MuLERMoCScenario.author` / `.created` join the legacy singleton mirrors next to `steps`/`index`/`title`/`menuPick`.
- **Export now opens a Save window where the browser allows it** (v52, additive): `fScenarioSaveBlob` uses the File System Access API (`window.showSaveFilePicker`) on Chromium secure origins, so the author picks the folder and edits the filename in the native dialog; the JSON filter is `application/json`/`.json` and cancelling (`AbortError`) is a silent no-op. Firefox, Safari, genuinely insecure origins, or any picker error fall back to the unchanged `<a download>` blob click, so the offline/Import flow is untouched. `fScenarioSuggestFilename` derives the name from the card title, replacing filesystem-reserved and control characters (`\ / : * ? " < > |`) and whitespace runs with `_`, trimming edges, and falling back to `scenario.scenario.json`; the `.scenario.json` suffix is always kept. `fScenarioExport` now returns the delivery promise (call sites may ignore it).
- Checks: `node --check` passes; CSS braces `344/344` scenario (`305/305` main); jsdom runtime harness 30/30 for the metadata fields plus 24/24 for file delivery — filename sanitization (Greek, spaces, reserved chars, empty/null, Windows paths), download fallback when the picker is missing, picker write/close with the correct suggested name and MIME type, no double-download on the picker path, silent cancel, download fallback on `SecurityError`, insecure-context and missing-picker fallbacks, and payload integrity. Headless Chrome over `http://127.0.0.1` (secure context): the picker is offered with the sanitized Greek name, the written JSON keeps author/title/created/steps, and a cancelled dialog downloads nothing. `file://` also reaches the picker and falls back to the download path when it fails. Manual browser click-through pending.

### 2026-10-27 — Name components: locants split from suffix, always one line (v52, live)
- The suffix slot fused locants with the suffix on db+tb ketones/polyols (`-2,7-διόνη` in one box), and the comma/hyphen gave the flex row a soft wrap opportunity — the wrapped row then defeated `fFitNameComponents` measurement, so the box stayed two lines. The render now splits that shape into two boxes (locants `comp9loc` + suffix keeping `comp9`); the locants box uses the new `compSuffixLocants` mode (positions sentence with group count + numbering), the suffix keeps `compSuffix` as a class-only statement, and highlight/narration/PNG export/eye toggles/hidden sets behave as before with a byte-identical joined name. All other series already kept locants separate (verified on mono/di-ketones incl. db-only diones, single-bond-type unsaturated, esters); the same split also covers enyn-ols (`-2-` + `όλη`, OH positions sentence), confirmed by a 48-key ketone/alcohol render scan (suffix slot never fused, zero wrapped boxes); the `comp0bText` multi-pair fusion stays fused by design.
- `.nameCompBox` (plus the `+`/space separators) is `white-space:nowrap`, so no component can ever wrap: overflow resolves through the existing 1→0.7 scale-down and the `nameOverflow` horizontal scroll.
- Checks: `node --check` passes on molview/teaching; CSS braces `309/309` main (`354/354` scenario); headless-Chrome 40/40 — both fused diones split (`comp9loc=-2,7-`/`-2,5-` + `comp9=διόνη`), db-only dione and mono-ketone/ester controls unchanged, every box single-line, joined boxes equal `currentMolName`, locants box clicks to the new `compSuffixLocants` mode (exact positions sentence incl. group count + numbering) while the suffix keeps `compSuffix` as a class-only statement, joined boxes equal `currentMolName`, a 48-key ketone/alcohol scan finds no fused suffix and zero wrapped boxes, analysis-row screenshot checked, zero page errors. (The `comp0bText` multi-pair fusion noted here was split next, 2026-10-28 below.)

### 2026-10-27 — Viewer heights: fixed px ceilings + relative Full (v52, live)
- The single-viewer slider no longer follows the screen height: fixed `150–1000px` range (`VIEWER_SINGLE_MAX`; HTML `max` updated to match). The both-viewers slider stays fixed `300–1000px` combined. Stored values above the slider range (up to the `VIEWER_MAX_H = 2000` validation ceiling) keep working — the slider just can't author above 1000 anymore.
- New relative `Full` toggle beside each height slider (`#viewerMaxHeightFull` / `#viewerBothHeightFull`, built in JS, `.viewerFullBtn` skin in `jsme-nick-52.css`): stores the string `"full"` instead of px. Single-visible + `"full"` resolves to the whole live single share; two-visible + `"full"` splits the available viewport (`total − chrome`) between the viewers — recomputed on whatever screen plays the step. Validators, capture, export/import, and `fScenarioApplyViewerMaxHeight` carry `"full"` with no schema bump (invalid values still warn and fall back to Auto).
- The viewport budget in `fViewerHeights2D3D` additionally subtracts the visible fixed `#scenarioPlayBar` while presenting, so `Full` clears the h1, the presentation navigation, and the `#creditsUs` footer.
- The window `resize` handler now refits viewers unconditionally (rAF-coalesced): height-only drags mid-step resize the viewers live instead of waiting for the next step turn — the rail cap already tracked resizes, now both do.
- Checks: `node --check` passes; CSS braces `349/349` scenario (`309/309` main, +4 `viewerFullBtn` rules); headless-Chrome 18/18 — slider `max` identical (`1000`) at 950px and 700px viewport heights, both `Full` buttons present, `"full"` validates (numbers/legacy/clamps/bad-input unchanged, zero warnings), toggle on/off round-trips live/label/slider/aria, capture + export carry `"full"`, a `Full` single-viewer present step renders 647px ending 21px above credits, and height-only window drags mid-step refit the viewers live (366 → 241 → 441px across 950 → 700 → 1100px viewports, rail gap pinned at 20) with zero page errors.

### 2026-10-27 — Inline note-toolbar edge tooltips (v52, live)
- The two rightmost inline-drawer controls (columns toggle `.scColsToggle`, alignment trigger `.scNoteAlignBtn`, text-position trigger `.scTextPosBtn`) had centered `::after` bubbles that spilled past the drawer/panel clip box (`.scenarioDrawer` / `.scenarioPanel{overflow:hidden}`), so the right half of the hint was cut off.
- CSS-only fix in `css/mulermoc-nom-scenario-52.css`: those three buttons' bubbles are now right-anchored (`left:auto; right:0; transform:none`, arrow at `right:calc(50% - 6px)`) following the existing `.scDelete` right-edge precedent. Vertical placement stays below the button; no `overflow` loosening, so the expand-button and `.sshow` left-anchor geometry is untouched. Scoped to `#scenarioAuthorBar .scenarioDrawer .scNoteToolbar` (inline drawer only, not the modal toolbar).
- Checks: `node --check` passes; CSS braces `346/346` scenario (`305/305` main); headless-Chrome geometry at 1500/1100/800/500px viewports — all inline toolbar bubbles (including 152px align, 159px columns, 104px text-position) sit fully inside the drawer and panel rects with zero page errors; hover screenshots of the columns, alignment, and text-position bubbles visually checked.

### 2026-10-27 — Present bar scenario identity (v52, live)
- `#scenarioPlayBar` now opens full left with `#scScenarioId`: the scenario name followed by the author (`Title · Author`, author through `fScenarioValidAuthor`, full string in the `title` attribute). Built in `fScenarioBuildUi`, filled in `fScenarioPlayUi` on begin + every step turn via `textContent` only, absolutely positioned mirroring `#scExit` so the centered step controls never shift; long names ellipsis-truncate, and under 700px only the name shows.
- Checks: `node --check` passes; CSS braces `354/354` scenario; headless-Chrome 9/9 — exact `Title · Author` text + hover title, left-20px placement clear of the controls, controls still bar-centered, Exit undisturbed, hidden with the bar on Exit, narrow viewport keeps the name with the author `display:none` and no overlap; zero page errors.

### 2026-10-27 — Presentation full-height rail (v52, live)
- In presentation the `authorLayout > mainAppContainer > mainApp3Columns` chain is now `flex:1` (`#pageContainer.presenting` keeps `min-height:calc(100vh - 30px)`), so the row fills the viewport down to `#creditsUs`. The left/right `#scStepText` rail (`align-self:flex-start`, `height:auto`, sticky below the fixed play bar) fits its content up to a max-height cap and internal-scrolls there — it never pushes the footer down.
- `fScenarioSyncStepTextHeight` sets the rail's inline `max-height` to the larger of the tallest visible app column and the scroll-invariant available space (`window.innerHeight` minus rail document-top minus footer height minus a 20px gap). Top-card mode and the `<1200px` fallback are untouched (inline cap cleared when the card leaves the row); authoring mode keeps the base non-flex chain.
- Checks: `node --check` passes; CSS braces `349/349` scenario (`305/305` main); headless Chrome at 1500px — left/right rails with long notes measure rail bottom 20±1px above credits (cap `738px` at 950px viewport, scrollable, taller than the 407px tallest column); short rails (2 paras) fit their content (`rail h=130`, no scroll) instead of stretching; height-only window drags resize the rail live both ways (`738 → 488 → 888px` across 950 → 700 → 1100px viewports, gap pinned); top-card mode keeps no inline cap; 1100px falls back to the top card with the cap cleared; zero page errors; full-page and mid-scroll rail screenshots visually checked.

### 2026-10-27 — 3D camera capture fix + instant moveto (v52, live)
- Capture was always `null`: `Jmol.scriptWait(applet,"show moveto")` alone returns `""` on some builds. `fScenarioGetMoveto()` (`scenario-52.js`) now tries `Jmol.getPropertyAsArray(applet,"orientationInfo","info").moveTo` first (the same API JSmol uses internally for `_saveOrientation`), then `scriptWait("show moveto")`, then `scriptEcho("show moveto")`, via a shared `fScenarioExtractMoveto()` that unwraps quoted/JSON-escaped payloads and rejects `getProperty ERROR` dumps. Capture validates with `fScenarioValidMoveto()` before storing and toasts when a live view fails validation.
- Stored cameras are always instant: new `fScenarioMovetoInstant()` rewrites the first token after `moveto` (flight time, JSmol default `1.0`) to `0.0` in the getter, extractor, and validator, so captures and legacy `1.0` imports play with no animation. `data_52.js` entries already use `0.0` and are unchanged.
- `fLoadMol3D()` (`molview-52.js`) ordering fix: `data-file moveto` used to run before `script spt/init-3.spt` (which ends with `zoom 50`), so the zoom part of the stored view was overwritten. Order is now `load; center; script init-3.spt; [zoom]; [moveto]` — `moveto` last, and `initialZoom3D` is skipped when `moveto` is present since `moveto` already encodes zoom.
- Step JSON unchanged (`view3D.moveto`, `scenarioVersion` stays 1): capture → defaults/validate → export/import → gated apply already round-trip the field.
- Owner CSS tweak carried in this commit: `body.scPinned #scenarioAuthorBar` `top: 0` → `-31px` (`css/mulermoc-nom-scenario-52.css`).
- Checks: `git diff --check` clean; JS brace/paren balance `0/0` on both edited files (no Node runtime for `node --check`); manual browser verification pending (console `fScenarioGetMoveto()`, capture → export `view3D.moveto`, molecule switch keeps stored framing, step apply jumps instantly).

### 2026-10-30 — Name expand state saved per scenario step (v52)
- New per-step `show.nameExpanded` (default `false`, no schema bump): capture
  stores the live expand state (menu-only steps store `false`); apply opens or
  closes the overlay after the naming rebuild and before the highlight replay;
  Update refreshes it from the live view like the hidden set; Exit stashes and
  restores the author's live state. Go/Present flow through apply unchanged.
- Checks: `node --check` clean. Browser: capture open → Present shows open,
  step turns, Update round-trip, Exit restores author state, legacy import
  stays closed.

### 2026-10-30 — Explain sheet tracks the name settings panel (v52)
- The gear panel sits above the name boxes and animates (0.25s), which left the
  rect-pinned Explain `top` stale on open/close. New `fNameExpandRepinDelayed()`
  (pin now + once after the transition, collapsing timers, no-op unless
  expanded), called from `fToggleNameSettings()` and the scenario-chrome panel
  close. Rebuilds already re-pinned after render.
- Checks: `node --check` clean. Browser: expanded sheet open → gear toggle →
  Explain stays glued during and after the animation.

### 2026-10-30 — Name expand button: visible tooltip + fullscreen icons (v52)
- `#nameExpandBtn` had `data-tooltip` but the shared tooltip skin never listed
  `.nameStyleExpand`, so no bubble rendered; fixed by adding it to all 5
  tooltip selector groups (same below-centered bubble + arrow as siblings).
- The button now uses the note editor's `fullScreen` / `fullScreenExit` icon
  pair (toggle with state, Greek action tooltips, legacy glyph fallback);
  `fullScreenExit` normalized 22px → 16px to match button size.
- Checks: `node --check` clean. Browser: hover bubble closed + open, icon swap
  both ways, Esc/molecule-switch restore.

### 2026-10-30 — JSME split mode: depict restored on main applet (v52)
- `6f55eb5` had removed `depict` from both JSME applets (`"depict, marker"` →
  `"marker"`), which broke all 2D highlights: `fUpdateSVG()` reads highlights
  back from `getMolecularAreaGraphicsString()`, and that pipeline needs the
  depiction mode (3D JSmol was unaffected). Symptom: even ethene `εν` painted
  no double bond in 2D.
- Fix: main `jsmeNomeclatureApplet` back to `"depict, marker"`;
  `jsmeNomeclatureAppletORGNL` stays `"marker"` full-edit for future
  user/teacher structure input (it never serves highlights or graphics-string
  reads). Constraint documented at `jsmeOnLoad` in `molview-52.js`.
- Checks: `node --check` clean. Browser re-verify: ethene `εν` + ester `αν` /
  acid-stem count in condensed/expanded/skeletal.

### 2026-10-30 — Five thesis-work esters ported (v52, 136 → 141)
- Data (`data_52.js` + 5 runtime `mols/nomeclature-moc2/*_3D.sdf`, byte-identical
  to `yianni/thesis-work`): `sec_butyl_ethanoate`, `butyl_propanoate`,
  `tert_butyl_methanoate`, `isobutyl_2_methylpropanoate`,
  `isopropyl_2_3_dimethylbutanoate` (existing 136 keys/order untouched).
- Core (`core-52.js`): ported `fIsAcyclicSaturatedMonoesterGraph` + 6 sites
  (branch-prefix tier, orient 2D x2 + 3D, rank-pool tie-break, ester acidLen).
- Viewer (`molview-52.js`): ported `fGetEsterAcidParentChain()/3D` + ester
  `compCarbonsCount` conditional text/highlight/numbering on the named parent
  (branched: `Η κύρια αλυσίδα του όξινου τμήματος…`, e.g. 4 not 6 for
  2,3-dimethylbutanoate). Teaching routing needed no change.
- Still pending from thesis-work: 4 display fixes (`fRemainingImplicitCarbon-
  Hydrogens`, skeletal acid-left, formyl-H left, skeletal C-H hide).
- Checks: `node --check` passes on data/core/molview/teaching;
  `git diff --check` clean. Browser naming/highlight/numbering matrix for the
  5 new esters + 136-molecule regression pending.

### 2026-10-29 — Explain floating sheet under expanded name (v52, live)
- `#nameAnalysisExplain` now portals inside `#nameAnalysisContainer` while expanded, sharing the sheet's right anchor (`z-index:801` over the `800` name sheet) so it extends left outside the 350px column under the expanded components; restored on close/molecule-switch.
- Geometry is JS-pinned: Explain width = sheet width, top = `sheetRect.bottom - hostRect.top - 1` (rect math, `-1` overlap), reserve `#nameAnalysis min-height = sheetH - 1 + explainH + 6`; re-pinned on open/render/rebuild/debounced resize.
- Explain box is shrink-wrapped (`fit-content`) and centered under the selected `.nameCompBox` via live `getBoundingClientRect` clamp; sheet scroll re-anchors (rAF); no selection docks left.
- Carried working-tree polish in this commit: viewer defaults `viewerMaxH/viewerBothH` `null` → `"full"`, sheet `overflow-y:hidden`, padding `0 15px 18px`, stronger shadow, `explainText` `#000`.
- Checks: `node --check` passes; CSS braces `314/314`. Browser click-through pending (open/click left-mid-right, sheet scroll, resize, close/reopen, molecule-switch restore).

### 2026-10-28 — Full-name floating overlay (v52, live)
- Long names shrink to 14px then scroll; a new expand button (visible only when shrunk/scrolled) floats the existing boxes over the app at fit-content width and default size with a drop shadow — same nodes, so clicks/eyes/narration keep working, no backdrop/dimming, app fully live underneath. Single nowrap row with horizontal scroll inside the sheet; right-anchored to the host, growing left outside the 350px column (viewport-capped).
- Height reserve: the sheet is absolute (out of flow), so `#nameAnalysis` is pinned to the measured sheet height (+6 breathing room) keeping `#nameAnalysisExplain` below instead of behind; re-pinned on same-molecule rebuilds and debounced resize.
- Close contract: toggle, `Esc`, or rebuild for another molecule (same-molecule mode/chain/eye/scenario rebuilds preserve it). Fitter skips while expanded; close restores the exact prior state.
- Checks: `node --check` passes; DOM-stub logic test (open/close/refit/sync); CSS braces balanced; `git diff --check` clean. Browser matrix pending (overlay over viewer, live clicks inside, molecule-switch close, narrow scroll, short-name untouched).

### 2026-10-28 — Name-component minimum font size (v52, live)
- `.nameCompBox` is now `max(14px, calc(1.1rem * var(--nameCompScale, 1)))`: long names shrink to 14px and then resolve through the existing horizontal-scroll fallback instead of shrinking further. Short names and the fitter are untouched; `+` separators keep their 1.5rem scale.
- Checks: CSS braces balanced; browser check pending (longest acid name at 14px + scroll, short names unchanged).

### 2026-10-28 — Instant numbering on component click (v52, live)
- Numbering policy: `fShowAnalysisNumbering(0)` (or bare) renders all 2D/3D numbers synchronously; only `time > 0` animates, and only the main-chain carbon-count component (`compCarbonsCount`, explicit `400`) uses it. The sequential-target wrapper now passes `time` through (keeping its old-number cleanup) instead of forcing the interval, so locant clicks on ketones/acids are instant like everything else; the stem box keeps the number-by-number reveal.
- Checks: `node --check` passes; routing unit test (sequential/normal × 0/400/undefined, overrides passthrough) plus interval-branch test on the extracted `fShowNumbering` (`undefined`/`null` → 400ms interval, `0` → sync loop, explicit intervals honored — this caught that a bare `400` previously hit neither branch and rendered nothing); `git diff --check` clean. Browser click-through pending.

### 2026-10-28 — Branch-prefix boxes: locants split from fused labels (v52, live)
- Slot 3 (`comp0bText`) fused the 2nd and later substituent groups once three substituent types exist (e.g. `ισοπροπυλο-4,5-διμεθυλο` on the complex C8/C13/C14 acids and one branched aldehyde). It now renders as alternating boxes at render time — `ισοπροπυλο` + `-4,5-` + `διμεθυλο` (names bare; dashes live in locants boxes only, trailing-only if a locants piece ever leads the panel) — mirroring the `comp9loc` suffix split: core list, euphony and the joined name are byte-identical.
- Per-piece click scope: name pieces explain/highlight only their substituent (`compBranchSub{k}`), locants pieces number (`compBranchLoc{k}`); `comp3` keeps the slot-level mode while unfused. Threaded through the restore map, teaching click dispatch, scenario comp map, rule panel (scoped alkyl rows) and 2D/3D highlight scoping; eye toggles, fitter, narration and PNG export work generically by box id.
- The `-2-`-style locants box (`compNumber2`) highlights only the first of the remaining groups (matching its explanation text); single-name slots and the unfused path are unchanged. Verified headless: isopropyl-only atoms vs whole-group before.
- Checks: `node --check` passes on molview/teaching/scenario; headless engine names 136/136 with zero diffs on the 126 old molecules; splitter round-trips all 4 real fused labels; 4/136 molecules affected, all 3-piece. Real-browser click/numbering/highlight pending.

### 2026-10-27 — Data moveto disabled, step moveto kept (v52, live)
- All 61 active `moveto` entries in `js/jsme-nick-nomeclature-moc2-data_52.js` are now `//` comments (values preserved in place with a `disabled 2026-10-27` note; 3 already-commented entries left as-is). Molecule loads fall back to the shared `spt/init-3.spt` framing (`zoom 50`) via the existing `hasOwnProperty("moveto")` guard in `fLoadMol3D()` — no logic change needed.
- Custom cameras stay available as the per-step `view3D.moveto` parameter (capture/validate/export/apply unchanged, always instant `0.0`).
- Checks: `git diff --check` clean; data-file brace/paren/bracket balance `0/0/0`, zero active `moveto:` lines; manual browser check pending (molecule switch uses `zoom 50`, step with `view3D.moveto` still applies).

---

## [v51] (rich presentation notes, safe HTML, rule-table components, authoring note dialog, Snap-free viewer; previous live, `index.html` → v51 before v52)

New parallel file set `mulermoc-nom-51.html` + `js/*-51.js` + `css/*-51.css`, forked from v50. v51 was live until v52: `index.html` pointed to `mulermoc-nom-51.html`; v50 and earlier remain runnable at root.

### Rich notes (`mulermoc-nom-note-51.js`, `scenario-51.js`, `scenario-51.css`)
- Additive per-step `noteFormat`: missing/`"text"` keeps the escape-first simple-HTML renderer byte-for-byte; `"html"` uses DOMPurify 3.4.17 with an explicit tag/attribute/class allowlist.
- HTML notes support paragraphs, lists, links, tables, figures, images, `note-*` styles, and a fixed component vocabulary. No scripts, event handlers, inline styles/IDs, iframes, forms, inline SVG, or raw HTML.
- Links: relative/`http`/`https`/`mailto`/`tel`; external links get `target="_blank"` + `rel="noopener noreferrer"`; `javascript:`, `data:`, `file:`, `blob:`, and protocol-relative links are rejected.
- Images: `<img>` only; relative/same-origin and `https:` allowed; `https:` gets `referrerpolicy="no-referrer"`; `data:image/png|jpeg|gif|webp;base64` allowed with a ~500 KB cap; `http:`, `file:`, `blob:`, protocol-relative, and SVG data URIs rejected. Broken images become an accessible fallback; a load-error listener replaces them at runtime.
- Fail closed: if DOMPurify is unavailable or throws, the note renders through the legacy escaped renderer.
- `showNoteOn` now treats image/component-only notes as content; the play-bar note is plain text only.
- Step defaults, capture, validation, Update, Duplicate, Import/Export preserve `noteFormat`; invalid values fall back to `text` with a warning.

### Components and actions
- `data-note-include="rule-table:1|2|3|4|alkyl"` resolves the five `namingRules` tables by reference (no copied HTML), sanitizes the component with its own allowlist, and wraps it in `note-embed--rule`; missing keys show a visible fallback.
- `MuLERMoCNote.registerAction(name, handler)` + delegated `[data-note-action]` handling are in place with zero public actions. Buttons without a valid/registered action are unwrapped or marked unavailable. The renderer keeps an optional strip-actions mode for reading-only contexts; v51 ships no presentation focus UI.

### Presentation and authoring
- Presentation keeps the v50 top/left/right text rails. The intermediate wide/focus presentation controls were removed; there is no separate wide or reading-focus mode in v51.
- Authoring note toolbar adds a TXT/HTML toggle, `B I sup sub` formatting, clear, image/table inserts, and a five-key rule-table dropdown. Text→HTML converts line breaks; HTML→text converts back to plain text (image alt text and component keys become markers). Image insert rejects `http://`, protocol-relative, non-raster data URIs, and oversized data URIs, and warns on external `https:` images. The stored note remains a single string.
- The toolbar is flattened inline: expand first, then content controls, then layout (columns/position/size/width). Expand opens a content-only modal note editor that live-syncs with the inline textarea; no preview/Apply/Cancel. Esc or close restores focus to the expand button and the authoring step remains live.
- The predefined-content control is an icon-only dropdown using `addPredefinedItem` from `imgs/add-predifined-item-svgrepo-com.svg`, with the five rule-table options. The existing component select is gone.
- Step actions are icon-only; `Go` now uses the new `skip` icon. The new `addDocumentNote`, `book`, `details`, `infoFeed`, `ingestionReport`, `itemDetails`, and `monitor` icons are registered in `js/ui-icons.js`.
- Note CSS adds table scrolling, image sizing, blockquote/code/link/figure styling, `note-*` callouts, embed cards, the authoring modal editor, and two-column flow inside the note body (not the chrome).

### Dependencies / runtime
- Vendored under `js/vendor/`: jQuery 4.0.0, DOMPurify 3.4.17, licenses and hashes in `js/vendor/README.md`; `.gitignore` keeps the directory tracked.
- Local JSmol updated to 16.4.23 (`JSmol.min.js` + `j2s/`, 48 MB, still Git-ignored). Public loads use the CDN; `?libs=local` switches the script, `j2sPath`, and `serverURL` to the local copy.
- Snap.svg has been removed from v51; the 2D overlay now uses the native `MuSVG` helper. jQuery 4.0.0 is vendored but needs a browser compatibility pass (no removed APIs were found by static grep).

### Docs / checks
- Added `docs/archive/plans/Presentation-Step-Rich-Text-PLAN.md` (locked decisions, security model, phases) and refreshed `docs/didactic-scenario-plan.md`.
- Static: `node --check` passes on all v51 JS; CSS brace balance `305/305` (`jsme-nick-51.css`) and `275/275` (`scenario-51.css`); local v51 HTML asset refs resolve; no duplicate ids in the v51 HTML.
- Earlier runtime suite (Node 22 + jsdom 26 + the vendored DOMPurify/jQuery): 95/95 sanitizer checks and 38/38 scenario-integration checks passed before the presentation wide/focus controls were removed. Those tests still reference the removed `openFocus`/wide APIs, so update and rerun them before reuse. Coverage included tag/attribute/class stripping, links and images (including control-character and encoded `javascript:` variants), table wrapping, all five component keys, missing components, image error fallback, action registry, text/legacy fallback, fail-closed without DOMPurify, plain-text conversion, and jQuery 4 basics.
- Fixed during the runtime suite: remove `USE_PROFILES` so `ALLOWED_TAGS` is a strict allowlist (`<h2>` was previously retained); separate block/`<br>` text nodes with spaces (or newlines) in `toPlainText` (`<p>a</p><p>b</p>` was `ab`); reject control characters in note URLs; fail closed if post-clean/component expansion throws; title-only steps no longer render an empty note body; keep image alt text and component markers when converting a rich note to text.
- Automated Chrome/Firefox matrices now cover all 98 molecules in condensed mode plus the mode sample sweep; remaining manual coverage: 3D/highlights for the 18 new molecules, real 2D/3D refit, JSmol local/CDN loader, jQuery 4 in the complete app, rich notes, the authoring note dialog, and the icon dropdown/skip icons. The two pre-existing skeletal JSmol failures (`butadiene_1_3`, `propadiene`) remain open.

### 2026-10-25 — Additive 18-molecule import (v51, promoted live later that day)
- `js/jsme-nick-nomeclature-moc2-data_51.js`: **80 → 98 `nameExamples` keys**. Added 9 alcohols, 6 dienes and 3 enynes, each with the three embedded 2D MOL forms plus a runtime `mols/nomeclature-moc2/<key>_3D.sdf`; the existing 80 entries and their order are unchanged.
- `js/mulermoc-nom-core-51.js`: bounded alcohol/branch support. Added `fIsAcyclicAlcoholGraph`, `fSupportsAlkylBranchPrefixes`, `fDescribeCarbonBranches`, `fCarbonBranchAlphabeticalKey`, `fNumberedChainSignature`, `fHorizontalEquivalentIndex`, `fMatchNumberedMainChain3D`; updated `fAlkylGroupName` (fragment-aware propyl/isopropyl), `fGetHydrocarbonSubstituentInfo`, `fRankChainPool` (OH locants, multiple-bond locants, branch alphabetization), `fCalcMainChain`/`fCalcMainChain3D`, `fOrientChainPath`/`fOrientChainPath3D`, and `fGuessName` (branched-alcohol slots plus `ξ+δ→α` euphony). Scope remains pure acyclic hydrocarbon/acyclic-alcohol; other homologous-series branch support is deferred.
- `js/mulermoc-nom-molview-51.js`: added `fAlcoholOHNameComponent` / `fAlcoholOHPositionText`; updated alcohol explanation/rule handling, branch grouping and signature-based highlighting/explanations, `fHighlightFG`/`fHighlightFG3D` branch fallback, `fShowNameAnalysis` euphony, and `fGetEtherCommonParts` for the new alkyl-fragment argument. Kept v51 palette and `fFitNameComponents`; did not import `fFit2DSVG`, diene parallel-line drawing, `fLoadMol3D` zoom, or `fAddHydrogens2SVG` label changes.
- Double-bond stereo normalization: the 12 crossed double bonds in the new 2D forms were changed from `3` to `0`; all **293 embedded 2D blocks / 210 double bonds** now have stereo `0`. The same normalization was applied to **9 double bonds in six 3D SDFs** (including the tracked runtime propadiene and Git-ignored local `mols/homo`/`mols/nomeclature` copies); all **175 local `.mol`/`.sdf` files / 213 records / 127 double bonds** now have stereo `0`.
- Checks: 98 keys, no duplicate keys, all 18 have a MOL2D registration and 3D SDF; data/double-bond scans clean. No JS runtime was available in that environment, so `node --check` was not run for this import; browser click-through remained pending. `index.html` was still on **v50** at import time.

### 2026-10-25 — Snap.svg removed from v51 (promoted live later that day)
- Replaced the Snap wrapper in `js/mulermoc-nom-molview-51.js` with a native `MuSVG` helper: `select`, `selectAll`, `attr` (`text` ↔ `textContent`), `remove`, `append`, `.node`, `.toString()`, and `parse` (SVG-namespaced `DocumentFragment`).
- Renamed the live SVG wrapper `molSnap` → `molSvg`; replaced all `Snap(...)`/`Snap.parse(...)` calls and removed Snap labels/comments.
- Removed the vendored Snap script from `mulermoc-nom-51.html` and deleted `js/vendor/snap/`; updated `js/vendor/README.md`.
- v50, older runnable versions, archive files, and the Git-ignored root `snap/` are untouched. `index.html` was still on v50 at removal time.
- Verification: `node --check` passed on all v51 JS after migration; headless Chrome loaded the page with no JS exceptions, rendered the 2D SVG, and applied the colored-symbol class. Full 2D interaction matrix/browser click-through remained pending.

### 2026-10-25 — v51 promoted live; `MuSVG.parse()` OOM/XML fix
- Root cause of the reported Firefox tab crash: `MuSVG.parse()` moved XML-parsed label nodes with `document.importNode()`, which copies rather than removes the source node. The `while (doc.documentElement.firstChild)` loop never advanced and allocated until the content process hit `JSOutOfMemory` (`MozCrashReason: out of memory: 0x0000000000000080 bytes requested`).
- The XML parser also logged `XML Parsing Error: not well-formed` for malformed JSME label markup; the calls returned `null`, but Firefox still reported the parse error.
- Fix in `js/mulermoc-nom-molview-51.js`: parse generated markup with the tolerant `"text/html"` parser and move nodes with `document.adoptNode()`. Malformed labels are recovered instead of skipped, and the node-moving loop terminates.
- Verification: `node --check` passes. Chrome CDP matrix: 98/98 condensed + mode sample sweep (128/130; the two failures are pre-existing skeletal JSmol errors). Firefox 158.0.1 headless WebDriver BiDi: same 128/130, zero XML/OOM/runtime errors. The same two pre-existing failures (`butadiene_1_3`, `propadiene` with `mode2D: "skeletal"`) occur on the Snap baseline at `1c81433`.
- Owner promoted v51: `index.html` now points to `mulermoc-nom-51.html`; v50 and earlier remain runnable.

### 2026-10-25 — Step-note image file picker
- The note image tool now opens a native file picker for PNG/JPEG/GIF/WebP files (≤500 KB) and embeds the selected image as a data URI; `alt` text remains required.
- URL image insertion remains available from the adjacent URL tool in v51 (relative/`https:` sources, same policies); the v52 refinement removes it in favour of the image sizing dialog.
- SVG, unsupported types, oversized files, and missing `alt` are rejected; the inserted image is kept in sync with the inline/modal note editor.

---

## [v50] (presentation text rails left/right + persistent naming shell; previous live, `index.html` → v50 before v51)

New parallel file set `mulermoc-nom-50.html` + `js/*-50.js` + `css/*-50.css`, forked from v49 (the HTML row class was renamed `.HFlex` → `.mainApp3Columns`, inline styles moved to CSS, and the 7 asset refs updated). Adds per-step presentation text placement and a persistent naming shell; the chemistry engine is unchanged, and the molecule data was unchanged at fork time (a later additive update in this version adds 7 alkynes, 73 → 80 keys — see the 2026-10-22 entry below). v50 was live until v51: `index.html` pointed to `mulermoc-nom-50.html`; v49 remains runnable at root. Browser click-through is still pending for the v50 additions (see Checks).

### Default scenario
- `MuLERMoCScenario.defaultScenarioUrl` now points to `scenarios/Αλκάνια-Αιθάνιο-τεστ.scenario.json` (7 steps; steps 5–7 place the note in a left rail with longer text). The previous `scenarios/Αλκάνια-Αιθάνιο.scenario.json` stays on disk for explicit `?scenario=` deep links but is no longer preloaded.

### Per-step text placement (`scenario-50.js`, `scenario-50.css`)
- Additive `styleText.position`: `null`/missing = **Πάνω** (current top card), `"left"` or `"right"` = sticky side reading rail. No schema-version bump; invalid values coerce to top, Export stays minimal, Update preserves the choice, and legacy scenarios load unchanged.
- Step drawer gets an icon dropdown `Θέση: Πάνω / Αριστερά / Δεξιά` beside the existing columns/size/width controls.
- Side layout at ≥1200px: `#scStepText` becomes a **fourth flex item** inside `#mainAppContainer > .mainApp3Columns`, inserted first for `left` and last for `right`, so it shares the row's 8px gap. `#pageContainer`/`#mainAppContainer` widen to `calc(1600px + clamp(300px, 24vw, 420px) + 8px)`; menu/analysis widths use matching clamps. Below 1200px the card returns to the top slot before `#mainAppContainer`.
- The rail is sticky (`top: 50px`, clear of the fixed play bar) and internally scrolling, width `clamp(300px, 24vw, 420px)`, with height capped to the tallest visible app column and the viewport (`min(column height, 100vh - 80px)`), resynced by `ResizeObserver` and window resize. The row switches to `align-items: flex-start` while a rail is active, so the cap measures the app columns rather than a rail-stretched row. Title and credits still span the page.
- Side rails always render one column; a stored 2-column choice returns when the step is placed back on top. The stored `textWidthPx` also applies to top mode only (an inline 980px width would overflow the rail).
- `fViewerHeights2D3D()` skips subtracting the note-card height only while the side layout is actually applied (parent-class probe, so narrow-screen fallback still subtracts). Top↔left/right switches request an `fResizeViewers()` refit after placement settles.
- New rail/class/dropdown styling in `css/mulermoc-nom-scenario-50.css`; version/path comments refreshed in the copied JS/CSS headers.

### Persistent naming shell (`molview-50.js`, `teaching-50.js`, `jsme-nick-50.css`)
- `fDeselectMol()` now clears `nameComponentsList` and calls `fShowNameAnalysis()` instead of emptying `#nameAnalysis`; with no molecule selected, `compCount` is forced to 0 and the container renders a muted `.nameEmptyHint` (“Επιλέξτε μόριο για ανάλυση ονόματος”).
- The naming shell (title + gear + settings panel) renders on page ready via `fShowNameAnalysis()` after `fInitTheory()`, so it is present before any molecule is loaded. The settings panel still opens/closes on demand.
- The shell is always available in full-app/authoring/no-molecule states. In presentation, `show.nameSettings` keeps its existing gate: unchecked still hides the gear + panel + voice buttons, but the `Ονομασία` title remains (legacy `show.naming`/`show.nameClick` untouched).
- `fScenarioApplyNamingChrome` counts actual visible boxes (`.nameCompContainer .nameCompBox:not(.comp-hidden)`) and hides the explain line at zero; a menu-only step's hint only returns after free browse has rendered boxes, so no dead hint points at an empty naming row.
- `.nameEmptyHint` styling lives in `css/jsme-nick-50.css` (full-width, muted italic placeholder).

### Checks
- Static: `node --check` on `molview-50.js`/`teaching-50.js`/`scenario-50.js`; CSS brace balance at the initial check `214/214` scenario + `305/305` main (the scenario file is now `217/217` after the play-bar CSS/icon, `#scPos`, and presentation-title additions); all v50 HTML asset refs resolve. At check time `index.html` still pointed to v49; it now points to v50. Headless DOM smoke check confirmed the persistent `panelTitle`/gear shell renders; the no-molecule placeholder was not browser-validated because the headless applet left component data empty. Static checks were not rerun after the default-scenario and status edits.
- Owner browser click-through pending (wide/narrow, top/left/right switching, menu steps, long notes, 2D/3D refit, no-molecule placeholder, `Name controls` behavior).

### 2026-10-22 — Additive alkyne data + skeletal C labels (still v50)
- Added the 7 missing alkynes to `js/jsme-nick-nomeclature-moc2-data_50.js` (73 → 80 keys): `ethyne`, `butyne_1`, `butyne_2`, `methyl_3_butyne_1`, `methyl_3_pentyne_1`, `methyl_4_pentyne_2`, `ethyl_4_dimethyl_3_5_heptyne_1`. Each gets the three embedded 2D MOL forms plus `mols/nomeclature-moc2/<key>_3D.sdf`; existing 73 entries and their order are unchanged.
- Added `fHideAlkyneSkeletalCarbons()` to `js/mulermoc-nom-molview-50.js`, called from `fUpdateSVG()` before `patchtheNitrogen()`. In `skeletal` mode for `seriesKey === "alkynes"` it removed the `C` label and its rounded backplate; bonds, highlights and numbering untouched. (Superseded the same day — see the generalised entry below.)
- 3D intentionally untouched: no `initialZoom3D`, no `moveto` camera on the new entries, no `spt/init-3.spt` or `fLoadMol3D` change. The large alkyne uses the current v50 default 3D scale/orientation; framing is deferred to a later 3D pass.
- Not imported: remote `fFit2DSVG`, color remapping, name-fitting and scenario changes.

### 2026-10-22 — Skeletal C labels hidden for any sp carbon (still v50)
- `fHideAlkyneSkeletalCarbons()` renamed to `fHideSkeletalSpCarbons()` (`js/mulermoc-nom-molview-50.js`, called from `fUpdateSVG()`). The trigger no longer keys on `seriesKey === "alkynes"`, which skipped every molecule carrying a hetero group: enynes (`seriesKey "enynes"`: `penten_3_yne_1`, `hexen_1_yne_4`, `buten_1_yne_3`, `hexen_2_yne_4`), the yne-ketone/aldehyde (`pentyn_4_one_2`, `propynal`), nitriles and the allene all still showed bare `C` labels in `skeletal` mode.
- New `fMolHasSpCarbon()` reads the parsed core graph (`bondList` + `allAtomsTypeList`): true when a carbon has a triple bond (`C≡C` or `C≡N`) or cumulated double bonds (`C=C=C`, allene). In `skeletal` mode the `C` label and its rounded backplate are removed whenever that holds; plain alkanes/alkenes/alcohols etc. are untouched, so the label removal is a no-op there. Bonds, highlights and numbering unchanged.
- Browser click-through pending for the newly covered cases (enynes, yne-ketone/aldehyde, nitrile, allene) alongside the rest of the v50 checks.

### 2026-10-23 — Owner CSS tweak (still v50)

- `css/mulermoc-nom-scenario-50.css` (commit `845208f`): the scenario play bar is now white with `--darkBlue` text and a `--lightBlue` bottom border (was `--lightBlue` with white text); `#authorLayout` gains a base `0 10px` margin and the pinned margin becomes `0 2px 0 10px`.
- Kept intentionally: the v49 confirm-dialog hover edit in `css/mulermoc-nom-scenario-49.css` (shipped in `24a5ae9`) is the only intentional change to an earlier runnable version; earlier versions are otherwise untouched.
- Checks: the owner's manual check on 2026-10-23 found `214/214` scenario + `305/305` main; the scenario file is now `217/217` after the play-bar icon/`#scPos` additions and the presentation-title fix. Browser click-through still pending.

### 2026-10-23 — Play-bar prev/next icons (still v50)

- `js/ui-icons.js`: added `arrowLeft`/`arrowRight` (from `imgs/arrow-left|right-svgrepo-com.svg`; 22px, `fill` → `currentColor`, viewBox/transform kept, inlined because `imgs/` is gitignored).
- `js/mulermoc-nom-scenario-50.js`: `#scPrev`/`#scNext` are painted with the arrows via `fScenarioPaintIconBtn`, with aria-labels; the `◀`/`▶` text remains the fallback when `ui-icons.js` is unavailable.
- `css/mulermoc-nom-scenario-50.css` (same commit): play-bar/steps borders switch `--darkEarth` → `--lightBlue` (plus the `scList`/`scPresent` hover borders) and a dark `#scenarioPlayBarNextPrevContainer button` rule is added.

### 2026-10-23 — Play-bar Exit spacing (still v50)

- `css/mulermoc-nom-scenario-50.css` (commit `c730ea6`): `#scExit` right offset `10px` → `20px` and `font-size: 1rem`.

### 2026-10-23 — Post-review fixes (still v50)

- `css/mulermoc-nom-scenario-50.css`: side-rail sticky `top` `10px` → `50px` (clears the fixed play bar); rail-active rows use `align-items: flex-start` so the JS height cap measures the app columns instead of a rail-stretched row; `#pageTitle` is forced visible in presentation so the ≤999px landscape h1 hide no longer drops the step title or tucks the top text card under the play bar; UTF-8 BOM removed. The same change also includes the `#scPos` play-bar readout styling and whitespace cleanup.
- `js/mulermoc-nom-scenario-50.js`: `fScenarioSyncStepTextLayout()` now owns the `scTextLeft`/`scTextRight` classes (cleared on the <1200px fallback, Exit, and resize); `fScenarioApplyStepFontSize()` keeps only the refit-on-switch check.
- Docs: v50 canonical URL corrected to `-50`; arrow icons documented as 22px; HTML-copy wording fixed; commit lists and brace counts refreshed.
- Checks: CSS braces `217/217` scenario + `305/305` main; no JS runtime in the review environment, so the two guarded class-toggle edits are static-only verified. Headless 900×700 landscape presentation shows the step title and the top text card below the play bar; full browser click-through still pending.

---

## [v49] (student thesis-work import + alkyl reference table/locant fixes; previous live, `index.html` → v49 before v50)

New parallel file set `mulermoc-nom-49.html` + `js/*-49.js` + `css/*-49.css`, forked from v48 (the html copy changes only the 7 asset refs; the JS/data/CSS files were then edited as described below). Folds in the MSc student's `thesis-work` upgrades (fork `yanisken9/organic-nomenclature-3`, tip `48ca292`): the generic main-chain parent-selection fix, the explicit-`1` unsaturation-locant convention, one new molecule, the alkene lesson scenarios, and an adapted alkyl reference table shown for branch/locant components. Namelecule product-layer files are deliberately **not** imported (see below). At release, `index.html` redirected to v49; v50 now supersedes it, and `*48*` and earlier remain runnable at root.

### Main-chain parent selection for acyclic alkanes (`core-49.js`)
- New graph helpers `fIsAcyclicHydrocarbonGraph`, `fCarbonBranchLocants`, `fCompareLocantSets` (0-based graph indices, 1-based locants; first-differing-locant compare, never sums).
- `fRankChainPool(paths, req, scoreFn, orientFn, connList, typeList)`: after the existing eligible/multiple-bond/length/FG-anchor tier, **only when `bestMu === 0` and the graph is a connected acyclic all-C/H structure**, keep the candidates with the most carbon branches, then the lowest oriented branch-locant set; all graph-equivalent ties retained.
- `fOrientChainPath` / `fOrientChainPath3D`: carbon-branch locants join the tier-3 detachable-prefix set for those graphs. Both `fRankChainPool` call sites pass the 2D/3D connectivity/type arrays.
- Effect: `ethyl_3_dimethyl_2_5_hexane` offered 6 candidate paths (some producing `4-αιθυλο…`); now 4 equivalent paths, all `3-αιθυλο-2,5-διμεθυλοεξάνιο`. Multiple-bond/FG/ring/heteroatom molecules keep their existing ranking.

### Explicit terminal unsaturation locant (`core-49.js` `fGuessName`)
- Branched hydrocarbons with a single multiple-bond type now always keep the bond locant in `comp1No`, **including position 1** (teaching convention): `3-μεθυλο-1-βουτένιο` (was `3-μεθυλοβουτένιο`). Mixed en-yne keeps the double locant in `comp1No` and the triple in `comp3`. Consistent with the existing haloalkene behavior (`4-βρωμο-1-βουτενιο`).

### Data (`data_49.js` → 73 keys)
- New `ethyl_3_dimethyl_2_5_hexane` (C10H22, PubChem CID 521421): three embedded 2D MOL forms + `mols/nomeclature-moc2/ethyl_3_dimethyl_2_5_hexane_3D.sdf` + `mols/new_molecules/` sources.
- Stored `mainChain_*` filled for `methyl_2_propene`, `methyl_3_butene_1`, `ethyl_3_dimethyl_2_5_hexene_2` (this activates the "Από δεδομένα" bullet for them, per the v48 non-empty-array rule); `methyl_2_propene` formula normalized to `CH2=C(CH3)2`.

### Scenarios
- Imported `Αλκένια-Ονοματολογία_και_διακλαδώσεις.scenario.json` (22 steps) and `Αλκένια-Αιθένιο.scenario.json` (7 steps) from the student's set. The numbered/English lesson drafts and the old `ethene.scenario.json` were not imported.

### Deliberately not imported
- Namelecule product layer (`css/namelecule-*.css`, `design/*`, `assets/*`, `AGENTS.md`, welcome/library, theory library, loading/error screen, `showStepNumbers`/`reserveTitleSpace`, mint/teal theme). The alkyl table was reimplemented locally with nested divs and the existing palette (see below), not copied with the product layer.
- Their `fFitNameToWidth` / `--nl-name-scale` name fitter — v48's `fFitNameComponents` (0.7 scale floor + horizontal-scroll fallback) is kept as the better (legible, floored) behavior.
- Their text-parsing branch highlight/explain — v48's structural highlight is kept.

### Alkyl reference table + locant rule-table fixes
- Converted the alkyl reference table from a `<table>` to the shared nested `ruleRow` divs, so it uses the existing rule-table palette and `.ruleRow.selected` highlight instead of a separate table stylesheet.
- Branch locants (`compNumber1` / `compNumber2`) now select the alkyl table as well as branch names; the branch early-return paths reveal the rule panel instead of leaving `#ruleTheoryContainer` hidden.
- Added the missing `compBondType2` / `compEndNumber` rule cases, fixing the `undefined` rule tile/table on enyne `-ιν-` selections.
- `fGetNameComponentLocants` now splits comma- and hyphen-joined locants, covering the extra-group `comp0b` form.

### Checks
- JS syntax checked on the changed `*-49.js` files (esprima); CSS braces balanced (301/301); no leftover `alkylRuleTable`/`tr.selected`/`table-layout` selectors; every scenario `selectedMol` key exists in the 73-key set; 73/73 data keys and `reg()` calls. Owner browser click-through pending.

---

## [v48] (fluid viewers + authoring pin-dock + single/double-viewer height; live, `index.html` → v48)

New parallel file set `mulermoc-nom-48.html` + `js/*-48.js` + `css/*-48.css`, copied byte-identically from v47 (only the 7 asset refs in the html differ). `index.html` now redirects to v48 (owner flipped it live); `*47*`/`*46*` remain runnable at root, untouched. All work below is `*48*`-only (plus the shared `js/ui-icons.js` icon keys `pin`, `closePanel`, `deleteStep`). Pre-fork owner tweak carried over: `body`/`html` `overflow-x` handling in the v47 stylesheet.

### v48 review fixes (code + docs)

- **Naming** (`core-48.js` `fGuessName`): mixed en-yne **with** an alkyl branch now keeps an internal double-bond locant in `comp1No` (the branch locants overwrite `comp0`; the triple locant was already in `comp3`). A terminal double bond (locant set all `1`) stays unlocanted, matching the single-type hydrocarbon path. The haloalkene path is unchanged and intentionally retains the double-bond locant even at position 1 (owner-confirmed: `bromo_4_butene_1` → `4-βρωμο-1-βουτενιο`).
- **Present-start failure** (`scenario-48.js` `fScenarioPresentBegin`): when `fScenarioApply` cannot start the step, the stashed author settings are restored and the URL is reset to the bare path (the `#step=` marker and `?scenario/?present` query are cleared), so a retry cannot re-stash partially applied state.
- **Confirm dialog a11y** (`scenario-48.js`): `fScenarioConfirm` now traps Tab inside the panel and marks the rest of `body` `inert` while open (tab trap is the fallback where `inert` is unsupported); focus restore unchanged.
- **Viewer-height controls** (`molview-48.js`): both Auto readouts resync after a title-bar 2D/3D toggle (220 ms, after the slide), and the single-viewer slider `max` is now `min(live full height, VIEWER_MAX_H)`; the live value is clamped to the same ceiling.
- **Docs/comments**: `didactic-scenario-plan.md` sample now uses the exported `"app": "mulermoc-nom-44"`, documents `viewerBothHeight`, and states that `chainIdx` **is** captured (the stale "stepper walk index never stored" note and the matching `molview-48.js` comment are corrected). Several stale `-44`/`-45` header comments, the pinned `540px`→`480px` band comment, and an orphan `deleteScenario` icon comment were refreshed; a few `-44`/`-45`/`-46` references remain in comments only (no runtime effect).
- **Known limitations (not changed in this pass)**: `fGetNameComponentLocants` splits only on commas while `comp0b` joins extra alkyl groups with `-`, so slot-1 branch highlight/explanation (`compNumber2`/`compSecondSub2`) sees only the first locant when 3+ distinct alkyl groups exist; `fGetNameComponentMultiplier` uses a leading `δι-/τρι-/…` heuristic, so a single substituent whose name starts that way (e.g. τριφθορομεθυλο) can be described as a count; no bundled molecule exercises mixed en-yne **with** an alkyl branch (existing `hexen_1_yne_4`/`hexen_2_yne_4` are unbranched), so the new `comp1No` path is inspection-verified only.
- **Checks**: `git diff --check` clean; CSS braces and static refs re-checked. `node --check` is unavailable in this environment; owner browser click-through pending.

### Local alkene trial molecule + locant/highlight fixes + name auto-fit

- **New data** (`js/jsme-nick-nomeclature-moc2-data_48.js` + `mols/nomeclature-moc2/ethyl_3_dimethyl_2_5_hexene_2_3D.sdf`): added `ethyl_3_dimethyl_2_5_hexene_2` (3-ethyl-2,5-dimethylhex-2-ene, `C10H20`, PubChem CID 56988951) with three 2D MOL forms and a 3D SDF; stored `mainChain_*` arrays are empty → algorithmic (72 total `nameExamples` keys).
- **Naming fix** (`core-48.js` `fGuessName`): substituted hydrocarbons with an internal double/triple bond dropped the bond locant because the substituent locants overwrote the `comp0` bond prefix. A guarded `comp1No` fill now preserves the locant only when a single bond type is present and its locant set is not all `1`; terminal alkene names stay unchanged (e.g. `2-μεθυλοπροπένιο`, `3-μεθυλοβουτένιο`). The new molecule now renders `3-αιθυλο-2,5-διμεθυλο-2-εξένιο`.
- **Highlight fix** (`molview-48.js` `fGetHydrocarbonBranchHighlight[/3D]` + `fHighlightFG[/3D]`): clicking an alkyl name/number component highlighted every side branch. The helpers now accept a group slot and filter side branches by the locants in `nameComponentsList[slot*2]`; `FGno`/name-component mode selects the slot (`comp0/1` → first alphabetically, `comp2/3` → second). For the trial molecule `3-`/`αιθυλο` highlights only the ethyl branch and `-2,5-`/`διμεθυλο` only the two methyls, in 2D and 3D.
- **Branch explanation fix** (`molview-48.js` `fExplainNameComp`): on branched hydrocarbons the alkyl number/name components now explain the alkyl branch instead of a generic secondary functional group. The branch check runs before the `nameComponentsList[3]` (second substituent group) test, and `compNumber2`/`compSecondSub2` gain the same per-slot (`fGetBranchDisplayName(1)`) branch text. Singular components keep the position/name wording (`Δηλώνει τη θέση…` / `Δηλώνει το όνομα…`), while multiple locants (`-2,5-`) switch numbering components to `Δηλώνει τις θέσεις…` and multiplier prefixes (`δι-/τρι-/τετρα-…`) switch substituent name components to `Δηλώνει το πλήθος των…` (alkyl branches and secondary characteristic groups, 2D/3D).
- **Name auto-fit** (`css/jsme-nick-48.css` + `molview-48.js` + `teaching-48.js`): the name component row could exceed `#analysisCol`. `fFitNameComponents()` binary-searches a `--nameCompScale` on `.nameCompContainer` (boxes and `+` signs scale; transitions disabled while measuring) and toggles a `.nameOverflow` horizontal-scroll fallback (`justify-content: flex-start`) at the `0.7` scale floor. Re-runs after every `fShowNameAnalysis`, box/cross toggles, name-box selection, and on a debounced `#analysisCol` `ResizeObserver`.
- Checks: headless local-HTTP harness (long names, boxes/`+` toggles, 120px column, `comp0`/`comp2` highlight) passes with no JS errors; `node --check` on the five `*-48.js` files; `git diff --check` clean. Owner browser click-through pending.
- Docs synced to 72 keys; the 71-key entry below remains historical.

### Main-chain multiple-bond priority + alkene test molecules

- **Ranking** (`mulermoc-nom-core-48.js`): Step 7 and `fRankChainPool` now choose terminal-to-terminal paths by max CC multiple bonds (C=C + C≡C) → max C=C → longest chain → most FG anchors. The FG-anchor cover filter remains first (top-priority FG anchors), and all chains tied on the winning tier stay in the stepper pool. Orientation/numbering (`fOrientChainPath[/3D]`) is unchanged, preserving stored-data/FG behavior.
- **New data** (`js/jsme-nick-nomeclature-moc2-data_48.js` + `mols/nomeclature-moc2/`): added `methyl_2_propene` (`CH2=C(CH3)CH3`, PubChem CID 8255) and `methyl_3_butene_1` (`CH2=CHCH(CH3)CH3`, CID 11239) with three 2D MOL forms each and 3D SDFs; stored `mainChain_*` arrays are empty → algorithmic (71 total `nameExamples` keys).
- **Result**: `methyl_2_propene` stepper now offers **2** chains (both contain C=C; the saturated `CH3–C–CH3` path is gone); `methyl_3_butene_1` remains 2. Static regression over all 2D representations: only `methyl_2_propene` pool changes (3 → 2), no selected-chain changes; FG + multiple-bond molecules (`penten_1_one_3`, `pentyn_4_one_2`, etc.) have a single carbon path and are unchanged. Owner browser-tested the stepper.
- **Repo**: `archive/Giannis_Skendros/` ignored via `.gitignore` (contributor archive, not published).
- Docs synced to 71 keys; historical 69-molecule references left unchanged.

### Scenario/step delete: dedicated icons + red danger hover + confirm dialog

- **Icons** (shared `js/ui-icons.js` + `scenario-48.js`): three new registry keys originally added — `deleteScenario` (`imgs/delete-scenario-svgrepo-com.svg`, Illustrator `-9 -244 800 800` set, beside `columns1/2`), `closePanel` (`imgs/close-panel-svgrepo-com.svg`, same set), `deleteStep` (`imgs/clear-svgrepo-com.svg`, `0 0 512 512`, beside `closeSmall`) — all `fill → currentColor`, 16px, source `<title>`/ids/`enable-background` stripped. The `imgs/*` SVGs are **gitignored** (`.gitignore:69`), so the art ships **inlined** in `ui-icons.js` exactly like `pin`/`saveImage`. Wiring: the scenario-card `.scDelete` is painted icon-only via `fScenarioPaintIconBtn(…, "deleteStep", "Διαγραφή σεναρίου")` (icon-only helper; the `✕`/tooltip stays as the no-registry fallback; the card briefly used the `deleteScenario` key before the owner's icon tweak, `11685fb`, and that key was dropped in review as unused); `#scCloseBar` gets `closePanel` (mirror of the `#scPin` hydration — registry-first, `✕` fallback, onclick untouched); the step-row `Διαγραφή` action switches its icon key `closeSmall` → `deleteStep` (key only — label/aria unchanged). `#scCloseBar svg` joins the shared 16px sizing rule. `--redAlert: #b90000` added to `jsme-nick-48.css` `:root` (used by the danger hover and the dialog).
- **Red danger hover** (`scenario-48.js` + `mulermoc-nom-scenario-48.css`): the step-row delete button takes a `delete` class; new `#scenarioAuthorBar .scenarioDrawer .srow .scIconBtn.delete:hover { background/border-color: var(--redAlert); color: #fff }` — **id-qualified** so it out-specifies the generic `#scenarioAuthorBar button:hover` (`(1,5,1)` beats `(1,1,1)`; a bare `.srow … .delete` selector would lose). Mirrors the existing `#scenarioAuthorBar .scPresent.scIconBtn:hover` override pattern.
- **Confirm before delete** (`scenario-48.js` + `mulermoc-nom-scenario-48.css`): both destructive deletes (scenario card, step row) now route through a small modal — `fScenarioConfirm(msg, onYes, yesLabel)` builds a singleton `#scenarioConfirm` (lazy, like `#scenarioToast`) fixed backdrop (z-index **700**, above the toast at 600) with a `role="dialog"` `aria-modal` panel: message + `Άκυρο` + a red `Διαγραφή`. **Άκυρο** gets the initial focus (safe default); ESC (capture-phase listener, so it cancels the dialog and does **not** also close the author bar via the document keydown at `:2468`) / backdrop click / `Άκυρο` cancel; `Διαγραφή` closes then runs the delete. Scenario message names the card (`Διαγραφή σεναρίου «title»; Τα βήματά του θα χαθούν.`, title fallback `«χωρίς τίτλο»`), step message the number (`Διαγραφή βήματος N;`). **Always** confirms (even a step-less card). No schema change.

### Scenario authoring: per-step Present + persistent drawer

- **Per-step Present** (`scenario-48.js` + `css/mulermoc-nom-scenario-48.css`): each step row carries a `.scPresentStep` button (`screen` registry icon, dark-blue chrome) between Go and Update. It calls `fScenarioPresentBegin(scenId, idx)` with the row's 0-based index, so playback can start mid-scenario; the card's `Play ▶` calls the same helper without an index, which defaults/clamps to step 1. `fScenarioPresentBegin` moves to top level (it was nested inside `fScenarioBuildUi`), defaults `startIdx = 0`, clamps it to the step range, and writes `#step=<start + 1>`. The temporary start-at step number input and its clamp/sync helpers are removed; row Present is the targeted entry point and card Play is always step 1. Button-panel gap is back to `10px`, keeping the four actions on one row.
- **Drawer state survives authoring hide and Play → Exit** (`scenario-48.js` + CSS): authoring-off and present entry no longer strip `.scenarioDrawer.open` or `.scList.active`; a CSS rule hides the still-open drawer while `#scenarioAuthorBar` is closed or presenting (`visibility:hidden` + `pointer-events:none`, delayed to ride out the bar slide), so close → reopen and Play → Exit return to the same card and scroll position. The Steps button and bar-gap click still close it deliberately. After Exit, `fScenarioScrollDrawerToStep` scrolls only that drawer to the presented row (`requestAnimationFrame` + a 120ms second pass, since the pin-dock reflow can settle late).
- **Step Delete at the row corner** (`scenario-48.js` + CSS): the step-row Διαγραφή moves to the row's top-right corner as a transparent close affordance (red on hover). Row action wiring is now class-bound (`.scGo`, `.scPresentStep`, `.scUpdate`, `.scDupe`, `.scUp`, `.scDown`, `.delete`) instead of positional `button:not(.scNoteBtn)` indices, so adding Present cannot shift the other handlers.
- **Checks**: `node --check`, balanced CSS braces, `git diff --check`; headless integration: card Play at index 20 starts at index 0, row Present starts at index 10, drawer stays open and Exit scrolls to the presented row, no console errors. Owner browser click-through pending.

### Authoring pin-dock (scenario bar beside the app)

- **Pin-dock (current design)** (`scenario-48.js` + `mulermoc-nom-scenario-48.css` + `mulermoc-nom-48.html` + shared `js/ui-icons.js`): pin button (`#scPin`, registry `MuLERIcons.pin` from `imgs/pin-svgrepo-com.svg`, emoji fallback) in the scenario title row; pinned, `fScenarioSetPinned()` reparents the bar into `#pageContainer` (absolute, `top/bottom/right: 0`, so it always equals the page container's height from title zone to footer and can never drive layout height). Structure: `#pageTitle` above, `#authorLayout` (thin `relative` wrapper, renamed `#panelContainer` → `#mainAppContainer` holding exactly the three app columns), `#creditsUs` footer; pinned, `#pageContainer` is a centered `1600px + 480px` unit (`min-height`, not fixed height), `#pageTitle` and `#creditsUs` (also `width: auto`) yield the 480px band via right margin, and `#mainAppContainer` is the horizontal scroller. The viewer is frozen from a **pre-dock** width read (measuring after the class toggle locked stretched wide-screen pixels — order matters); the row keeps its inline `justify-content: safe center`; edge tab hidden, pin button lit; bar look: 10px navy border, no shadow, square corners. Live-only `MuLERMoCScenario.pinned` flag (never in step JSON); authoring-off (✕/ESC) and Present entry force-unpin (Exit returns to the overlay bar).
- **Pinned viewer width knob** (CSS only): `--viewerPinnedWidth` (`:root` in `jsme-nick-48.css`, default `400px`) consumed as a `max-width` ceiling over the inline measured lock — wide viewers shrink to the tuned value, narrow ones never forced wider; `min-width: 290px` / `max-width: 620px` bounds hold; the fluid pipeline follows with no JS change. Retune: one `:root` line + hard refresh.
- **Pin preference persists across close/reopen** (`scenario-48.js` only): new session-scoped `MuLERMoCScenario.pinPref` records the author's pin choice (set by the pin button; never in step JSON, no `localStorage`). Internal forced unpins (✕/ESC authoring-off, Present entry) leave the preference untouched, so `fScenarioApplyPinPref()` re-docks the bar when authoring reopens via the `Σενάρια` tab and on Present → Exit; presentation itself always hides the bar (unchanged). A deep-link present (`?scenario=…&present=1`, authoring off) exits with no bar/pin. The scenario panel still starts **closed** on page load; the preference **defaults to pinned**, so the first `Σενάρια` open docks the bar (only `pinPref` defaults true — `pinned` stays false so the dock is actually applied on open). A session unpin is remembered until reload, which restores the pinned default.
- **Row centering via `safe center`** (`48.html` + `scenario-48.js`): the app row (`#mainAppContainer > .HFlex`) now carries inline `justify-content: safe center` instead of `center`, and `fScenarioSetPinned()` no longer rewrites the row's `justify-content` (the old `flex-start`-while-pinned workaround and its unpin clear are removed). The columns stay centered when they fit and auto-left-align only when pinned content overflows the horizontal scroller, so the left menu column stays scroll-reachable; `fScenarioSyncScroller()`'s end-states stay truthful. Also fixes unpin not restoring center (the clear previously dropped the inline value). `safe` fallback: Chrome/Edge 115+, Firefox 63+, Safari 17.6+; older browsers drop the declaration and left-align.
- **Pinned drawer fill** (CSS only): the accordion-open card becomes a flex column claiming leftover bar height (`:has()`, no JS; `min-height: 85vh`) and the open drawer scrolls internally; grow animation is instant-tall + fade when pinned, slide-down kept unpinned.
- **Pinned scroll cues** (`48.html` + `scenario-48.js/css`): the container's native bottom scrollbar sits below the fold (a native top bar is impossible; `direction`/`rotate` hacks rejected — they threaten Snap coordinate mapping), so edge `‹ ›` buttons (viewport-anchored `top: 40vh`, shown only when pinned AND overflowing, end-disabled, 0.8-viewport smooth steps, reduced-motion aware, registry chevrons with text fallback), a branded scrollbar thumb, and a managed `tabindex` carry discoverability; `fScenarioSyncScroller()` owns the states (pin toggles, passive scroll, container observer, post-pin re-check). (Edge fade veil retired — see tuning bullet.)
- **Pinned bar slide via WAAPI** (`scenario-48.js` + `mulermoc-nom-scenario-48.css`): opening Σενάρια with the pin preference on (and Present → Exit) **snapped** the docked bar instead of sliding it in. Root cause: docking **reparents** the bar into `#pageContainer` and `.open` lands in the same task, so the CSS `transform` transition never sees a clean closed→open pair (reparenting suppresses it) — CSS-only attempts (dropping the pinned `transition:none`/`transform:none` overrides, then a reflow + single/double-`requestAnimationFrame` nudge) still snapped. Fix: the motion is driven imperatively by the **Web Animations API** — `fScenarioSlideBar(dir, onDone)` runs `bar.animate([{transform:'translateX(100%)'},{transform:'none'}], {duration:250, easing:'ease'})` (reverse for out, `fill:'forwards'` + `.cancel()` on finish), which no reparent/timing can suppress. `.open` stays the state authority (visibility + final transform); `body.scPinned #scenarioAuthorBar` keeps `transition: none` (so CSS never races WAAPI) plus the geometry/`border`/`max-height`/shadow (transform/visibility/pointer-events still dropped so `.open` controls them). **Open** (`fScenarioApplyPinPref`) adds `.open` once → slide-in. **Close** (pinned) slides the still-docked bar out *first* (staying `.open`), then unpins + hides + tears down from `onDone` while `fill:forwards` holds the off-screen pose — this avoids the remove-then-re-add of `.open` that previously flashed close→open→close; the helper returns `false` under reduced-motion/no-WAAPI so the close falls back to the original unpin-then-CSS path. The direct pin-button dock stays instant. Unpinned open/close is untouched (still the CSS overlay slide).
- **Pinned layout tuning (owner styling)** (`scenario-48.css` + `jsme-nick-48.css` + `mulermoc-nom-48.html`): pinned band narrowed **540px → 480px** (`#pageContainer` `calc(1600px + 480px)`; `#pageTitle`/`#creditsUs`/`#mainAppContainer` `margin-right: 480px`; `#scenarioAuthorBar` `width`/`max-width: 480px`) and the cue column offset follows (`#scScrollRight` `548px → 488px`). `#scPin` takes a `2px solid var(--veryLightBlue)` border (was 1px transparent) and `#scPin.active` fills `var(--vibrantGreen)`/white (was `var(--darkEarth)` + white border). Pinned title row fills dark — new `body.scPinned #scenarioPlayBarTitle { background: var(--darkBlue); margin-bottom: 10px; padding-top: 0 }` — and the base `.scTitleText`/title rules are simplified (font-family, margins, padding, background, border, radius dropped). Open pinned drawer card `min-height` 60vh → **85vh** (`.scenarioDrawer.open` 80vh commented, fills via flex). **Fade veil retired**: `#scScrollFade` block + its show rule commented in CSS and the div commented in `mulermoc-nom-48.html`. `css/jsme-nick-48.css` `.JmolContainer { height: 240px }` commented so the 3D container height is fluid (follows the v48 native `setSize` pipeline).

### Adaptive pinned viewer width (CSS `clamp`, no JS)

- **Problem**: while docked, `body.scPinned #viewerCol { max-width: var(--viewerPinnedWidth, 400px) }` forced the viewer to ≤400px on **every** screen — wasting width on large monitors (the row `#menuCol` 230 + gaps 20 + viewer + `#analysisCol` 350 plus the 480px band has ample room) while common 1366–1440 laptops still overflowed and showed the scroll cues.
- **Change** (`mulermoc-nom-scenario-48.css` + `jsme-nick-48.css`): the pinned `#pageContainer` becomes an inline-size query container (`container-type: inline-size`; safe — it is already `position:relative` and the only `position:fixed` element, `#rotatePrompt`, is a direct `body` child). The pinned viewer cap becomes fluid:
  `body.scPinned #viewerCol { max-width: clamp(var(--viewerPinnedWidth, 400px), calc(100cqw - 1090px), 620px) }`.
  The inline pre-dock flex-basis measured in `fScenarioSetPinned` remains the upper bound (620px), so the viewer keeps its **original** width when the screen has room; it eases down only as needed so the row plus the 480px band fits, with `--viewerPinnedWidth` (now documented as the clamp **floor**, default 400px) as the minimum. `100cqw` = page-container content width (already excludes the scrollbar); `1090px` = band 480 + menu 230 + gaps 20 + analysis 350 + border/rounding slack.
- **No JS**: resize is handled natively and the existing `#viewerCol` ResizeObserver (fluid viewers) and `#mainAppContainer` ResizeObserver (scroll cues) follow through the verified pipeline. Unpinned layout is untouched. Behavior: viewport ≳1730px → original width; ~1500–1730px → eases 620→400; below → pinned at 400 with cues if it still overflows.

### Main-chain "Από δεδομένα" bullet inactive without stored data

- **Bug** (`molview-48.js` `fUpdateChainModeButton`): the "Από δεδομένα" bullet of the `Υπολογισμός κύριας αλυσίδας:` row was gated with `!!nameExamples[selectedMol]?.["mainChain" + suffix]`, and `!![]` is `true` — so molecules with **empty** stored chain arrays still showed the option active. (Missing **keys** were already handled; empty arrays were not.) Found in ten molecules in `jsme-nick-nomeclature-moc2-data_48.js`: the ethers/esters (`dimethylether`, `ethyl_methyl_ether`, `diethyl_ether`, `isopropyl_methyl_ether`, `ethanoic_methyl_ester`, `propanoic_methyl_ester`, `methyl_methanoate`, `isopropyl_ethanoate`) plus the placeholders `methyl_2_pentane`/`dimethyl_2_3_butane`, all `mainChain_*: []`.
- **Fix**: `hasChainData` now requires a **non-empty array** (and treats **no selected molecule** as no data, so the bullet starts inactive on load). Empty/missing → `disabledRadio` (`.disabledRadio`: `opacity:.35` + `pointer-events:none`, already guarded by the click handler) and `mainChainMode` auto-falls back from `data` to `algorithmic` (pre-existing `else` branch). An init call in the `$(document).ready` block (`teaching-48.js`) sets the landing state.
- **Scenario sync**: `fScenarioSyncControlUi` (`scenario-48.js`) now calls the guarded `fUpdateChainModeButton()` (after the `fUpdateDiagr2DButton()` pass, so `mode2D` is resolved) — mirrors `fSyncAtomColorModeDisabled()` added last commit; runs at both `fScenarioApply` call sites, so a step applied with `mainChainMode: "data"` on a no-data molecule re-syncs the bullet and the mode.
- **Consistency hardening** (`molview-48.js`): `fHighLightMainChain`, `fHighLightMainChainBonds` and the skeletal case of `fShowNumbering` used the same truthiness test, so an empty stored chain was treated as valid and produced an **empty** highlight. They now fall back to the algorithmic chain when the stored array is missing/empty.
- No CSS/HTML change; `scenarioVersion` unchanged (live-only UI state).

### Save-image buttons follow the 2D/3D ρυθμίσεις checkbox (per-step)

- **Bug** (`scenario-48.js` `fScenarioChrome`): in playback `#save2DBtn`/`#save3DBtn` were gated on `show.save["2D"/"3D"]`, but **no authoring UI writes `show.save`** (the per-step drawer only carries the `2D/3D ρυθμίσεις` checkboxes, which write `show.controls`), so the save-image buttons never appeared even with a checked ρυθμίσεις bar.
- **Fix**: the two buttons now ride their control bar — shown whenever `show.controls["2D"/"3D"]` is checked (and that viewer visible) — driven by the class-aware `fScenarioShowBar` (a stale `hide` class from a no-viewer exit could otherwise defeat the inline-display restore). A stored `show.save` stays an independent OR trigger for legacy files. No schema change; "Update" already preserves `show.controls`. (v48 files only.)

### Present step-text reserved in the viewer height fit

- **Bug** (`molview-48.js` `fViewerHeights2D3D`): the viewer budget subtracted the header, `#pageTitle` and `#creditsUs` but **not `#scStepText`** — the per-step note card, a normal-flow sibling above the app columns. So in presentation, a two-viewer step carrying a note sized the viewers to the full height and the note pushed the page into scroll.
- **Fix**: subtract the visible step-text card's full footprint (its `offsetHeight` plus computed top/bottom margins; `margin: -10px auto 20px auto` → net + 10px) from `total`, so the equal split (and the single-viewer Όριο ύψους ceiling) leaves room for the note. Authoring is untouched (`#scStepText` is `display:none` → `offsetParent` null). (`scenario-48.js` `fScenarioChrome`): the step apply fits the viewers *before* `fScenarioChrome` writes the new card, so a re-fit now runs right after `fScenarioFillStepPanel`/`fScenarioHide("scStepText")` while presenting — `offsetHeight` forces the fresh layout. Width-driven re-fits still come from the `#viewerCol` observer.

### Shared 240px viewer min-height floor

- **Change** (`molview-48.js` + `jsme-nick-48.css` + `mulermoc-nom-48.html`): the two viewer floors (**2D 200 / 3D 120**) are unified into a single **240px** minimum, `const VIEWER_MIN_H`, applied in `fViewerHeights2D3D` (the `out.full` / single-viewer cap math and the final `h2`/`h3` clamps). With a long present note card the viewers now stop at 240px instead of the old 120px 3D floor; the page scrolls rather than squashing them further. The CSS min-heights mirror it (`.JmolContainer`, `#jsmeNomeclatureSVG` → 240px) so the applet box and DOM agree. The max-height control follows the same floor (`fViewerMaxHeightFull` ceiling, `#viewerMaxHeightRange` `min`). The tiny-screen phone cap (`innerHeight < 430` → 30%) is unchanged and still wins as the final ceiling. (Live value later tuned down by the owner to **150**, and the CSS floor is now driven by the JS constant via the `--viewerMinH` variable — see "Double-viewer height".)

### Double-viewer height (Ρυθμίσεις control, per-step)

- **Control** (`mulermoc-nom-48.html` + `molview-48.js`): new `#viewerBothHeightSetting` row in the viewer-settings panel — label `Ύψος δύο viewers (σύνολο):` + `#viewerBothHeightCheck` (generic `.checkBoxContainer`, unchecked by default) + `#viewerBothHeightRange` (fixed `min 300`, `max 1000`, `step 10`) + `#viewerBothHeightVal` readout. **Unchecked = Auto** (the equal split both viewers get today), **checked = Manual**. The number is the **combined 2D+3D height**; each viewer takes half. `fViewerBothHeightSync()` mirrors state into the control (Auto shows the current combined height), `fViewerBothHeightFromUi()` writes the live global and re-fits on every slider `input`, `fInitViewerBothHeight()` binds (deferred-tick read of the generic checkbox toggle; re-binds on `DOMContentLoaded` if the panel isn't parsed yet) — parallel to the single-viewer max-height trio. Reuses the existing `.settingRow`/`.viewerHeightRange`/`.viewerHeightVal` classes.
- **Engine** (`molview-48.js`): new live global `viewerBothH` (px | `null` = Auto; never `localStorage`) plus constants `VIEWER_BOTH_MIN = 300` / `VIEWER_BOTH_MAX = 1000`. When **two** viewers are visible and `!raw`, `fViewerHeights2D3D` **overrides** each viewer's height with `round(clamp(viewerBothH, 300, 1000) / 2)` (so 300 → 150px each, 1000 → 500px each) — an override, not a cap, so the viewers both grow and shrink as the slider moves (`cap` math could only shrink, which is why the first cut appeared to do nothing when the auto split was already below the slider). Auto (`viewerBothH == null`) leaves the equal split byte-for-byte unchanged; `raw` skips it. The phone cap still trims. Independent of the single-viewer cap — each governs its own visibility case.
- **Floor alignment** (`css/jsme-nick-48.css` + `molview-48.js`): the viewer CSS `min-height` (`.JmolContainer` / `#jsmeNomeclatureSVG`) is now `min-height: var(--viewerMinH, 150px)`, and `molview-48.js` pushes the live `VIEWER_MIN_H` (150) into `--viewerMinH` at load — so the DOM floor follows the single JS constant instead of a hand-copied literal (which had drifted: 240 vs 200, then 200 vs 150). The bottom of the combined range (300 → 150px each) is therefore actually reachable instead of being clipped by the DOM floor.
- **Scenario** (`scenario-48.js`): per-step `show.viewerBothHeight` (additive, no schema change). `fScenarioValidViewerBothHeight` (null/empty → `null`; `parseInt`, clamp the combined 300–1000; invalid → `null`), captured via `fScenarioG("viewerBothH")`, defaulted/normalized in `fScenarioDefaults`, warned in `fScenarioValidate` on non-empty invalid input. `fScenarioApplyViewerMaxHeight` (called at both apply sites) now also sets `viewerBothH` and syncs the control; the value is stashed/restored around Present via `fScenarioStashAuthorSettings`/`fScenarioRestoreAuthorSettings`.

### Single-viewer max height (Ρυθμίσεις control, per-step)

- **Control** (`mulermoc-nom-48.html` + `jsme-nick-48.css` + `molview-48.js`): new `#viewerMaxHeightSetting` row in the viewer-settings panel — label `Όριο ύψους μεμονωμένου viewer:` + `#viewerMaxHeightCheck` (generic `.checkBoxContainer`, unchecked by default) + `#viewerMaxHeightRange` (`min 150`, dynamic `max`, `step 10`) + `#viewerMaxHeightVal` readout. **Unchecked = Auto**, **checked = Manual**. `fViewerMaxHeightSync()` mirrors state into the control, `fViewerMaxHeightFromUi()` writes the live global, `fInitViewerMaxHeight()` binds (deferred-tick read of the generic checkbox toggle; re-binds on `DOMContentLoaded` if the panel isn't parsed yet), `fViewerMaxHeightFull()` returns the dynamic ceiling (`max(VIEWER_MIN_H, fViewerHeights2D3D(true).full)`). The panel's `.open` now scrolls internally (`overflow-y:auto`, `max-height: min(70vh, 400px)`) so added rows never clip.
- **Engine** (`molview-48.js`): new live global `viewerMaxH` (px | `null` = Auto; never `localStorage`). `fViewerHeights2D3D(raw)` now also returns `full` (single-viewer height, independent of current visibility) and, when **one** viewer is visible and `!raw`, caps the survivor at Auto = `shareFor(2)` (both-visible height, so hiding the other viewer never resizes it) or the explicit `viewerMaxH`, clamped into `[floor, single share]`. `raw` skips the cap (the slider-ceiling measurement). The 2D CSS floor drops **244 → 200px** (`#jsmeNomeclatureSVG`), matching the engine's 2D floor (3D stays 120).
- **Persistence** (`scenario-48.js` + `molview-48.js`): additive optional `show.viewerMaxHeight` (number px | `null`; default `null`, no `scenarioVersion` bump). `fScenarioValidViewerMaxHeight(v)` (null/empty → `null`, `parseInt`, clamp **150–2000** (`VIEWER_MIN_H`–`VIEWER_MAX_H`), invalid → `null`) with a validate-time warning for non-empty invalid input. Captured via `fScenarioG("viewerMaxH")` on Save/Update; applied by `fScenarioApplyViewerMaxHeight(step)` in **both** `fScenarioApply` branches (menu-only + full) — sets `viewerMaxH`, `fResizeViewers()`, then syncs the control — and **in presentation too**. Present entry stashes the author's live `viewerMaxH` and Exit restores it (`fScenarioStashAuthorSettings`/`fScenarioRestoreAuthorSettings`), re-fitting the viewers.

### Ρυθμίσεις panel: 2D/3D detail toggles moved in

- **Moved into the gear panel** (`mulermoc-nom-48.html` + `jsme-nick-48.css` + `molview-48.js` + `teaching-48.js` + `scenario-48.js`): `Έγχρωμα Σύμβολα` (`#svgAtomColorCheck`) leaves the 2D bar and merges into the existing `Χρωματισμός ατόμων 2D` row (on/off checkbox + the atom/group radios); `Σύμβολα ατόμων` (`#atomSymbolsCheck`) leaves the 3D bar into a new `Σύμβολα ατόμων 3D` row. IDs are unchanged, so every ID-based handler, per-step `style2D.atomColors`/`view3D.atomSymbols` capture/apply, and `fScenarioSyncControlUi` are untouched (no schema change). New `fSyncAtomColorModeDisabled()` dims and `pointer-events:none`s the `Κατά άτομο / Κατά ομάδα` radios while `Έγχρωμα Σύμβολα` is off (reusing the existing `.disabledRadio` convention), synced on load, on toggle, and on per-step apply. `#viewerSettingsPanel.open` scrolls internally so the two extra rows never clip. The two bars keep their remaining controls (2D: mode radios + `Σύμβολα CHn`; 3D: `Υδρογόνα C-H` + style + `Περιστροφή`).

### Narrow-viewer fluid UI text (container query, `jsme-nick-48.css`)

- **Container query instead of a media query** (`jsme-nick-48.css`): the viewer column (`#viewerCol`, 290–620px; ~400px pinned) is decoupled from viewport width, so a viewport media query would never fire in the pinned case. `#viewerCol` becomes a query container (`container-type: inline-size; container-name: viewer`); its containing-block behaviour is unchanged (`.panelTitle` is nearer/positioned, so the settings panel's `top:100%` anchoring holds) and height containment is untouched (resize pipeline unaffected). The settings/control text now eases via `clamp(0.75rem, ~2.1–2.2cqi, <current>)` on `.settingLabel`, the panel/bars' `.radioCheckContainer`/`.checkBoxContainer`, `#dropLabel`/`.dropLi`, and `.viewerHeightVal` — at the 620px max the clamps land on the current sizes (wide layout unchanged), easing to a **0.75rem floor** as the column/pinned width shrinks. Scoped to `#viewerCol` (left/right menus and the scenario bar, which share these classes, are untouched); `.settingTitle` keeps its size for hierarchy. Browsers without container units ignore the declarations → base sizes (no breakage).

### Settings panel no longer clipped when the viewer column is short

- **Bug** (`jsme-nick-48.css`): `#viewerCol` had `overflow: hidden` solely to clip its children to the column's `border-radius: 5px`. The settings dropdown (`#viewerSettingsPanel`) is `position: absolute; top: 100%` inside `.panelTitle` (the column's first child), so it renders **below** the column's content box. With both viewers hidden (`fToggleViewer2D`/`fToggleViewer3D`) the column collapses to just the title bar and the clip cut the panel off.
- **Fix** (CSS only): `#viewerCol` `overflow: hidden` → `visible`, and the column's bottom rounding is enforced on the **last visible bar** instead of by clipping — `#controls3D` (always last when 3D is visible) and `#radio2DMode` when `#controls3D` is hidden (`#viewerCol:has(#controls3D.hide) #radio2DMode`), each with `border-bottom-{left,right}-radius: 4px` (= the column's `5px` radius minus its `1px` border). With no viewer visible the column's own rounded background/border renders the corners. The tooltips that were positioned to respect the old clip are unchanged (they were already placed inward).
- **Caveat**: in pinned mode `#mainAppContainer { overflow-x: auto }` computes `overflow-y: auto`, a second clip ancestor; the no-viewer **and** pinned combination can still clip/scroll there (a viewer-visible pinned panel fits the row and is unaffected). Unpinned is fully fixed.

### Fluid viewers — responsive foundation (`molview-48.js` + `jsme-nick-48.css`)

- **Fluid 2D**: revived `fResizeViewers` fits both JSME applets to the viewer column width via native `setSize` (re-depict; coordinates correct by construction — no zoom-factor machinery; upstream JSME sanctions resize/autoresize patterns), then `fReapplyZoomScale2D()` re-fits the depiction (`setSize` alone left a small stale molecule until any zoom press; also fixed the small methane on load) and rebuilds the Snap overlay + replays numbering. Highlights survive. Debounced `ResizeObserver` on `#viewerCol` (~150ms; width **and** height; replaces the retired window listener); one initial fit at `jsmeOnLoad`; constructor stays `590×240`; zoom (`molZoom2D`, stored per step) composes on top untouched. `#viewerCol` bounds: `max-width: 620px` (the old `width: 620px` was dead code under `flex-basis: 0`), `min-width: 290px`.
- **Container-derived heights**: `fViewerHeights2D3D()` (viewport minus page chrome and measured column chrome, visible viewers split equally, CSS-minimum floors 200/120, phone-landscape cap as ceiling, sibling-column dead-space top-up — never the viewers' own heights, avoiding circularity) replaces the width-ratio formulas; 3D asserts the same height on `Jmol.resizeApplet` and `#jmolAppletNomeclature_appletinfotablediv`; container divs never take explicit heights. Visibility is read off the actually-toggled units (the nested `#jsmeNomeclatureSVG` lives *inside* `#jsmeNomeclatureDIV`, invisible to a `viewerCol.children` loop — found via the debug line).
- **Diagnostics + robustness**: `window.MuLERmoCDebugResize` flag → one `[resize]` console line per run (helper values, fallback usage, applied sizes, visibility; window vars don't survive reload — set it, then trigger a resize); 3D resize re-sent once via the `jmol_isReady` handshake (the initial fit can land before the applet is live); 3D path guarded (`typeof Jmol` + try/catch).

### Misc UI polish (v48)

- **Narrate icon** (`js/mulermoc-nom-molview-48.js` + shared `js/ui-icons.js`): `#readNameBtn` now renders the `audioDescription` registry glyph (`svgAudioDesc`) instead of `svgPlay`.
- **Name-style toggles** (`css/jsme-nick-48.css` + `js/mulermoc-nom-teaching-48.js`): the box/cross/eye/narrate buttons shrink to 20px with a 2px border, and the box/cross toggles add/remove `.active` on click (dark-blue fill, very-light-gray border) so their state reads like the eye toggle.

---

## [v47] — 2026-10-16 (`index.html` → 47; v46 frozen, runnable at root)

New parallel file set `mulermoc-nom-47.html` + `js/*-47.js` + `css/*-47.css`, copied from v46 (`index.html` → `mulermoc-nom-47.html`; `*46*`/`*45*` runnable at root, untouched). All stepper work below is `*47*`-only.

### Main-chain stepper (FG-aware longest-chain pool, rank-parallel 2D+3D)

- Core (`core-47.js`): Rule A/B orientation extracted verbatim into `fOrientChainPath[/3D]` (shared with the pool builder); new `fTopFgAnchorSet` (top `gFunctionalGroupsOrder` FG's anchor carbons; halogen/hydrocarbon unranked, ether recorded without requirement) + `fRankChainPool` (FG-cover filter → max-length tier → legacy comparator, stable sort → per-entry orientation). Pools persisted as `mainChainPool[/3D]` (+3D owner key); Step 9 adopts the live walk index (fresh loads land on pool[0]; same-molecule rebuilds keep the stepped chain). All fallbacks seed single-entry pools; `terminalFgCarbons[/3D]` globalized.
- Step index stored in step JSON: additive top-level `chainIdx` (default 0, no version bump) — silent capture on Save/Update, validated on import (invalid → 0 with warning, clamped to the live pool at apply), re-asserted after the step load with naming/boxes winner-based and highlight replay on the stored chain; 3D follows via the shared index at parse time (no separate hook needed). Exit keeps the exit step's chain (no author-chain stash, same contract as `selectedMol`).
- Stepper UI (name-settings panel, `molview-47.js` + `jsme-nick-47.css`): `‹ n/N ›` group in one `#chainStepperBox` container div, interpolated into the panel template left of the narrate toggle with live counter/disabled states (truthful across naming rebuilds); renders only with 2+ chains (algorithmic mode, molecule loaded). Owner-styled caption label under the box. No reset button, no reason row (owner cut). Per step swaps the live chain globals, recomputes name/substituents, then refreshes only the selected component via the click sequence (`fClearHighlights` + rebuild + `fExplainNameComp`, no toggle, no narration); with nothing selected the counter alone updates. Validation bypassed while stepping; algorithmic mode only; walk index survives same-molecule rebuilds (mode switches, naming recomputes adopt the stepped chain — only fresh molecule loads reset to pool[0]); rank-parallel 3D only when the 3D pool is fresh (async parse), else 2D-only.
- Stepper UI layout per molecule case (name-settings panel, `molview-47.js` + `jsme-nick-47.css`): the panel is now a column of two spread rows (`#nameSettingsRowTop` + `#nameSettingsRowMain` with `.nsLeft`/`.nsRight` groups) — ether + stepper renders the stepper alone on top with radios left / buttons right below; stepper-only (non-ether) and radios-only (ether, no stepper) share one row left/right; neither keeps buttons right as in frozen versions. No empty half-rows; single-row cases emit no extra row. `fRenderChainStepper()` collapses the top row or the inline left group when the stepper hides. Stepper tooltips (`‹`/`›`) render above the row below (`z-index: 400`, same level as save/zoom/settings bubbles); disabled stepper buttons take    `pointer-events: none` (same convention as `readNameBtn:disabled`), so no tooltip shows on an inactive step.
- Numbering-bonds setting (viewer settings, `molview-47.js` + `teaching-47.js` + `mulermoc-nom-47.html` + `scenario-47.js`): new `Επισήμανση δεσμών κατά την αρίθμηση` checkbox (`#highlightNumberingBondsCheck`, default on) next to the atoms toggle — main-chain/acid-fragment numbering clicks highlight the C–C bonds only when enabled (atoms + numbers unaffected). Wired via `fShowNumberingBonds()` + opt-out `skipBonds` params on `fHighlightAtomChain[/3D]` (alkyl-rule callers keep bonds always on);    toggling with the chain component selected re-applies live (bond-atoms pattern). Stored per step as additive `styleHighlight.numberingBonds` (legacy → on, no version bump), with Present stash / Exit restore. Follow-up fix: the 2D main-chain path (`fHighLightMainChain`) painted atoms only, so 2D bonds never lit — it now also paints every bond with both ends in the resolved chain (any order, green `9`, 3D parity), under the same setting, so default-on truly highlights bonds in both viewers. Follow-up fix 2: 3D numbering bonds were grey (`[X909090]`, reading as dimmed/off next to green atoms) — now green (`[X79dc6d]`) like the atoms when checked; alkyl paths already overpainted green via `fColorFragmentBonds3D`, so their pixels are unchanged. Follow-up fix 3: atoms and bonds gate independently (previously bonds hid under the atoms `if`, so atoms-off killed bonds too) — `fHighLightMainChain[/Bonds]` split in 2D, `skipAtoms` 4th params on `fHighlightAtomChain[/3D]`; the 3D off-state paints explicit neutral grey (plain `none` inherits the atom color in Jmol, which had made unchecked bonds render green); one combined live re-apply covers both checkboxes.
- CSS color naming (behavior-identical, `*47*` stylesheets only): `--baseColor` → `--darkBlue`, `--guiColor` → `--vibrantGreen`, `--bgColor` → `--veryLightEarth`, `--lightGrayNick` → `--veryLightGray` (values unchanged; frozen `*42–46*` + archive keep the old names).

---

## [v46] — 2026-10-15 (`index.html` → 46; v45 frozen, runnable at root)

Earlier entries below were written against `*44*` paths; the same behaviors now ship in the `*45*` set (mechanical copy + the rename below). v45 is frozen at 65 keys with its pre-formate core; v46 is a mechanical `*45*` → `*46*` copy carrying the 4 molecules + formate fix below.

### MOL re-embed round: redrawn geometry + title-line fix (v46-only data)

- Owner redrew the 2D MOLs in ChemDraw (alignment + new geometry): all 12 new-molecule blocks (`diethyl_ether`, `isopropyl_methyl_ether`, `methyl_methanoate`, `isopropyl_ethanoate` × Condensed/Expanded/Skeletal) plus `dimethyl_2_3_butane` Condensed/Expanded re-embedded in `js/jsme-nick-nomeclature-moc2-data_46.js` (LF-normalized; `*45*` files and `data_45.js` untouched).
- Root-cause fix (2026-10-15): the first import had dropped the filename title line, shifting the V2000 counts line from index 3 → 2 — JSME parsed 0 atoms (empty viewer + `fCalcMainChain: cyclic molecule` console fallback). Titles restored; full 195-block audit passes (counts at index 3 everywhere). CORRECTION to the earlier "no SMILES title" note below: V2000's 3 header lines *include* the title — dropping it was a mistake, not a rule.
- Two redraws landed short on hydrogens and were fixed at source before import: `dimethyl_2_3_butane_2D_Expanded` (18→20 atoms, the two methine H's) and `isopropyl_methyl_ether_2D_Expanded` (14→15 atoms, the central CH hydrogen). Per-carbon H/valence gates pass (`[3,1,1,3,3,3]` and `[1,3,3,3]`).
- ChemDraw re-exports write CRLF; the embed normalizes to LF (asserted no-CR in `data_46.js`). Working-copy `.mol` files keep CRLF on disk; `* text=auto eol=lf` normalizes them on commit.
- Owner browser-verified: both esters load (`μεθανικός μεθυλεστέρας`, `αιθανικός ισοπροπυλεστέρας`), warning gone.

### Grey C–H bonds in expanded mode (v46-only viewer)

- New `fApplyCHBondColors2D()` (`js/mulermoc-nom-molview-46.js`, called from `fUpdateSVG()` after the atom-color pass): when `Έγχρωμα Σύμβολα` is on and `mode2D === "expanded"`, C–H bond lines take `atomColors2D.H` (`#909090`, same as the H labels). Fresh JSME SVG is black each rebuild so toggle-off needs no reset; green highlight backgrounds are separate attributes and win where applied. Condensed/skeletal untouched (no explicit H lines). Browser check pending.

### 3D default zoom 80 → 50 (`spt/init-3.spt`)

- Shared JSmol init script now opens at `zoom 50` (was 80). Applies to all versions loading 3D (owner change, committed with this batch).

### Icon consolidation into `js/ui-icons.js` (v46-only consumers)

- All 12 molview SVG consts (`settings/speaker/mute/stop/playSm/nameBox/…/eyeState`) moved to the shared registry, markup byte-identical; `molview-46.js` keeps guarded lexical aliases so every use site (`teaching-46`, `scenario-46` included) works unchanged. `playSm` naming avoids the existing 512-viewBox scenario `play` icon. `*42–45*` sets keep local copies (frozen).
- Save-image icon (`saveImage`, from `imgs/image-svgrepo-Industrial-Sharp.svg`, ids stripped) inlined for v46: both save buttons use registry-filled placeholders + a generic `[data-icon]` hydration; the `.svg` file stays on disk for the frozen pages.
- `zoomIn`/`zoomOut` (Industrial-Sharp) added to the registry for later use.

### 2D zoom controls (v46-only)

- New `molZoom2D` state (default 2.0, the long-standing load value) applied by `fLoadMol2D` on both JSME applets; `fZoom2D(dir)` steps ×1.25 clamped 0.5–6.0, then re-renders + replays numbering. −/+ buttons docked left of the 2D save button.
- Zoom resets to default on every molecule load (`fInitProps`); mode/chain switches keep it for comparison.
- Steps capture additive `style2D.zoom` (legacy → 2.0, no version bump): Save/Update carry it, apply re-asserts it after the step load, Present entry stashes / Exit restores the author's live zoom (same pattern as the eye/hidden stash).

### 3D zoom controls (v46-only, live-only)

- New `fZoom3D(dir)` sending owner-provided `zoomTo IN;` / `zoomTo OUT;` to JSmol (guarded); −/+ buttons in a `#view3DTools` cluster symmetric with 2D. No state, no capture: JSmol `load` resets framing per molecule, and per-step cameras remain moveto's job (capture/apply follow-up pending, out of scope here).

### Viewer tool-button merge (v46-only chrome)

- 2D zoom pair + save share one `#view2DTools` container and one `.viewerToolBtn` class (3D: `#view3DTools` + reclassed save); the hand-synced `right:36px` offset and duplicated CSS are gone, zoom buttons join the save-button tooltip clip-avoidance geometry. Pixel-identical layout.

### Per-molecule SMILES at boot (v46-only, storage-only)

- `fClassifyAllMolecules()` now also reads `getSmiles()` (with `smiles()` fallback) off the already-loaded condensed structure and stores it on `nameExamples[key].smiles` — no new loop, no extra `readMolFile`, no perf cost, miss → `null` (never a boot failure). No UI and no logging changes yet; reserved as a future canonical molecule id (research logging, menu search, mol-info display).

### Four new molecules (66th–69th: 2 ethers + 2 esters)

- New `nameExamples` keys `diethyl_ether` (`CH3CH2OCH2CH3`), `isopropyl_methyl_ether` (`CH3OCH(CH3)2`), `methyl_methanoate` (`HCOOCH3`), `isopropyl_ethanoate` (`CH3COOCH(CH3)2`) — all `mainChain_*`/`mainChain3D` empty → algorithmic chain, no `moveto` yet — in `js/jsme-nick-nomeclature-moc2-data_46.js` (65 → 69 keys).
- New 2D MOLs `<key>_2D_Condensed/_Expanded/_Skeletal` (exact `mols/new_molecules/` file bytes, v45 case; V2000 3-header rule, no SMILES title) + 4 `reg()` lines; 3D `mols/nomeclature-moc2/<key>_3D.sdf` (PubChem CIDs 3283/11721/7865/7915, inbox copies kept). Menu grouping automatic via engine.
- Headless-verified all 3 modes: `αιθοξυαιθάνιο` / `διαιθυλαιθέρας`, `2-μεθοξυπροπάνιο` / `μεθυλπροπυλαιθέρας`, `μεθανικός μεθυλεστέρας`, `αιθανικός προπυλεστέρας`; full 69×3 regression: 0 name changes among the 195 pre-existing combos. Browser name-box/highlight check pending.

### Formate-ester engine fix (v46 carries it; v45 core untouched)

- Bug: `methyl_methanoate` named `1-αλκοξυμεθάνάλη` — the formyl carbonyl C (explicit H in KingDraw MOLs is skipped in `atomValenceList`, so valence 3) was classified `aldehyde`, and the ester reclassification only consumed `ketone` O. Same latent issue in 3D (`fDetectMolType3D`).
- Fix (`js/mulermoc-nom-core-46.js`): new ether+aldehyde → ester pass in `fDetectMolType`/`fDetectMolType3D`, mirroring the HCOOH alcohol+aldehyde acid check — an aldehyde O whose C neighbors the ether O (`O=C(H)-O`) is by definition a formate ester. Now `μεθανικός μεθυλεστέρας`. No false positives possible (a free aldehyde C never bonds an ether O); real aldehydes (e.g. ethanal) verified unchanged.
- Known nit carried: `isopropyl_methyl_ether_2D_Expanded.mol` counts `17 14` vs PubChem 3D `15 14` (C4H10O = 15 atoms correct) — embedded as-is, 2D review pending.

### Iso-alkyl prefix upgrade (v46-only engine + COMMON labels)

- Bug: branched alkyl fragments were named by carbon count only — isopropyl rendered `προπυλ` (`αιθανικός προπυλεστέρας`, common `μεθυλπροπυλαιθέρας`).
- Fix (`js/mulermoc-nom-core-46.js`): new `isoAlkylNames` table + `fAlkylGroupName(len, attachC, kind)` shape check (attachment C with 2+ carbon neighbors → branched; straight output byte-identical), wired into all four alkyl slots — ether systematic prefix, ether common stems, ester alcohol part, hydrocarbon branch names. COMMON box labels (`js/mulermoc-nom-molview-46.js` `fGetEtherCommonParts`, which carries its own stem copy) routed through the same helper; `alkylBranchNouns` gains `ισοπροπυλο: "ισοπροπύλιο"`. Table extensible to iso-/sec-/tert-butyl (no molecules yet).
- Now `αιθανικός ισοπροπυλεστέρας`, common boxes `ισοπροπυλ + μεθυλ + αιθέρας` (existing alphabetical sort puts `ισοπροπυλ` first); systematic `2-μεθοξυπροπάνιο` and symmetric `διαιθυλαιθέρας` unchanged. Names-only change — 3D highlight sets untouched. Headless 69×3 gate: exactly 6 changed lines (2 isopropyl molecules × 3 modes), COMMON boxes verified for all 3 ethers, 3D classification snapshot identical. Browser name-box/highlight check pending.

### Common-ether euphony: connecting ο on consonant+consonant joints

- Bug: the fused common name concatenated alkyl stems raw — `αιθυλμεθυλαιθέρας`, `ισοπροπυλμεθυλαιθέρας` — while the systematic assembler (`_joinEuphony`) has always inserted connecting `ο` on C+C joints (e.g. `αιθαν+νιτρίλιο → αιθανονιτρίλιο`).
- Fix (`js/mulermoc-nom-core-46.js`): hoisted `_gkVowels`/`_isGkConsonant`/`_joinEuphony` to `fGuessName` top (same scope/values, pure move) and routed the asymmetric common fusion (`_pair + αιθέρας`) through it; the symmetric `δι-` path is vowel-led and provably unaffected. COMMON chips stay bare stems (morpheme boxes); only the fused "Κοινή ονομασία" string gains the vowel.
- Now `αιθυλομεθυλαιθέρας`, `ισοπροπυλομεθυλαιθέρας`; `διαιθυλαιθέρας` and every systematic name unchanged. Headless 69×3 gate: exactly 6 changed lines (2 asymmetric ethers × 3 modes, common slot only), COMMON boxes + 3D snapshot identical. Browser check pending.

### Ester highlight override: acid fragment for αιθ-/−αν− clicks (v46-only)

- Bug: on `αιθανικός ισοπροπυλεστέρας`, the `αιθ-` box highlighted the isopropyl group and `-αν-` lit every C–C single bond. Root causes: the main-chain scorer is length-primary, so the 3-C alcohol fragment beat the 2-C acid fragment (`terminalFgCarbons` only orients); and `fHighlightSingleBondsCC/3D` is molecule-wide by design. Older esters masked both (acid fragment happened to be longest / sole C–C bond).
- Fix (`js/mulermoc-nom-molview-46.js`, `mainChainAtomsList` untouched): new `fGetEsterAcidChain[3D]()` + `fIsSingleEster()` guard (sole-FG esters only). `αιθ-` click now reports acid length (`r1-c{acidLen}`), highlights + numbers the acid chain; `-αν-` lights only acid C–C singles via an optional atom-set filter on the existing highlight functions (default stays molecule-wide). Formyl esters correctly light zero C–C bonds.
- Headless-verified derivations (2D + 3D, all 3 modes × 3 esters); naming output byte-identical (core untouched). Browser click-through pending.

### New molecule: dimethyl_2_3_butane (65th, branched alkane)

- New `nameExamples` key `dimethyl_2_3_butane` (2,3-dimethylbutane, `CH3CH(CH3)CH(CH3)CH3`; `mainChain_*`/`mainChain3D` empty → algorithmic chain, no `moveto` yet) in `js/jsme-nick-nomeclature-moc2-data_45.js` (64 → 65 keys).
- New 2D MOLs `dimethyl_2_3_butane_2D_Condensed/_Expanded/_Skeletal` (exact `mols/new_molecules/` file bytes, filenames normalized to v45 case; no SMILES title line — V2000 demands exactly 3 header lines, SMILES later via JSME) + `reg()` line; 3D `mols/nomeclature-moc2/dimethyl_2_3_butane_3D.sdf` (PubChem CID 6589 copy, inbox original kept). Menu grouping automatic via engine.

### Branched-alkane naming: multiple identical substituents (v45-only engine fix)

- Bug: `dimethyl_2_3_butane` named `2-μεθυλοβουτάνιο` — `fGuessName()` (`js/mulermoc-nom-core-45.js`) took only `sideBranches[0]`, dropping the second methyl (highlighting already found both via the v39.1 union path). Single-branch molecules (e.g. `methyl_2_pentane`) were unaffected.
- Fix: group `fGetHydrocarbonSubstituentInfo()` branches by substituent name — comma-joined locants + `δι-/τρι-` count prefix (`nameMultiPrefix`), groups in Greek-alphabetical order (halogen-path convention), fed through the existing `comp0NumberList/TextList` fusion. Now `2,3-διμεθυλοβουτάνιο`; single-branch output byte-identical. Headless-verified (`dimethyl_2_3_butane`, `methyl_2_pentane`, `butane`, `pentane`, `propane`); browser name-box/highlight check pending.

### v45 file set + 2D naming rename (code-only, behavior-identical)

- New parallel file set `mulermoc-nom-45.html` + `js/*-45.js` + `css/*-45.css`, copied from v44 (`index.html` → v45; `*44*` runnable at root, `*42*`/`*43*`/archive untouched).
- Meaningful 2D representation names: MOL variables `<mol>_2D` → `<mol>_2D_Condensed`, `<mol>_2D_E` → `<mol>_2D_Expanded`, `<mol>_diagr2D` → `<mol>_2D_Skeletal`; `MOL2D` registry `{std, exp, diagr}` → `{condensed, expanded, skeletal}`; `nameExamples` fields `structure2D[_E|_D]` → `structure2D_[Condensed|Expanded|Skeletal]`, `mainChain[_E|_diagr]` → `mainChain_[Condensed|Expanded|Skeletal]`; `modeSuffix` values `""`/`"_E"`/`"_diagr2D"` → `"_2D_Condensed"`/`"_2D_Expanded"`/`"_2D_Skeletal"`; new `fMainChainKeySuffix()` helper for chain lookups (molview).
- Misspelled `mode2D` value `diagramatic` → `skeletal` (core/molview/teaching/scenario); `condensedZigZag` kept as-is. Legacy scenario files with `diagramatic` coerce on import (`fScenarioValidate`, warning + in-memory migration, same pattern as the `moveto` quarantine). No schema change (`scenarioVersion` stays 1).
- Static audit: braces balanced 44→45 on all five JS files; zero legacy identifiers outside the intentional coercion lines; two composite-key bugs (`"mainChain_Condensed" + suffix` double-prefix in `fHighLightMainChain`/`fUpdateChainModeButton`) caught and fixed in review. Known nit: scenario exports still stamp `"app": "mulermoc-nom-44"` (informational only — validation ignores it).

### Menu-only validation note silenced (boot/import)

- Valid menu-only steps no longer push the informational `"Step N: menu-only step (no molecule)."` warning, so the default S1 preload boots silently; the genuinely-broken case (no molecule *and* no subset → step skipped) still warns, and the save-time `"Saved menu-only step"` confirmation is unchanged. Owner-verified on reload.

### Shared tooltip skin + scenario-bar coverage + Greek tooltips

- One shared skin (single copy in `css/jsme-nick-45.css`): navy `baseColor` bubble (owner restyle), white `Roboto Condensed` `0.75rem` normal text; arrows follow the skin (eye/author-tab/pick arrows fixed to match). Geometry stays per family: button-panel bubbles above (panel `overflow:hidden` clips below-bubbles when the drawer is shut), save buttons left (`#viewerCol` clipping), `[2D]` left-aligned, edge buttons Save-left-aligned/Delete-right-aligned (panel-side clipping); `position: relative` anchors added (no visual change).
- Scenario buttons converted from native `title` to `data-tooltip`: title row, play bar, panel, step rows (Go=`Προεπισκόπηση`/Update/Duplicate/Up/Down/Delete), note toolbar, type badge, drag handle; `#scNew` unlock path restores (not strips) its hint. Inputs keep native `title` (`::after` cannot render on form controls).
- All tooltip/`aria-label` texts Greek (14 strings; molecule keys stay Latin identifiers; visible button labels out of scope). Owner hover checks pending.

### Default authoring preload (S1 + empty S2)

- Authoring boots with two cards: S1 preloaded from `scenarios/Αλκάνια-Αιθάνιο.scenario.json` (`MuLERMoCScenario.defaultScenarioUrl`, fetched + `fScenarioValidate`d, warnings toasted; the empty boot card is reused as S1 so ids stay stable) and S2 a fresh empty `untitled-scenario` (1 filled + 1 empty keeps `+ New` unlocked under `maxEmptyScenarios = 3`). S1 is the active card. `?scenario=` deep links skip the preload; `file://` fetch failure falls back silently to today's single empty card (Import remains the offline path); bare `?present=1` presents the preloaded S1, else keeps the "needs ?scenario=" toast. No schema change (`scenarioVersion` stays 1).

### Present control bars survive a no-viewer exit (stale `hide` class)

- Bug: exiting from a step with no 3D viewer, then Playing again, lost the `controls3D` bar even when the step's `3D ρυθμίσεις` checkbox was checked (same latent issue for `radio2DMode` after a no-2D exit). Cause: two hiding mechanisms — the viewer toggles / `fScenarioRestoreChrome` add the `hide` class (`display:none !important`) while `fScenarioChrome` (via `fScenarioHide`) cleared only inline `display`, so the stale class survived step entry and `!important` won.
- Fix (`js/mulermoc-nom-scenario-44.js`): new `fScenarioShowBar(id, show)` helper drives both inline display and the `hide` class; `fScenarioChrome` uses it for `radio2DMode` + `controls3D`, so a checked bar is always available in presentation. Authoring callers are all followed by `fScenarioRestoreChrome(viewers)`, which re-applies viewer-based hiding — author-toggled bars stay as left.

### Per-component name visibility (eye toggles)

- Master eye-edit switch in `#nameSettingsPanel` (`#nameStyleEyeToggle`, live-only `window.nameEyeEdit`, never stored; single `eye-state-button` icon + `.active` highlight): reveals a small eye button above each name component (`js/mulermoc-nom-molview-44.js`, `js/mulermoc-nom-teaching-44.js`, `css/jsme-nick-44.css`). Eye artwork from the Industrial-Sharp set (`imgs/eye-*.svg`, inlined as consts with `currentColor` fills; uniform `-9 -244 800 800` viewBox).
- Hidden boxes render a dash on a `lightBlue` fill (`.comp-hidden`), stay inert (no highlight/explanation; stored highlight replay skips them), and masking applies at box-construction time so every rebuild honors it.
- Narration follows visibility (`#readNameBtn`, `fSpeakNameWithPauses`); PNG export shows the dash boxes as displayed (DOM clone, no code change).
- Scenario steps store `styleName.hidden` (comp ids) + `show.nameEye` (per-step drawer checkbox `Ορατότητα συνθετικών`, default off, molecule steps only): checked steps keep live eye toggles in presentation (step data untouched); unchecked steps render dashes with no toggles. `Update` refreshes `hidden` from the live view and preserves `nameEye`; legacy files default to all-visible. Present entry stashes / Exit restores the author's live hidden set + edit mode.
- New-molecule reset: selecting a molecule clears the hidden set (all visible); scenario steps re-assert their stored set after the load. In presentation, per-box eyes follow the master switch while the naming settings gear is shown (master seeded from `show.nameEye` on step entry, so `Ορατότητα συνθετικών` sets the initial on/off and the switch toggles live); without the gear, eyes follow `show.nameEye` directly and the authoring master flag is ignored.
- Exit restores interactivity: `fScenarioApplyNamingChrome` actively clears a leaked `.locked` class + hidden explain line outside presentation (a locked present step no longer leaves boxes dead in authoring).
- Hiding the selected component clears its highlights + rule theory first (deselect mirror) and repaints the 2D SVG (`fUpdateSVG` — applet color reset alone left the stale green + numbering painted); hiding a non-selected box leaves the live selection untouched.
- Narration toggle carries `.active` when on (`#narrateAnalysisToggle`: render-time class in `fShowNameAnalysis`, click-time toggle, control-UI mirror — same convention as `#nameStyleEyeToggle`; styling owner-side).
- Zero visible components hides the explain line (restored on reveal; menu-only present steps keep their hint by design). The non-present chrome hook applies the same verdict so it can't resurrect a hidden line on authoring rebuilds.
- Eye tooltips paint above the naming panel (z-index over the panel buttons). Stacking constraint: nothing on `.compEye` may create a stacking context (no `z-index`, no `opacity`/`filter` — off-state dims via `color`), or tooltips sink behind the panel again.
- Layout contract: fixed-height eye slot above each box (never collapse it), `+`/space separators outside the wrap and bottom-aligned to the fixed-height box. Step drawers render the `Ταξινομήσεις Μένου` set (title + 3 checkboxes) on one nowrap line; `.compEye` buttons are flat white and borderless.
- Step heading number in its own span: `#pageTitle` renders `<span class="scStepNumberTitle">N.</span> Title` (DOM-built, no space inside the span; untitled steps and Exit restore the plain app title). Pill styling in `css/mulermoc-nom-scenario-44.css` (owner-side). NOTE 2026-10-11: the pill append is currently commented out (`fScenarioFillStepPanel`), so headings render title-only; span construction + pill CSS kept for an easy revert.
- Present typography pass: `#scStepText` as a centered card (justified) in `css/mulermoc-nom-scenario-44.css` (card max-width now 980px via `styleText.textWidthPx` default, was 600px); `.compEye` recolored to `lightBlue` (off-state `veryLightBlue`) in `css/jsme-nick-44.css`.
- First stored scenario (SUPERSEDED 2026-10-12, files removed): `scenarios/ethene.scenario.json` (5-step walkthrough; step 5 enables naming settings + interaction + visibility). NOTE: file title is ethene but all steps currently select ethane (content gap, see Known gaps in README). Second stored scenario: `scenarios/ethene-2.scenario.json` (6 steps, all condensed 2D, ethane throughout, ethane-first menu order on the menu steps). Both replaced by `scenarios/Αλκάνια-Αιθάνιο.scenario.json` (7 steps); this entry kept as history.
- Docs-only: future state-machine note (derived `fScenarioGetState()`, `quiz-author`/`quiz-present` reserved; no code change — see `docs/LAYERS-PLAN.md` §7, `docs/didactic-scenario-plan.md` §10).
- Step text toolbar (T1): per-step `B I sup sub`, clean; whole-text size via per-step `Size (px)` input `styleText.fontSizePx` (12–28, empty = 18px) and width via `Width (px)` input `styleText.textWidthPx` (320–1200, empty = 980px card default, was 600px) and 1↔2 column toggle `styleText.columns` (toolbar icon button before clean, default 1; `scCols2` class, `break-inside` lists, ≤700px collapse). Allowlist in `fScenarioRenderNote` extended (attributeless, escape-first unchanged; `<ul>`/`<ol>`/`<small>`/`<big>` still render legacy notes, toolbar no longer inserts them); unbalanced-tag hint. Duplicate step (F1): `⧉` deep-clones after with ` (αντίγραφο)` title suffix; renumber gap-free. No schema change (`scenarioVersion` stays 1).
- Scenario icon buttons: new shared `js/ui-icons.js` (`window.MuLERIcons`, version-independent for future quiz layers); 12 buttons icon-only (Save/add-task-list, Steps/list+count badge, Export/download-list, Play/screen, +New/library-new, Import/upload, Go/play, Update/reset, Duplicate/copy, Up/Down arrows, Delete/close-small) with `title`+`aria-label` kept; bar buttons icon+text. Icon refresh: revised columns1/columns2 geometry + formatClear icon on the toolbar clean button (text `✕` fallback kept). No schema change.
- Step drag reorder (authoring, desktop HTML5 DnD): dedicated `⠿` grip per `.srow` (span, keeps the step-action button index stable); row stays non-draggable otherwise so inputs keep working; drop reuses the splice + `fScenarioRenumber` path; scroll position restored and moved grip focused. Up/Down buttons remain the touch/keyboard fallback. No schema change.
- Drawer toggle: Steps button toggles (`fScenarioToggleDrawer`); clicking the button-bar gaps toggles too (action buttons keep their clicks: Add opens-only, Export/Play inert to the panel). Generic panel-background clicks still open-only.
- Add scrolls to the new step: after Save, the drawer scroller pins to the last `.srow` (rAF + 280ms delayed pass for the `.open` transition; scroll-only, no focus steal).
- Disabled button freeze (`css/mulermoc-nom-scenario-44.css`): all `button:disabled(+:hover)` keep base text (no white-on-hover); Steps/Play disabled stay dark `baseColor` with white text (shared appearance, no hover change); empty-panel Export disabled stays light (`bgColor`, dimmed). Fixes the disabled Play flashing `guiColor`/`bgColor` via `.scPresent.scIconBtn:hover`.
- Exit-viewer alignment: `fScenarioRestoreChrome(viewers)` + exit keeps the exit step's stored viewers (a no-3D exit returns to a no-3D authoring view); one-shot 3D reload (`MuLERMoCScenario.reload3DOnce`) after a no-3D exit zaps the applet — ordinary toggles stay refresh-only.
- Methane on startup (no-3D external-scenario bug patch): `jsmeOnLoad` (`js/mulermoc-nom-molview-44.js`) loads methane on page load again (direct `fSelectMol()`, menu marking best-effort). A cold boot with no molecule ever loaded left the JSmol applet without a valid viewport, so an external scenario with a 2D-only first step (`?scenario=…&present=1`) corrupted all later 3D; one visible startup load primes it. Landing page opens with methane selected.
- CSS dead-color cleanup (`css/jsme-nick-44.css`): removed unused `:root` vars (`cyanNick`, `cyanDarkNick`, `darkBlueNick`, `orangeNick`, `orange2Nick`, `darkGrayNick`, `test`, `highlightColor2`) + dead commented palette; `darkBlue` consolidated into `baseColor` (value-identical); dead `medBlue` ref removed. New `--bodyBg: #faf7f5` page background. Remaining palette: `lightGrayNick/lightBlue/veryLightBlue/darkEarth/lightEarth/baseColor/guiColor/bgColor/bodyBg` (all live).
- Merged scenario header: `#scenarioGlobalBar` retired — `+ New`/`Import` live left in the dark `#scenarioPlayBarTitle` row (title center, `✕` in-flow right; ids preserved so wiring + empty-cap sync untouched). All `#scenarioGlobalBar` CSS deleted; header buttons use the cream/base/earth button language.
- Hint + card transparency: `explainText` hint state (`nameAnalysisMode none`) `background-color:#fff → transparent` (`molview-44.js`); `#scStepText` cream → `#fff` on the warm page; `.compEye`/`.ruleTile` `#fff → transparent`; `#menuToggle` medBlue line deleted.
- Light-blue framing pass (owner styling, `css/jsme-nick-44.css` + `css/mulermoc-nom-scenario-44.css`): `.panelTitle`/scenario title/menu + viewer frames → `lightBlue`; selection hues swapped (row `.selectedLi` → dark `baseColor`, group `.crossMenuLi.selectedLi` → `lightBlue`); all tooltips (+ arrows) → `darkEarth`; settings dropdowns → `veryLightBlue` + bottom rounding; `#viewerCol` full 5px radius + `overflow: hidden` (watch gear/tooltip clipping at the column edge); `.menuLiCounter`/rule tiles follow `baseColor`. Known drift: `.scPresentGroup.open` still carries the old dark fill while its model (`.crossMenuLi.selectedLi`) went light — re-mirror or restyle in the UI pass.
- Title-button border contract (`view2DBtn`/`view3DBtn`/gear `.settingsBtn`): single 2px `veryLightBlue` rim (was 1px earth); active keeps the light rim on navy; `:focus-visible` white ring + offset (no more UA-outline doubling). `#scPickToggle` aligned to the same tokens (cream check, navy on-box, white focus, earth tooltip) but stays borderless — a chip border nested a second rectangle around the check box (fixed the same day).
- Exit settings-panel restore: `fScenarioRestoreChrome` id-list gains `viewerSettingsPanel` + `nameSettingsPanel` — the viewer gear dropdown previously stayed `display:none` after Exit (present hides it inline; static HTML never rebuilds it).
- Go/Jump pick alignment (authoring, `fScenarioGoAlignPick`): after a successful preview the live pick mirrors the step — subset-carrying steps (menu-only or molecule+menu) restore picks with pick mode on; menu-less molecule steps clear silently (bypasses the toggle's clear-toast). Go → tweak → Update round-trips now keep the menu (previously lost it: capture reads live picks). Present navigation (Prev/Next/Play/deep links) never touches picks. Unknown subset keys filtered with a toast.
- Row Go activates its card first (`fScenarioSetActive(scenId)`): Go previously applied the active card's step even from another card's row, while Update/Dupe/Up/Down/Delete all honor the row card.
- Go viewer-chrome alignment (authoring): `fScenarioGo` reuses `fScenarioRestoreChrome(step.show.viewers)` after apply — `fScenarioChrome` hides nothing while `!present`, so panes + `[2D][3D]` actives + control bars kept the live states (e.g. 3D up on a 2D-only step). Exit already had this; Go was missing it. Present path skips it (chrome owns that).

## [v44] — 2026-10-07 (index →44; v43 frozen at tag `v43`)

New parallel file set `mulermoc-nom-44.html` + `js/*-44.js` + `css/*-44.css`, copied from v43 (`index.html` → v44 since `905946e`; browser verification pending). All fixes below are `*44*`-only; `*43*` untouched.

### Engine (`js/mulermoc-nom-core-44.js`)
- N-table rewrite (2D `fDetectMolType` + 3D mirror): non-terminal N classified by bond-order counts instead of valence sum — tertiary amine R3N → amine (was: misclassified imine), R-NO2 → nitro incl. JSME charge-separated form (1 C-single + 1 O-single + 1 O-double; was: stale-group leak + crash); every branch sets taxonomy explicitly; terminal-N `default → amine` guard.
- Principal functional group by priority rank (`gFunctionalGroupsOrder`), not insertion order (stable sort; unranked buckets tie after ranked ones).
- `functionalGroupsOrder` no longer mutated per `fGuessName()` call (local `fgOrder` copy in multi-FG branch).
- Stored-chain override guarded (unknown molecule falls through to algorithmic chain instead of `TypeError`); aldehyde/ketone carbonyl index fixed (`[0]`, parity with 3D).
- Halogen prefixes generalized to N types (explicit Greek-alphabetical order; old reverse-iterate + 2-type patch dropped — 1/2-type output byte-identical, 3+ types no longer drop a halogen); polyfunctional `di-/tri-` accumulated per group (single-group output unchanged).
- Defensive suffix fallback (`hydrocarbon`) for buckets without a naming entry; cyclic C-skeleton early-out (console warning + deterministic fallback, 2D + 3D).

### Viewer (`js/mulermoc-nom-molview-44.js`)
- Numbering: `fShowNumber` off-by-one (`>=`), diagrammatic no-match `continue` (no stale coords), `fShowNumbering3D` no longer mutates global `mainChainAtoms3D` (local copy + optional chain param on `fShowNumber3D`).
- `fUpdateSVG` null guards (empty SVG / logo); `carbonHydrogens.fill(0)`; `JmolSelection` join contract normalized; `fClassifyAllMolecules` snapshots/restores core globals in `finally`.

### Deferred to a later phase (Greek-convention decision)
- Ketone/alcohol/nitro locant suppression thresholds (`butan-2-one` without `2-` etc.) kept as-is — Greek convention differs from English; revisit separately.

## [Unreleased] (v43 working copy — splits committed vs uncommitted 2026-10-06)

### Committed (hashes in git log)
- S1–S4 JSmol scenario repair (`js/mulermoc-nom-scenario-43.js`, `js/mulermoc-nom-molview-43.js`, `mulermoc-nom-43.html`): `scriptWait("show moveto")`-only capture (poisoned `getPropertyAsString` branch deleted), strict numeric `moveto` grammar with import-time quarantine (`moveto: null` + warning), per-step token gating the camera (+400ms) and the name-box click (on `fFetchAndParse3D` completion via `fScenarioOn3DParsed`, 2s fallback), `jmol_isReady` handshake (`window.JSmolReadyFlag`) for `?scenario&present` deep links, `" compSecondSub*"` mode-key normalization; `zap` guard fixed (`!show3D`); Exit restores full chrome (menu `menu-open` + both viewers) via a transient clone so stored `show.*` survives for Export. Closes `didactic-scenario-plan.md` §8 `moveto`-timing question.
- Fixed duplicated `mulermoc-nom-43.html` document (stray `>` + full second `<head><body>` copy, commit `49aead3`): single `pageContainer`, single JSmol applet init, single `</html>` — duplicate IDs had desynced viewer capture/apply/toggles (`2D-only → 2D+3D` saved as 3D-only).
- Vision twofold+1 with LEARN-first layers (LEARN → EXPLORE-lite → PRACTICE → PLAY); embedded static in Drupal; research-primary logging. See `README.md` and new `docs/LAYERS-PLAN.md` (contracts, exercise types v1, event schema v1, timeline, P1–P6 ownership).
- Scenario exit now restores full chrome (menu `menu-open` + both viewers + all bars) in `js/mulermoc-nom-scenario-43.js`.
- LEARN v1.1: stored `scenarios/` library plan + two-level EPAL/Lyceum `note` convention (`docs/didactic-scenario-plan.md` §9).
- EN upgrade recorded as conditional Phase 5 (`docs/LAYERS-PLAN.md` §8); `lang` reserved in schema/events, not implemented.

### Working copy (uncommitted batches — verify with `git status` before release)
- Deduped stylesheets (paste-accident copies, render-identical): `css/jsme-nick-43.css` 3845 → 1922 lines (exact 2× copy) and `css/mulermoc-nom-scenario-43.css` 3226 → 810 lines (`[X][Y][X][Y]` quadruplication; kept the X superset copy so no rule lost — verified zero non-blank lines dropped, braces balanced, LF no-BOM preserved).
- Presentation CSS hook: new `#pageContainer.presenting` class (flipped by `fScenarioSyncPresentClass()` on every step apply + Exit + failed-start rollback, so it self-heals across navigation and survives menu/name rebuilds); first override is a taller present-mode `.menuListContainer` (`max-height: 350px` vs the 150px author default) in `css/mulermoc-nom-scenario-43.css` — the pattern for future present-only styling without JS churn.
- Empty-scenario cap: `MuLERMoCScenario.maxEmptyScenarios = 3` (adjustable) — `scNew` locks with a toast while the cap is reached, and a panel's Delete locks when it is the last remaining card and empty (one empty card is always kept); synced in `fScenarioRenderOne()` so every mutation path stays consistent, imports always land untouched (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`).
- Per-step menu grouping (Ταξινομήσεις Μένου): new additive `menuGroups` step field (`molecules` default/flat fallback, `chemclass`, ` series`; no version bump) with 3 drawer checkboxes per menu-step row (pure molecule steps show none); presentation renders the picked subset flat, single-grouped (collapsible scenario-owned headers, carbon-count sorted, local numbering), or — when 2+ checked — with a present grouping switcher (default view = molecules when checked); free-browse rows keep working in all   views (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`, `docs/didactic-scenario-plan.md` §2). Classified present groups start shut (headers mirror `.crossMenuLi`, open header + body take its `--baseColor` selected chrome/border); the group holding the selected molecule renders open. Headers run a main-app-identical accordion (open shuts the rest, explicit slideUp/slideDown, selection preserved); the grouping switcher lays its radios in one column.
- Removed PubChem/molInfo placeholders (not in this phase): `molInfoBtn`/`molInfoPanel` dead code (`fToggleMolInfo`, `svgInfo`, panel/button builders) from `js/mulermoc-nom-molview-43.js`, molInfo CSS from `css/jsme-nick-43.css`, `molInfoPanelSlot` host + `externalLinks`/`show.infoHost` from `js/mulermoc-nom-scenario-43.js` (capture/defaults stripped; legacy files load with them silently ignored, `scenarioVersion` stays 1); deleted `docs/PUBCHEM_HYBRID_PLAN.md`; docs updated (`README.md`, `docs/LAYERS-PLAN.md`, `docs/didactic-scenario-plan.md` §1/§2/§5/§6/§7/§8/§9). v42 copies frozen untouched.
- Menu-only naming hint follows the lock: hidden only when `Name interact` is off; when interaction is on it shows on step entry and reappears after free-browse selection via new `fScenarioOnPresentBrowse()` (flat-menu click hook; `fExplainNameComp` only sets HTML, never display, so the step-apply hide persisted) (`js/mulermoc-nom-scenario-43.js`, `js/mulermoc-nom-teaching-43.js`, `docs/didactic-scenario-plan.md` §2).
- Naming-controls steps open without a flash: `fScenarioApply` forces `nameSettingsFlag = false` before `fSelectMol()` when `show.nameSettings !== true` in presentation, so the rebuilt `#nameSettingsPanel` renders closed on first paint instead of a visible open→close fade; `fScenarioChrome` remains the authority afterwards (`js/mulermoc-nom-scenario-43.js`).
- Naming chrome re-asserted after rebuilds: new `fScenarioApplyNamingChrome()` (extracted from `fScenarioChrome`, same logic, display-only) re-hides the naming gear/panel + voice buttons whenever `fShowNameAnalysis()` recreates them without the presentation hides — free-browse row clicks (via `fScenarioOnPresentBrowse()`, now step-kind-agnostic) and 2D/chain/ether control switches (guarded tail hook in `fShowNameAnalysis()`); fixes the gear reappearing on menu-type steps with `Name controls` unchecked (`js/mulermoc-nom-scenario-43.js`, `js/mulermoc-nom-molview-43.js`).
- Per-step Update button: each drawer step row gains `Update` (after `Go`) — `Go` previews the step, the author tweaks the live view, `Update` rewrites the stored view snapshot via new `fScenarioUpdateStep()` (reuses `fScenarioCapture()` guards/derivation; preserves step `title`/`note` + 4 chrome checkboxes `show.controls/nameSettings/nameClick`; refreshes molecule, 2D/3D modes + styles, naming selection/toggle/chrome visuals, `selectedRule`, highlight/audio settings, `moveto` camera, `menuSubset`/`show.menu`/`show.viewers`; toasts kind/subset changes; no schema bump, `scenarioVersion` stays 1) (`js/mulermoc-nom-scenario-43.js`, `docs/didactic-scenario-plan.md` §3).
- Empty scenario panels gate Steps/Export/Play: `fScenarioRenderOne()` sets `disabled` on `.scList`/`.scExport`/`.scPresent` at 0 steps (cleared on first save); Save step + Delete stay live; gated buttons render at 0.7 opacity with `not-allowed` cursor and no hover response (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`). Empty panels also never drop the drawer: `fScenarioOpenDrawer()` returns early at 0 steps (accordion still collapses the other cards; the clicked card activates but shows nothing until its first save).

- New steps default their title to the live Greek IUPAC name (`currentMolName` via `fScenarioG`, used only when the loaded molecule matches the capture; key fallback for adopted picks, `"menu"` for menu-only; imports unchanged) (`js/mulermoc-nom-scenario-43.js`).
- Step notes support a safe formatting subset: `<b>`, `<sup>`, `<sub>` (attributeless; everything else stays escaped, so no injection surface) in `#scStepText` + play-bar note via new `fScenarioRenderNote()`; authors type tags in the plain drawer textarea (placeholder hints it); tag-free notes render byte-identically, no schema change (`js/mulermoc-nom-scenario-43.js`, `docs/didactic-scenario-plan.md` §2).
- Multi-scenario authoring: `#scenarioAuthorBar` is now a global shell (`Σενάρια Παρουσίασης` title + `+ New` / `Import`, Import adds a panel) owning `#scenarioPanels`; each `.scenarioPanel[data-scenario-id]` has its own button panel (Save/Steps/Export/Play, no Import) + in-flow `.scenarioDrawer` (down/up via `.open`, no fixed positioning); explicit active card drives Save/pick/Present, per-card Export (v1 schema unchanged), delete + title rename, legacy singletons mirror the active card (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`).
- Step drawers drop down/up inside their own scenario panel (in-flow `.scenarioDrawer` via `.open`: `max-height` + fade, no fixed positioning; `fScenarioPositionDrawer()` retired to a no-op); accordion — opening one scenario's Steps closes the others; drawer follows the card via `fScenarioOpenDrawer()` (panel-background click or Save opens it, Steps on the open card shuts everything); panels never shrink (`flex: 0 0 auto`) so the `#scenarioPanels` list scrolls under the 85vh bar cap; single column enforced (`nowrap` + `stretch`) (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`).
- Step rows: type-only badge (`molecule`/`menu` driven by `show.menu`, molecule key + subset size in the tooltip, menu tint via `.is-menu`, housed in `.scStepNumberWrap` under the step number); scenario headers lead with a positional counter pill (`S1`, `S2`, … — index-based, gap-free across add/delete; internal ids untouched); empty scenarios (0 steps) flag `.is-empty` on the card, count pills, and Steps button; step title input gains `scStepTitle` class + persistent `Τίτλος βήματος` label above it; Steps header prefixed with the live scenario name; `Text` checkbox removed — heading + text show automatically iff the step carries title or note (legacy `show.text` ignored, self-healing); 3D custom-view badge + per-step re-capture button removed while JSmol `moveto` is broken (`view3D.moveto` schema/capture/validation kept, UI returns with the fix) (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`).
- Authoring handle docked to the bar: `#scenarioAuthorTab` is the bar's first child (`width:40px; left:-40px; top:0`), bar closes fully off-screen (`translateX(100%)`, shadow off) with only the handle visible; authoring-off defers drawer/pick teardown past the slide (`skipDrawers`) so the toggle frame carries only the bar animation; open: still under investigation (Play close glides, tab-toggle close snaps — console-triplet diagnostics pending, WAAPI fallback queued) (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`).
- Page `h1` top margin removed to tighten the title + step-text stack (`css/jsme-nick-43.css`).
- Obvious bar close: ✕ button in the scenario title bar (`#scCloseBar`), handle keeps its ✎ icon (highlighted via `.active` while open), ESC closes the bar when not typing or presenting (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`).
- Presentation keyboard controls: `←`/`→` walk steps (clamped at the ends, no wrap; `preventDefault` vs page scroll), `ESC` exits via the extracted `fScenarioExitPresent()` (shared with the Exit button); all keys ignore modifiers and typing focus; Prev/Next/Exit buttons carry key-hint tooltips (`js/mulermoc-nom-scenario-43.js`, `docs/didactic-scenario-plan.md` §4).
- Authoring mode behind a `Σενάρια` handle: the author bar, panels, and Pick checkbox stay hidden until the vertical tab (docked top-left of the bar, icon + tooltip) enables authoring; the bar slides as one rigid unit and presentation hides the whole unit via bar-level `.is-hidden` (all class-based, `prefers-reduced-motion` respected; classes are the sole visibility authority — no inline `display`); scratch (picks, steps) survives toggling. Author panel restyled (light 540px panel with title header, per-scenario cards with `Play ▶`, matching drawers, step-number badges, lightBlue drawer checkboxes, `border-box` throughout, row separators from step 2 on) (`js/mulermoc-nom-scenario-43.js`, `js/mulermoc-nom-teaching-43.js`, `css/mulermoc-nom-scenario-43.css`, `docs/didactic-scenario-plan.md` §3).
- Presentation applies the stored control selections to the bars: new `fScenarioSyncControlUi()` mirrors restored globals onto the 2D mode radios, atom-color checkbox + atom/group radios, 3D checkboxes, and style dropdown (all previously kept the author's live states); menu-only steps assign display prefs without loading so visible bars match and carry into flat-menu browsing. Storage was already complete — no schema change (`js/mulermoc-nom-scenario-43.js`).
- Presentation always starts from the applied step 1: `Present`, `Go`/Prev/Next, and hash jumps honor `fScenarioApply`'s result (toast + abort instead of a half-applied stale view). Step rows show a type badge (`molecule`/`menu`) and menu-only saves get their own toast, so an accidental molecule-less step 1 is visible at a glance (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`).
- Step drawer gains per-step chrome checkboxes (all default unchecked): `2D controls` / `3D controls` (write `show.controls`, disabled unless that step's viewer is visible) and `Name controls` (`show.nameSettings`: gear + panel + voice buttons) / `Name interact` (new `show.nameClick`: unchecked locks name-box mouse clicks via a `locked` class while the stored highlight + explanation still replay; explain line hides only when locked with no stored highlight; absent in legacy files = unlocked, no version bump) (`js/mulermoc-nom-scenario-43.js`, `css/mulermoc-nom-scenario-43.css`, `docs/didactic-scenario-plan.md` §2).
- Menu-only scenario steps: a picked set of 2+ with no molecule selected now saves (`selectedMol: null`, title `"menu"`); presentation deselects first (`fDeselectMol`, so no previous molecule lingers) and shows the flat pick menu; validation accepts them iff the subset is non-empty. Pick↔selection coupling in authoring: selecting a row in pick mode also picks it; unpicking the selected molecule (row or group box) deselects it via `fDeselectMol` (`js/mulermoc-nom-scenario-43.js`, `js/mulermoc-nom-teaching-43.js`, `docs/didactic-scenario-plan.md` §2).
- Per-step menu subsets for scenarios: authors tick molecules / whole tri-state groups via a Pick toggle in the menu title (live pick, per-step copy on Save; no Menu checkbox — menu derived: 2+ picks show it, single pick collapses to the step molecule with an "adopted" toast when nothing is selected, selection wins over a stray pick); presentation renders a simple flat menu per step (local 1..N numbering, no headers/switcher/checkboxes, rows browsable; unknown molecules dropped and step molecule auto-included with warnings, legacy files migrate on import with stored `show.menu` ignored, no version bump); Exit rebuilds the pristine author menu (`js/mulermoc-nom-scenario-43.js`, `js/mulermoc-nom-teaching-43.js`, `css/mulermoc-nom-scenario-43.css`, `docs/didactic-scenario-plan.md` §2/§4/§9).
- Χημικές Τάξεις menu groups now list molecules in ascending carbon order like the other classifications (`fSortPropsByCarbonCount` extended from series-only; rule mode keeps its pedagogical order) (`js/mulermoc-nom-teaching-43.js`).
- Ether/ester alkyl highlights follow the alkyl rule (CnH2n+1: all C + connected H + C–C/C–H bonds, green, both viewers): explicit 3D bond coloring via new `fColorFragmentBonds3D` (+ `fGetEtherGroupFragment3D` for C–O–C) and `includeH` on `fHighlightAtomChain`; IUPAC alkoxy prefix highlights the full chain in 3D (was: attachment C only); `-ιο`/`αιθέρας` highlights bare C–O–C (no H); 2D expanded mode included, condensed/skeletal auto-no-op (`js/mulermoc-nom-molview-43.js`).
- Scenario Exit force-restores all control bars (`#radio2DMode`, `#controls3D`, save buttons, viewers, menu): new `fScenarioRestoreChrome()` clears both inline `display` and the `!important` `hide` class left by viewer toggles, and re-activates the 2D/3D buttons so the next snapshot captures them truthfully (`js/mulermoc-nom-scenario-43.js`).
- Bond-component clicks (αν/εν/ιν) highlight bonds only by default; new `Επισήμανση ατόμων δεσμών` settings checkbox (`#bondAtomsCheck`, default off) opts endpoint C atoms back in, with live re-apply (`js/mulermoc-nom-molview-43.js`, `js/mulermoc-nom-teaching-43.js`, `mulermoc-nom-43.html`).
- Snapshots capture all applied settings: new additive `styleHighlight` group (`bondAtoms`, `numberingAtoms`; defaults for legacy files, no version bump); step apply also re-syncs the `Έγχρωμα Σύμβολα` checkbox and atom/group radios from `style2D` (render already followed the flag); Present stashes the author's live checkbox states and Exit restores them (`js/mulermoc-nom-scenario-43.js`, `docs/didactic-scenario-plan.md` §2).
- Scenario steps gain heading + text: per-step `title` replaces the page `#pageTitle` in presentation (restored on exit) and `note` renders as an educational paragraph in `#scStepText` below it (safe subset `<b>`/`<sup>`/`<sub>`; heading + text show automatically iff title/note present, legacy `show.text` ignored; drawer textarea, no visibility checkbox; `noteFormat` reserved). `#menuCol` hidden wholesale in presentation so content centers.

---

## [v43] — 2026-10-02

**Didactic scenarios scaffold — last suffixed copy**

- New parallel file set `mulermoc-nom-43.html` + `js/*-43.js` + `css/jsme-nick-43.css`, copied from v42 (path renames + `state-43.js`/`scenario-43.js` includes + `JSmolReadyFlag` handshake + `bondAtoms` UI). Tag-time `core-43` differed from `core-42` only by `let`-scoping hygiene plus `esterInfo`/`alkylSubstituentNames` declarations (no logic change); `molview/teaching/data/css-43` diverged further in the working copy (see [Unreleased]). Chemistry parity at tag: `43-no-params == 42`.
- New additive module `js/mulermoc-nom-scenario-43.js` (off by default): snapshot capture (molecule, 2D/3D modes, chain/naming modes, styles, audio flag, 3D `moveto` via `show moveto`), `scenarioVersion: 1` validation with legacy/future policy, apply through the standard `fSelectMol` + name-box click path, per-step `show.*` chrome matrix, memory + JSON file export/import (decision A), `?scenario=…&present=1` + `#step=N` playback URLs. See `docs/didactic-scenario-plan.md`.
- Museum moved to `archive/` (non-runnable reference); runnable history via tags `v41`/`v42`. v43 is the last suffixed copy; v44 introduces the canonical un-suffixed set.
- Repositories split: `organic-nomenclature-2` frozen serving v42 (`index.html` → `mulermoc-nom-42.html`); `organic-nomenclature-3` (this repo) serves v43 (`index.html` → `mulermoc-nom-43.html`). All new work happens here.

---

## [v42] — 2026-10-01

**v42 baseline: ester 3D + template literals + r4 row (scaffold from v41)**

- Scaffold v42 file set from v41 (`mulermoc-nom-42.html` + `js/*-42.js`); `index.html` redirected to v42 at the time.
- Ester noun click now highlights fragment bonds in 3D (ester-only).
- Convert HTML/SVG builders to template literals (v41-parity verified).
- Wire r4-alkoxycarbonyl row via `r4KeyForFG` ester mapping.
- Docs: v41 CHANGELOG entry + README baseline (esters, viewer/menu updates).

---

## [v41] — 2026-09-30

**Esters: naming + first molecules — plus viewer and menu improvements**

- Added the first two ester molecules, `ethanoic_methyl_ester` (CH3COOCH3) and `propanoic_methyl_ester` (CH3CH2COOCH3), with condensed, expanded (`_2D_E`) and skeletal (`_diagr2D`) representations plus 3D SDFs. They run in algorithmic main-chain mode; stored `mainChain`/`moveto` data remains optional.
- Ester detection in 2D and 3D: an ether oxygen adjacent to a carbonyl carbon (ketone oxygen) is reclassified as one ester group (`functionalGroupObj.ester = [ketoneO, etherO]`), replacing the buggy v40 2D-only path; full 3D mirror added.
- Two-fragment ester analysis: `fCalcMainChain[3D]` computes `esterInfo` (`oDouble, oSingle, carbonylC, alcoholAttachC, acidFrag, alcoholFrag`) via BFS on the carbon-only graph; the carbonyl carbon anchors and outranks acid (`terminal = 4`).
- Ester naming: two-word Greek IUPAC assembly, e.g. `προπανοϊκός μεθυλεστέρας` (acid stem from `acidLen` + `οϊκός`, fused tail `μεθυλ + εστέρας`), with ester-aware euphony (no connector across the acid|alcohol word boundary, blank space instead of `+`, no trailing `+` after the last box).
- Ester highlight/numbering: alcohol-chain click (`esterAlkyl`, comp10) highlights and numbers only the alcohol fragment; ester-word click (`esterEster`, comp11) highlights the `O-C(=O)-O` triad via `fGetEsterAlcoholChain/Triad/GroupFragment[3D]`; chain-only 3D halos via `skipH`.
- Teaching layer: new `Εστέρες (R-COO-R')` row in the rule-3 table, `Εστερομάδα` nouns, `r3` table rewritten around the chemical-class taxonomy (drops hydroxy/amino-acid rows); all rule tables carry `data-row` keys and numeric highlights map to keys (`r1-cN`, `r2-single|double|…`, `r3-esters`, …).
- Chemical-class taxonomy: `ester → esters`, `aldehyde|ketone → carbonylCompounds`, `hydroxyAcids + aminoAcids → carboxylicAcids`; menu labels updated (`Χημικές Τάξεις`, `Αιθέρες`, `Εστέρες`).
- Molecule menu: new flat `Όλα τα μόρια` grouping mode (all molecules sorted by carbon count via `fSortPropsByCarbonCount`); `crossMenuLi` items toggle shut and clear `selectedRule`/speech/`#ruleTheory` in rule mode.
- Viewer title bar: new `[2D][3D]` visibility toggle buttons (`#viewerVisBtns`, `fInitViewerSettingsBtn`, `fToggleViewer2D|3D`); legacy `viewFinalJSME`/`viewJSmol` settings commented out.
- Viewer settings: new `Επισήμανση ατόμων κατά την αρίθμηση` toggle (`#highlightNumberingCheck`, on by default) — main-chain atoms highlight while numbering runs; 2D atom colors on by default (`svgAtomColors2DFlag = true`, `#svgAtomColorCheck` selected).
- Molecule info button + panel (`molInfoBtn`/`molInfoPanel`, chemical class + series) added but disabled by default (`molInfoEnabled = false`).
- Note: the symmetric ether example `dimethylether` (CH3OCH3) was added to the v40 data set after the v40 entry below was written; v41 carries both ethers unchanged.
- Fix: ester name boxes no longer render a trailing `+`/space after the last component.

---

## [v40] — 2026-09-29

**Ethers: first molecule + systematic and common naming**

- Added the first ether molecule, `ethyl_methyl_ether` (CH3OCH2CH3), with condensed 2D data and 3D SDF. Missing expanded/skeletal representations no longer crash the viewer (see tolerant loading below).
- Tolerant 2D loading: `fInitData` accepts molecules with only a subset of representations; the mode radios for missing representations are disabled and the viewer falls back to the first available one (condensed > expanded > skeletal). `fLoadMol2D` never calls `readMolFile(null)`.
- Two-chain ether detection: `fCalcMainChain` splits R-O-R' into parent + alkoxy fragments via BFS on the carbon-only graph (`etherInfo`); both O-bonded carbons anchor and orient the parent chain.
- Systematic (IUPAC) naming: alkoxy prefix (`μεθοξυ-`, `αιθοξυ-`, …) + parent alkane (`-άνιο`), with locant omitted for parent chains under 3 carbons. Common name also generated (`αιθυλμεθυλαιθέρας`, symmetric `διαιθυλαιθέρας`).
- IUPAC/COMMON toggle in the name-explanation panel (ethers only). COMMON name renders as clickable boxes: each alkyl highlights and numbers only its own chain (chain-only, no bridging O); `αιθέρας` highlights C-O-C with no numbering. Alkyl explanations state Greek alphabetical order («πρώτο/δεύτερο αλφαβητικά αλκύλιο»).
- IUPAC prefix click (`μεθοξυ`) highlights O + alkoxy fragment (C-O) and numbers the alkoxy chain; suffix click highlights the whole C-O-C group. Switching IUPAC/COMMON clears all highlights.
- Teaching layer: new `Αιθέρες (R-O-R') → -ιο` row in the rule-3 table, `Αλκοξυομάδα → -O-` row in the rule-4 table, suffix highlight index 11, `Αλκοξυομάδα` nouns for explanations.
- Scope: saturated acyclic mono-ethers. Still open: expanded/skeletal MOLs + stored `mainChain` data for the ether, a symmetric ether example, unsaturated ether chains.

---

## [v39.1] — 2026-09-23

**Branch highlighting and expanded-hydrogen selection**

- Fixed the hydrocarbon branch highlight path so a selected alkyl side chain is highlighted correctly in both 2D and 3D views.
- Generalized the side-branch detection so it still works when the same molecule also contains other functional groups.
- Corrected the branch fallback so a carbon branch is treated as a valid highlight target even when no explicit FG entry matches the selected name component.
- In expanded 2D mode, the parent carbon and its attached hydrogen label nodes are now highlighted together, preserving the expected visual selection behavior for methyl and other alkyl branches.

---

## [v39] — 2026-09-23

**Molecule grouping and navigation**

- Homologous series are now the default molecule-menu grouping.
- Rule-based grouping remains available as an alternate menu mode.
- Molecules are classified through the existing structure-analysis pipeline,
  without requiring new metadata in the data file.
- Added special series classification for amino acids, hydroxy acids, keto
  acids, hydroxy nitriles, and oxo carboxylic acids.
- Homologous-series groups follow the declared `homologousSeriesLabels` order.
- Molecules within each homologous-series group are ordered by increasing total
  carbon count, with stable ordering for equal counts.
- Switching grouping modes preserves the selected molecule and opens its new
  group. With no selected molecule, all groups remain closed and no molecule is
  selected.
- Rule theory is hidden in homologous-series mode and shown in rule mode.
- Methane is selected and its group opened on initial page load.

## [v37] — 2026-04-16

**Major refactor:Algorithmic main chain (+ UI improvements)**

### Core logic
- **Tier 2b tie-breaker**: double bonds beat triple bonds in `fCalcMainChain` and `fCalcMainChain3D` (IUPAC rule 2b compliance)
- **Algorithmic main chain mode** (`mainChainMode = 'algorithmic'`): main chain now computed entirely by the algorithm by default; user can switch to `'data'` mode via the settings panel

### UI — settings panel
- Gear button (`#viewerSettingsBtn`) added to middle column `.panelTitle`; toggles animated dropdown (`#viewerSettingsPanel`) via `fToggleViewerSettings()`
- Outside-click listener closes the panel automatically
- Chain mode radio (Από δεδομένα / Αλγοριθμικά) moved inside settings panel, wrapped in `.radioGroupContainer` for correct deselection logic
- Tooltip on gear button: left-pointing (avoids clipping by right column), `z-index: 400`

### UI — teaching layer
- Mode-switch (2D ↔ chain view) now calls `fShowNameAnalysis()` — name component boxes refresh on every mode change
- `.selected` name component box preserved across rebuilds via `_modeToCompId` reverse lookup in `fShowNameAnalysis`

### UI — CSS (`jsme-nick-37.css`)
- Tap-target sizing: `.settingsBtn` padding `6px 8px`, `.settingRow` min-height `36px`, `.dropLi` min-height `36px` with flex align-center
- Unified UI text size: `.radioCheckContainer`, `.checkBoxContainer`, `#dropLabel`, `.dropLi` all set to `0.85rem`
- `#viewerCol` changed from `overflow: hidden` → `overflow: visible` — fixes dropdown and tooltip clipping

---

## [v36] — 2026-04-16

- Responsive viewer resizing: `fResizeViewers()` in `mulermoc-nom-molview-36.js`
  - Listens to `window resize` (debounced 150ms)
  - On small landscape screens (viewport height < 430px): caps each viewer at 30% of viewport height
  - Resizes JSmol applet and JSME SVG div together to keep aspect ratios
  - Triggers once on JSmol ready (`jmol_isReady` hook + 300ms delay)

---

## [v35] — 2026-04-16

**Major refactor: monolithic JS split into 4 files**

- `mulermoc-nom-core-35.js` (943 lines) — pure analysis engine, no DOM or jQuery
  - All analysis globals declared at top level
  - `fAnalyseStructure`, `fDetectMolType`, `fGuessName` (2D)
  - `fAnalyseStructure3D`, `fDetectMolType3D`, `fGuessName3D`, `fFetchAndParse3D` (3D, async SDF)
  - `fInitNamingProps`, `fInitProps`
- `mulermoc-nom-molview-35.js` (1325 lines) — viewer layer (JSME, JSmol, Snap.svg, jQuery)
  - `jsmeOnLoad`, `fInitData`, `fSelectMol`, `fLoadMol2D/3D`, `fUpdateSVG`
  - `fHighlightFG`, `fHighlightFG3D`, `fShowNumbering`, `fClearHighlights`
  - `fSave2DPng`, `fSaveJmolPng`, `fUpdateDiagr2DButton`
  - SVG icon constants: `svgSpeaker`, `svgMute`, `svgStop`, `svgPlay`
- `mulermoc-nom-teaching-35.js` (547 lines) — teaching layer
  - `fInitTheory`, rule text/tables, `$(document).ready` jQuery event handlers
  - `fSpeakGreek`, `fNarrateRule`, `fShowRuleTheory`, `fShowNameAnalysis`, `fExplainNameComp`
- `jsme-nick-nomeclature-moc2-data_35.js` (3846 lines) — all molecule data
  - `nameExamples` object: 59 molecules with `formula`, `mainChain`, `mainChain_E`, `mainChain3D`, `moveto`
  - 2D SMILES-like strings (`*_2D`, `*_2D_E`, `*_diagr2D`) and 3D SDF file paths

---

## [v34] — 2026-04-13

- (Version created; details carried from v33 refactor work — see v33 entry)

---

## [v33] — 2026-04-13 · `6140142`

**Major upgrade**

- 3D structure analysis: atom/bond highlighting in JSmol (`fHighlightFG3D()`)
- Minimal external data file (`jsme-nick-nomeclature-moc2-data_6.js`) — most properties now algorithmically generated
- All compound properties (FG detection, locants, substituents, unsaturation) algorithmic — only main chain remains data-driven (TBD)
- Fix: wrong halogen atom highlighted in 2D/3D for molecules with two different halogens (e.g. 2-βρωμο-3-χλωροβουτάνιο) — sort in `fHighlightFG`/`fHighlightFG3D` now uses canonical `nameMainCompObj3.halogen.substitute` key order as tiebreak

---

## [v32] — 2026 · `180e26f`

- TTS rule narration: `fNarrateRule()` reads selected rule aloud in Greek
- Greek TTS helper `fSpeakGreek(text)` — prefers female voice (Eleni/Nefeli/Maria/Sofia)
- Name analysis narration: toggle + play button (`#narrateAnalysisToggle`, `#readNameBtn`)
- SVG icon constants: `svgSpeaker`, `svgMute`, `svgStop`, `svgPlay` — no emoji dependency
- Audio button on by default at page load
- Chevron accordion symbol with animated rotation
- CSS-styled tooltips with delay (no native browser tooltip)
- Drop-down menu: SVG arrow (Android-safe), larger triangle, event delegation fix, close-on-select fix
- Fix: strip dashes from TTS narration (prevent reading as "minus")
- Fix: strip standalone "C" from carbon count narration
- Fix: typo καβροξυ → καρβοξυ in carboxylicAcid substitute

---

## [v31] — earlier · `d0666ce`

- 2D/3D PNG export with assembled name boxes (`fSave2DPng`, `fSaveJmolPng`)
- Increased PNG export size to 1200px
- Fix: guard against undefined `jsmeNomeclatureApplet` in `fDeselectMol`, `fUpdateSVG`, `fClearHighlights`
- Fix: JSME NH2 highlight SVG bug (stroke-width attribute swallowing tspan content)
- Fix: page jump when selecting name component
- Radio scoping, save button alignment, checkbox/radio styles, credits links
- Auto-select first molecule on page load
- Google Analytics tracking added

---

## [Initial] — earlier · `cb66337`

- Initial upload: organic nomenclature 2 page with assets
