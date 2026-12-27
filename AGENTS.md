# AGENTS.md — MuLERMoCs / Molwave

Project instructions for coding agents. Read this first, then the canonical
docs linked below. Keep this file short and current; it is not a second
changelog.

## What this is

Greek-first static web app for teaching organic nomenclature (JSME + JSmol +
vanilla JavaScript; no build step). The live entry point is `index.html` →
`mulermoc-nom-60.html`. Current live version: **v60.02** (2026-12-27).
Older versions v42-v59 remain runnable at the repo root but are **frozen**.

## Working mode (owner preference, 2026-11-22)

Speed over ceremony. Unless the owner explicitly asks, do **not**:

- run probes or long verification suites;
- create screenshots or other test images;
- update docs, changelogs, session notes, README or version banners;
- commit or push.

Make the requested edit, use `node --check` only as a quick syntax guard when
needed, and report what changed. The owner verifies manually. This section
overrides the verification and commit rules elsewhere in this file.

Substantive answers end with a short **Opinion / Recommendation** section.
Skip it only for trivial status replies, confirmations or pure execution
reports.

## Read first

- `README.md` — product/feature baseline.
- `docs/README.md` — current-doc index (`docs/archive/` is historical only).
- `docs/CHANGELOG.md` (`[v60]`) — versioned change record (v59 and older are history).
- `docs/SESSION-NOTES.md` — cross-machine resume pointer and dated entries.
- `docs/didactic-scenario-plan.md` — LEARN/scenario layer.
- `docs/new-molecules-upgrade-naming-algorithm.md` — engine test molecules
  (accept a declined structure, `naming` diagnostics, guard upgrade order).
- `docs/REVIEW-V58.md`, `docs/REVIEW-SCENARIO-QUIZ-58.md` — accepted decisions.
- `tools/muler-harness/README.md` — probes, server, environment overrides.

## Live tree (v60)

- Page: `mulermoc-nom-60.html`
- Scripts: `js/mulermoc-nom-{tooltip,core,record,loader,molview,teaching,note,scenario,iupac,lang,name-en}-60.js`
- Styles: `css/jsme-nick-60.css` (app/naming), `css/mulermoc-nom-scenario-60.css` (scenario UI)
- Data: `js/jsme-nick-nomeclature-moc2-data_60.js` (154 molecules)
- JSON contract: `molecules/schema.json` + `molecules/samples/` + `molecules/builtin/` (154 migrated built-ins); tools: `tools/muler-harness/{validate-molecule,audit-naming,migrate-builtins}.js`; name regression: `probe-name-baseline.js` + `name-baseline.json`
- Init: `spt/init-3-60.spt`; harness page: `zz-test-core60.html`
- Shared (not forked): `js/ui-icons.js`, `js/vendor/`, `jsme/`; JSmol is CDN-loaded
- Verification: `tools/muler-harness/`

## Closed static build (M7; v60 pre-release)

- Page: `mulermoc-nom-61.html` (generated from the v60 page; **do not hand-edit**
  — regenerate). Loads only the generated data and index (no loader/record
  script, no molecule JSON fetch; the default scenario preload is still fetched).
- Generated files (all stamped `MULER_RELEASE`/`MULER_RELEASE_THUMBS` with
  `dataVersion: "61-<core>-<hash>"`): `js/molecules-61.js` (live-shape records,
  no `derived`, 3D lazy via `file3D`; `window.MOL2D` + `window.nameExamples`),
  `js/menu-index-61.js` (`window.menuIndex`: names/classification/search/
  thumbRef), `js/menu-thumbs-61.js` (`window.MenuThumbs61`, lazy chunk loaded
  after `load`), `molecules/index.json` (manifest; also enables the M5 dev
  loader on a static host).
- Generator: `node tools/muler-harness/build-release.js` (headless Chrome +
  server on 8901; validates `molecules/builtin/` with `MulerRecord`, engine
  names via the real app, thumbs via JSME/MuSVG, prints raw+gzip sizes).
  `--check` fails when outputs are missing or stamped by an older core. Re-run
  after every corpus/naming change (M8) and before the v61 freeze.
- Target: standalone static GitHub Pages build in this repo (relative URLs so
  it works under `/organic-nomenclature-3/`); Drupal embedding is the later
  host and the artifacts stay delivery-neutral. Draft/unevaluated molecules
  live in `molecules/incoming/` (never served by the dev server, never read by
  the generator).
- **M8 corpus expansion is deferred (owner, 2026-12-26)** pending coordination
  with students; cyclic/aromatic molecule support is a later owner discussion
  (current corpus/engine scope stays acyclic). Do not start M8 batches or
  ring/aromatic work without an owner request.
- Closed-build UI (M9, v59.49): when `MULER_RELEASE.format ===
  "mulermoc-release"` the body gets `mulerClosed`; CSS hides the dev controls
  (`#editMolBtn`, `#newMolBtn`, `#loadJsonBtn`, `#exportJsonBtn`,
  `#jsonSandboxPanel`, `#devNotice`). Do not re-show them in the closed page.
- Menu (M9, v59.49, shared dev/closed): `moleculeMenuDisplay` = formula
  (default) | name | skeletal and `moleculeMenuSearch` live in teaching-59
  (`fInitNomeclatureMenu` + `fMenuApplySearch`). Rows carry `data-search` from
  `menuIndex.search` (fallback from names/formula); name rows read
  `menuIndex.names`; skeletal rows embed `MenuThumbs61` SVGs (lazy-loaded via
  `fMenuEnsureThumbs`, formula fallback when a molecule has no skeletal form).
  Menu name display capitalizes the first letter unless it starts with a locant
  digit (`fMenuCapName`). Thumbnails are generated at a constant 0.5
  px/viewBox-unit scale capped at 180×84 (`build-release.js`) so bond lengths
  stay comparable across molecules; skeletal rows follow the intrinsic SVG size
  (`menuSkeletal`, auto row 32–92px) — do not normalize each thumb to a fixed
  height again.
  Search filters in place, hides empty groups and opens matching groups while
  typing; clearing collapses groups. Keep row ids/classes (`.menuLi`,
  `#<key>`) and the grouping radios unchanged — probes and the scenario pick
  UI depend on them. Menu row selection (v59.51 owner CSS tweak): all
  `.selectedLi` rows (formula/name/skeletal) use `--veryLightBlue` background,
  1px inset `--darkBlue` border, `#333` text and `--lightBlue` hover (the old
  dark-blue fill/white text/white counter is gone).

## Versioning and forks

- Bump `?v=60.NN` on every CSS/JS `<link>`/`<script>` reference in
  `mulermoc-nom-60.html` when changing those assets. Docs-only changes do not
  need a version bump.
- Do **not** edit v58 or older files, and do not create a new version fork
  unless the user asks.
- Keep scenario/data schemas additive and backward-compatible unless an owner
  decision explicitly allows a break. Old scenario files must still import.
- When the live version changes, update this file’s “Current live version”
  line and live-tree paths in the same commit.

## Architecture map

- `core` — molecule registry, shared state, selection/naming entry.
- `molview` — naming panel, component states/eyes, 2D/3D viewers, drafts/saves.
- `teaching` — explanations, rule panel, narration.
- `note` — rich note editor.
- `scenario` — authoring drawer/step rows, Present mode, quiz contract,
  pinned bar.
- `iupac` — oracle/validation data.
- `lang` — GR/EN UI strings; add new keys here.
- `name-en` — English name assembly.

## Verification (milestone-first)

Probes are milestone acceptance/regression checks, **not** edit-time checks.
Run them when a batch changes observable behavior, chemistry/naming,
scenario/quiz logic, schema, or shared core/molview behavior — and run them
**once on the frozen tree at the end of the batch**, not after each edit.
Do **not** run probes for docs, copy/i18n, CSS/layout/skin, icons, tooltip
placement, or small UI-control changes; use the visual check instead.

### Always (seconds)

- `node --check` on each JS file you changed.
- `git diff --check` (no trailing whitespace).
- Load the page and take a screenshot for CSS/layout changes.

### Quick lane (default while iterating)

| Touched | Run |
|---|---|
| Docs only | `git diff --check`; no browser/probes |
| CSS/layout/skin only | Visual check at desktop width (and narrow if relevant) |
| Copy/i18n only | Visual check of the affected screen |
| UI control, no logic change | `node --check` + a targeted headless check of that control |

### Milestone lane (once, when a behavior batch is complete)

| Touched | Run |
|---|---|
| Scenario drawer/Present/quiz | `probe-scenario-quiz` |
| Explain overview | `probe-explain-all` |
| 2D picks/selection | `probe-final` + `probe-coverage56` |
| Naming quiz family | matching `probe-{quiz,fg-quiz,loc-quiz,bond-quiz,branch-quiz,mode-quiz}.js` |
| Shared core/molview/schema | all `*-59.js` checks + `probe-final` + `probe-scenario-quiz` |
| 3D picking | `probe-3d-pick` (may remain owner-side/manual) |

### Run-once rules

- Run the milestone lane once, on the final tree at the end of the batch.
- If code changes after a green run, rerun only the probe covering that layer.
- A docs/CSS/UI-only follow-up after a green run does **not** invalidate it.
- Never run the same probe twice on an unchanged tree.
- Report which probes ran; never commit a red suite — fix or revert.

### Full lane (major advance / release only)

For a new version that ships behavior changes, or when the owner asks:
`node --check` all `js/*-59.js`, then `probe-scenario-quiz`, `probe-final`,
`probe-explain-all`, `probe-coverage56` (add naming probes if that layer was
touched). Not for CSS/UI-only batches.

### Commands (PowerShell)

```powershell
# Start once per session, from the repo root, in the background.
node tools\muler-harness\server.js 8901

# Run one probe (from the repo root).
cd tools\muler-harness
$env:MULER_BASE = "http://localhost:8901"
node probe-scenario-quiz.js

# Back at the repo root: check all v60 scripts.
cd ..\..
Get-ChildItem js\*-60.js | ForEach-Object { node --check $_.FullName }
```

Chrome defaults to the path at the top of each probe; override with
`MULER_CHROME` if needed. Probes are read-only; screenshots are gitignored.
Interactive checks: the owner runs OpenCode Browse through **Brave**; use the
browser tools for manual/visual checks. The Playwright probes still default to
Chrome unless `MULER_CHROME` points elsewhere.
Do not weaken or delete a probe just to get a green run — fix the app or
update the probe deliberately, with the user’s agreement.

## Docs discipline

Update docs in the same commit as the change:

- `docs/CHANGELOG.md` — new `?v=59.NN` bullet under `[v59]`, and update the
  fork line's version.
- `docs/SESSION-NOTES.md` — top resume pointer (version + status) and a dated
  entry with what changed and what was verified.
- `README.md` — when user-facing behavior changes.
- Plan/review docs whose subject changed; update only their “current tree”
  version banners (historical entries keep their old version).

## Invariants and pitfalls

- Naming declines never block authoring (v59.23): `fDeclineNaming` attaches
  `mulerDecline`, and an acyclic, parseable structure the engine cannot name is
  accepted as an engine **test molecule**. Do not invent a Greek name for it —
  the record keeps `grName: ""` plus a `naming{status:"unsupported",…}` block
  (rule, engine, reason, call site, features, snapshot). The feature audit
  covers all 18 decline classes (element, group, group-off-chain,
  group-principal, group-substituent, multi-fg, halogen-type, nitro-multibond,
  bond-off-chain); `group-off-chain` reports the **host carbon** of the group
  (a heteroatom is never a chain atom) and `group-principal` follows P-41
  seniority, not insertion order. Test molecules bypass the 3D gate and export
  as JSON (`format: "mulermoc-molecule"`, `schemaVersion: 3`; the frozen corpus
  shape is **v3** in `docs/SCHEMA-V3-PLAN.md` / `molecules/schema.json`); the
  legacy `MULERMOC_*.js` save/export was removed in v59.42 (Export JSON is the
  only export).
  Rings, unparseable drawings and unexpected throws still block; the update
  path deletes `naming` once the engine names the case. Workflow and guard
  order: `docs/new-molecules-upgrade-naming-algorithm.md`.
- Common ether naming has two orthogonal modes (v59.24): `etherNamingMode`
  picks the frame (`iupac` substitutive vs `common` R–O–R' + αιθέρας) and
  `substNamingMode` picks the group-label style (`school` vs `sys`). Both ether
  arms are parent chains — `fGetEtherCommonParts()` returns
  `parentChain`/`attachLocant` plus `label`/`labelSys`/`labelSysEN` — and the
  systematic labels reuse `GR_SYST_SUBST` / `EN_SYST_SUBST` (straight-chain arms
  keep the school name, like the substitute slots). Multiplied symmetric groups
  take parens: `δι(προπαν-2-υλο)` / `di(propan-2-yl)`. Keep the box order and
  ids (`comp10/11/12`) positional — quiz targets and scenario captures depend on
  them; never re-sort by the systematic label. The toggle shows only when
  `hasSysVariant` (an arm uses a retained name), so straight-chain ethers are
  unchanged.
- English multiplying prefixes follow P-29.1 (v59.25): `di/tri/tetra` multiply
  **simple** substituents (methyl, propan-2-yl, butan-2-yl, and the retained
  names isopropyl/sec-butyl/tert-butyl), while `bis/tris/tetrakis` multiply
  **compound** substituents (2-methylpropyl, 2-methylpropan-2-yl,
  chloromethyl, dimethylamino). `fIsCompoundSubstEN()` is the single classifier;
  it drives `fSystematicSubstSlot`, the ether symmetric multiplier and
  `fENSubstSortKey` (simple groups ignore the multiplier for alphabetization,
  P-14.5.1; compound groups sort under `bis...`, P-14.5.2). Greek deliberately
  keeps `δι/τρι/τετρα` + parens for both classes (owner decision, 2026-11-26) —
  do not “fix” it without a Greek IUPAC source check.
- Record data are split by origin (v3 target; decisions in
  `docs/SCHEMA-V3-PLAN.md`). **Stored:** the four mol blocks (+ `source`),
  `key`, `formula` (menu structural label, not Hill), `provenance` (author,
  proposed name, note, status, **human verdicts**, history), `oracle` inputs
  (`pubchem`/`openclatura`/`identity`), the full `naming` decline block, ethers
  **structure** only, and `reference.chains` (hand-verified baseline).
  **Derived (regenerable, engine-stamped):** ranked chain pool, names (+ their
  `representation`), components/slots, classification, SMILES, molecular
  formula, ether label text. Do not add a second stored name/chain truth; do not
  move verdicts or oracle inputs into `derived`. Validation: same-engine diff is
  a failure, an engine-version diff is a report (bless `reference`); the menu is
  the only precomputed runtime projection (names + classification + search +
  thumbnails). Batch order: v59.26 audit + decisions (done) → schema files,
  v3 export, validator → quiz multi-chain → post-2013 → corpus/release.
- JSON export is schema v3 (v59.41, `docs/SCHEMA-V3-PLAN.md`): `fMolRecordV3(rec)`
  in `molview-59` is the single builder for single files and bundles; stored
  facts live outside `derived`, which is engine-stamped (`MULER_CORE_VERSION`)
  and never read at runtime. There is no v2 normalizer (fresh v3 start; v2 is
  retired). The legacy `MULERMOC_*.js` export button/writers were removed in
  v59.42; Export JSON is the only export. `molecules/schema.json` is the
  contract; `js/mulermoc-nom-record-59.js` (`window.MulerRecord`) holds the
  shared structural checks used by both `tools/muler-harness/validate-molecule.js`
  and the dev JSON sandbox (`#loadJsonBtn` → `fMolJsonSandbox*`). The sandbox
  loads into `window.MulerJsonSandbox` only, runs the engine for comparison and
  restores the live selection; Promote adds a validated record to
  `nameExamplesCustom` (marked new so Export JSON writes it). Do not add fields
  to `derived` without updating schema, record module and validator.
- Dev per-file data loader (v59.46, M5; forked to `js/mulermoc-nom-loader-60.js` in v60): `js/mulermoc-nom-loader-60.js` exposes
  `window.MulerDataReady` / `MulerDevLoader`; tries `/api/molecules` (harness
  server lists `molecules/builtin/**/*.json`, never `incoming/`), then
  `molecules/index.json`, else bundled v59 data. Validates each v3 record with
  `MulerRecord.inspectPayload`, merges into `nameExamples`/`MOL2D`/`menuIndex`
  (loaded keys override same-key built-ins; bad files go to
  `MulerDevLoader.failed` without blocking the rest), and hydrates
  `mainChain_*` / `mainChain3D` from `reference.chains` then
  `derived.chains[rep][0].atoms`. `jsmeOnLoad` waits for the gate
  (`fJsmeOnLoadBody`); `fScenarioWhenReady` waits too. The closed release ships
  generated synchronous data and must not include this fetch-based loader.
  `molecules/builtin/*.json` are the migrated 154 built-ins (M6); regenerate
  base records with `migrate-builtins.js`, then `audit-naming.js molecules/builtin --bless`
  (samples and builtins pass audit + `validate-molecule.js`). `representations.skeletal`
  is optional (methane has none); `reference.history` holds bless entries
  (including `previous` chains).
- Inline 3D vs SDF path (v59.47): `fInitData()` sets the default
  `file3D = mols/nomeclature-moc2/<key>_3D.sdf` only when the record has
  neither `file3D` nor `sdf3D`. Records with inline `sdf3D` (v3 JSON customs,
  loader-merged records with no `file`) keep `file3D = null` so `fLoadMol3D()`
  takes the inline `fJSmolLoadInlineSDF` branch instead of requesting a missing
  `.sdf` (JSmol "unrecognized file format"). Do not give custom inline records
  a synthetic file path.
- 2D label fonts (v59.48): JSME emits `font-family="Helvetica"` on SVG atom
  labels; Chrome/Brave alias Helvetica→Arial on Windows, Firefox falls back to
  Times. `css/jsme-nick-59.css` forces
  `#jsmeNomeclatureSVG text, #jsmeNomeclatureSVG text tspan { font-family: Arial, Helvetica, sans-serif !important; }`
  — keep that override.
- 2D locant badges (v59.51): `fShowNumbering()` renders circled badges
  (`g.mulerNumberBadge` = circle + ring + `text id="numberN"`), keeping the
  text id for probes; font size is `MULER_NUMBER_BASE_FONT` in
  `molview-59`, with radius/stroke scaling from it via
  `fNumberBadgeMetrics()`/`fMulerNumberFontScale()`. Default badges are white
  circles with `#193F8F` ring/digit; selected-locant emphasis badges are filled
  `#193F8F` circles with white digits (the pale `#9ac1ed` dim state is gone in
  both 2D and the 3D SVG overlay). 3D numbering/picks use `#muler3DNumLayer`
  (see 3D numbering overlay below). No collision
  nudging in any mode (owner, 240-unit font): condensed/condensedZigZag use
  `[20, -340]`, expanded is slightly lower at `[20, -280]`, skeletal keeps
  `[-50, -180]`; purple pick-sequence badges (`mulerSelNum*`, orchid ring/
  digit, below label) reuse the same circled renderer; numbering removal must
  use `fMulerRemoveNumberBadges()` (removes the whole group, keeps
  `mulerSelNum*`); 3D PNG export composites the overlay onto JSmol's native
  high-res `getImageAsBytes` capture (`fMuler3DSaveBadges`, 2× viewer size,
  then `repaint` restores projection); label-based modes center on the C glyph
  (`fGetLabelCarbonCenterX` / `fLabelCarbonNumberAnchorX`) so `H3C`-style
  reversed terminal labels put the number over C, not H. A small badge may
  partly cover a bond/H/label by design — do not revert badges to plain halo
  text or re-add the collision search.
- CSS comments must be `/* ... */`. `//` is invalid and silently drops the
  following rule (this already happened to `body.scPinned #creditsUs`).
- Keep the scenario probe contract stable: `data-sc-row` / `data-sc-role`
  hooks and settings-row order unless you deliberately update the probes.
- Comp eyes are three-state: shown → veiled → removed (`nameHiddenComps`,
  `nameGoneComps`, `styleName.gone`). Owner decision 2026-11-19: eyes remain
  usable on quiz steps as a teacher aid; hiding/removing a required comp
  removes it from the quiz todo set. Do not add a gate without asking.
- Quiz component editor (v58.31, polished v58.32–34, v58.39; settings-only
  v59.04; aligned chain block v59.33): one master checkbox
  (`data-sc-role="quiz-enabled"`) owns quiz
  existence (no Enable/Remove buttons). Tags are binary — selected = required
  (`quiz.modes`), unselected capable = free (derived `capable − required` at
  apply, never stored). **Every capable tag toggles** — except locant tags,
  which mirror the main-chain block (v59.33, below) — regardless of what the
  author has solved in free mode; the live solve state never affects the tag
  display, the capture or Present. A required non-locant tag that becomes
  hidden/atom-less stays removable. The list starts collapsed
  (`_scQuizReqOpen`), and tag clicks
  update in place (never rebuild the step list). The gate label “Απαίτηση
  λύσης κουίζ για συνέχεια” is separate from the component-set header
  (“Συνθετικά κουίζ”). `Update` keeps the drawer-authored set/types; a solved
  capture never rewrites the required set and never stores `preSolved` (legacy
  `preSolved` is ignored), and the primary mode is forced into the final
  pinned set.
- Quiz steps are settings-only (v59.04): the author's live solve state never
  edits a step or seeds Present. Capture starts from every capable component
  (the author untags the free ones); the step-scoped progress keys
  (`scenario:<id>#<step>|molecule`) keep the same molecule in different steps/
  representations independent — a solution from one step never satisfies
  another.
- Quiz start (v58.44; prompt wrapper v58.51): Present never auto-arms.
  `quiz.startMode` is set only by the drawer Start component select (None
  default; options = required comps; the chosen tag gets `.is-start`). It is
  armed on entry only when still required and capable; otherwise the step stays
  idle with the `.scQuizStartPrompt` modifier on a single `div.scQuizPrompt` in
  `#nameAnalysisExplain`. The gate holds until the required todo is solved even
  if nothing was armed. Capture never sets `startMode`, select mode alone never
  creates a quiz, and legacy steps have no start. Keep the start in sync when
  tags change (removing it clears it).
- Present pick mode (v59.37): a quiz step keeps the selection tool active for
  name-box interaction, but **picking is enabled only while a live quiz target
  exists**. `fMulerSelectPresentBlocked()` blocks in Present unless
  `MulerQuizTarget` is set or `__mulerStudentArming` lifts the gate for an arm
  sequence; it is the chokepoint for 2D/3D picks, hover, Esc, the JSME/JSmol
  picking script and the selection paint pushes. Selecting a **solved**
  component shows the classic highlight with no crosshair/hover/picks; the idle
  start prompt and solved states are non-pickable. The name-box click that
  creates a target runs with the arm lift (manual arms use the same flag as the
  `startMode` auto-arm), so todos still arm; practice targets (live, unsolved,
  capable) still pick. `fMulerPresentSyncPickChrome()` keeps `.selecting` in
  step with the gate (selection repaint, disarm, quiz apply) — do not re-add an
  unconditional `.selecting` on Present apply.
- Present solved 3D green (v59.40): a solved/classic component display must stay
  green in 3D. `fMulerSelectPushState()` may erase the 3D selection paint in
  Present **only** when real pick paint exists (`sel.atoms3D`/`bonds3D`) and no
  classic `.selected` display is up — erasing on a target-less display wipes the
  component green (shared atom-colour channel). The SDF load script ends with
  `javascript "fMulerAfter3DLoad()"`; that page callback (plus
  `fMulerPresentSolved3DFlush()` on the analysis fetch completion) re-asserts
  the component after the load tail's colour clears. Keep the load tail's
  `javascript` command and the flush order (load clears → flush) intact.
- Deferred quiz markers (v58.44): `quiz.mol:""` is valid only on a
  menu-carrying step. `fScenarioQuizPinMolecule()` pins it to `selectedMol`,
  drops the menu-only `types`, and materializes capable `modes` when the step
  molecule is live; it runs on load, drawer render, Update and Present apply.
  The drawer's menu-vs-name-tag choice uses the step shape
  (`!selectedMol` or `menuSubset.length > 1`) exactly like the master
  checkbox — never `quiz.mol`. A menu-less molecule step must never render
  menu type chips; do not weaken this repair. Multi-pick and menu-only steps
  keep their type chips.
- Quiz labels (v58.46): `quiz.modeLabels` stores the **real name-component
  text** (eth/an/ol), never generic mode/type names (“main chain”, “bond
  type”). Use `fScenarioQuizModeLabelsFor()` for every label write; it prefers
  live name boxes, then a per-molecule cache, then old labels, then the type
  fallback. Non-live stored/orphan tags must show fragments, not type names.
- Page title (v58.49): the header MolWave lockup is the accessible h1
  (`role="heading" aria-level="1"`). Keep the empty `#pageTitle` node — Present
  still writes the step title into it. Authoring hides it only while empty
  (`#pageContainer:not(.presenting) #pageTitle:empty`); do not remove the node.
- 2D data frame (v59.00): every stored form uses heavy bonds = 1.17 and H
  bonds = 0.78. **The expanded form is derived from the condensed form** — it
  keeps the condensed's heavy atom order, coordinates and orientation and only
  adds explicit H (O–H/N–H; NH₂ is two separate H atoms at H–N–H ≈ 120°), drops
  S-groups and opens nitro as N⁺(–O⁻)(=O). `mainChain_Expanded` equals
  `mainChain_Condensed`. Never give the expanded form its own skeleton or
  orientation; S-groups are display-only, so their hidden atoms
  (`COOH`, `CN`, `N^O2`) keep the same coordinates and are drawn explicitly in
  expanded. Condensed/skeletal keep their school abbreviations. X–H bond lines
  (C–H, O–H, N–H …) use the grey `atomColors2D.H`. Carbonyl school geometry:
  terminal acids put both O at ±60° from the chain (O=C–O = 120°), terminal
  aldehydes put the C=O collinear (`CCC=O`); ketones keep 90°, esters keep the
  bridging O. Carbon branch backbones run vertically off the horizontal chain
  (branch root directly above/below its chain atom; the branch's deepest path
  continues straight; side children horizontal). Expanded C–H and O–H bonds are
  orthogonal (0/90/180/270); terminal sp groups (C≡N, terminal C≡C) continue
  the chain linearly; formate H–C=O is linear (H opposite the C=O). Skeletal
  branches zigzag (v59.18, `fZigzagMol` ±60° continuation): every branch
  carbon is a visible kink — straight multi-bond runs are unreadable with
  implicit carbons. Atom order is preserved, so `mainChain_Skeletal` stays
  valid. CHn labels keep the C glyph on the atom (v59.38/v59.39,
  `fAddHydrogens2SVG`) in every **condensed-zigzag** label (skeletal with the CHn
  toggle on), on every **terminal** carbon in any 2D rep, and on a condensed
  label whose touching bonds are all vertical. A terminal carbon (one heavy
  neighbour, `fTerminalLabelInfo`) whose neighbour is to the **right** renders
  **HₙC**, so the Hₙ stays off the bond (`H₃C–CH₃`); other terminal labels keep
  `CHₙ`. The white backplate is fitted to the text (10-unit margin);
  non-terminal condensed horizontal/diagonal labels keep the group-centred look.
  Regenerate
  with `tools/muler-harness/normalize-2d.js` and re-run its audit.
- Quiz progress is step-scoped (v58.39): `scenario:<id>#<step>|molecule`.
  A comp solved/freed in one step must never satisfy another step; revisiting
  the same step keeps its own progress. Authoring capture uses the row scope
  with a molecule-only fallback for Go-less captures.
- Locants/positions depend on the main chain (aligned block, v59.33): in the
  drawer the chain and its locants are one block driven by the chain —
  requiring `compCarbonsCount` requires every capable locant, deselecting it
  frees them all (drawer `chain-locked` cleared, white tags). Locant tags are
  mirrors: clicking one only toasts “Η θέση ακολουθεί την κύρια αλυσίδα / The
  locant follows the main chain” and never edits the set.
  `fScenarioQuizAlignChainLocants()` is the single normalizer; a stored
  locant-only set is repaired upward by pulling the chain in (drawer render and
  `fScenarioQuizRequiredModes`), so molecule steps have no locant-only
  quizzes. The “keep at least one component” guard still blocks freeing a
  block that is the only required set. When the chain is solved **or set
  solved**, `fMulerQuizSyncChainLocants()` (v59.30) auto-solves every capable
  locant: they turn white (`.freeComp`) and stay interactive instead of
  remaining quiz tasks. `fMulerChainSolved()` also honours the run-state solved
  map, so a set-solved chain never redirects a locant click back to the chain.
  Do not weaken this without asking.
- Locant selection UX (v59.31): selecting a locant number shows the chain
  numbering only — no atom/bond paint, in authoring too (guards in
  `fHighlightFG`/`fHighlightFG3D`/`fHighlightMultiBonds(3D)`/
  `fPaintBranchHighlightAtoms`). Selecting a name component shows the
  numbering and a green companion outline on its locant box: free authoring
  always, selection/quiz only when the component and its locant are
  solved/open. 2D numbering badges use filled `#193F8F` circles + white digits
  on the companion locant and white circles + `#193F8F` ring/digits elsewhere;
  the 3D SVG overlay follows the same emphasis rules (selected locant filled,
  others white/blue);
  v59.32 records the companion in `window.__mulerLocantCompanionMode`).
  Companion mapping (v59.32; bond types v59.34–35):
  `compSecondSub1/2` → `compNumber1/2`,
  `compBranchSub1` → `compNumber2` (the split second-substituent slot),
  `compBranchSub2+` → `compBranchLocN`.
  Bond-type labels are resolved by chemistry, not by a fixed slot (v59.35,
  `fBondLocantCompanion`): no C=C/C≡C → `null` (a saturated “-αν-” never
  links); otherwise the label's bond set (DB for the first label, TB for the
  second — only on an en-yn) is converted to chain locants and matched against
  the rendered number box, preferring `compBondPos` > `compEndNumber` >
  `compNumber1` > `compNumber2` > branch locants. This covers the Greek layout
  (bond locant in `compNumber1`) and the English one (`compBondPos`); a label
  whose locant the name omits has no box and gets no companion. `compSuffix` is
  resolved per
  molecule by
  `fSuffixCompanionMode()`: split locants (`comp9loc`) → `compSuffixLocants`;
  a suffix whose own text carries the locant (“-2-όλη”, fused branched db+tb
  alcohol/ketone) → the `compSuffix` sentinel (numbering/emphasis, no outline);
  otherwise the first number box holding the senior FG's locants
  (`fPrincipalFGChainLocants`, seniority-ordered, alcohol/ketone/amine only).
  Acids/esters/aldehydes/cyanides/nitro have no suffix locant. The numbering
  overlay is replayed by `fMulerNumberAid()` on every SVG rebuild while a
  companion is live (selection mode repaints after the reward), and
  `fExplainNameComp`'s selection-mode guard clears the companion (plus the
  numbering when mode is `none`) before returning. A
  component whose locant box is absent for the molecule clears the previous
  numbering. Solving a component shows numbering only when the
  chain/locants are open; deselecting clears the companion and numbers.
  Locant clicks never get a companion. Do not weaken without asking.
- Menu quizzes are deferred tasks (`quiz.mol:""`): `quiz.types` selects which
  component types every picked molecule must solve. Any step carrying a menu
  is a menu quiz even when it also has a selected molecule; its editor uses
  type chips (never real name tags). Only a menu-less molecule step pins
  `quiz.mol` and renders the real `scQuizTag` components. Absent = legacy
  all-capable; non-empty = filtered capable set; empty/no-capable = empty task
  (gate passes, never all-capable). Zero-type drawer cascades are blocked;
  validation warns on invalid/empty types. Unselected types are
  pre-solved/free per molecule; legacy `preSolved` is ignored. No name tags in
  the drawer — switchable quiz-type chips
  instead. Do not apply the pinned free-complement contract to legacy
  all-capable menu quizzes.
- Preserve Present/authoring state restoration (step stash/restore, Go
  preview, Exit restores chrome).
- Layout policy (v58.40): pinned authoring keeps the credits footer at/below
  the viewport bottom via a measured `#authorLayout` min-height, independent
  of the scenario drawer state; the app keeps its natural height and the gap
  is white space. Presentation keeps the header (navigation + Exit) but hides
  the footer; Exit restores it.
- Tooltips (v58.41): every `[data-tooltip]` is rendered by the fixed
  `#mulerTipLayer` in `js/mulermoc-nom-tooltip-59.js`, not by pseudo-elements.
  It flips/clamps inside the viewport and hides on scroll/resize/leave.
  Pseudo bubbles are suppressed only while the layer is active and remain the
  no-JS fallback; add new tooltips via `data-tooltip`, not new bubble CSS.
- Add step (v58.42): the new last row is expanded and revealed in the
  `.scenarioDrawer` scrollport only when needed; tall rows align their head,
  mostly-visible rows do not jump. Keep this behaviour when touching `.scSave`.
- 3D numbering overlay (v59.51): JSmol renders the 3D model; locant/pick
  numbers live in the `#muler3DNumLayer` SVG over `#view3DHost`, projected
  from `Jmol.evaluateVar(applet,"{*}.sx.all")` / `{*}.sy.all` (`y = height − sy`,
  buffer scale + canvas rect accounted for). It replaces echo numbering.
  Repaint is event-driven via `fMuler3DNumSchedule()` (rAF; bound to host
  pointer drag, wheel/touch, ResizeObserver, the `fJSmolScript`/Wait hook,
  `fMulerAfter3DLoad`, and continuous while `rotateFlag` spin is on). Every
  non-forced kick extends `muler3DNumMotionUntil = now + 1000ms`
  (`MULER_3D_NUM_MOTION_MS`) so JSmol's async `zoomTo IN/OUT` animation (~0.8s)
  is tracked every frame; the loop stops automatically once the window ends
  (plus a forced single paint for data/clear updates). Badges
  reuse `fNumberBadgeMarkup()` at `MULER_3D_NUMBER_FONT = 18` CSS px with a
  short SVG leader line above each atom; ids/classes `muler3DNum*` (locants)
  and `muler3DSeq*` (picks, orchid); `pointer-events="none"` so JSmol picking
  is never blocked. `removeEcho3D()` clears both overlay arrays. Do not
  re-add echo numbering or copy Yiannis' heavy collision search/canvas-pixel
  optical fitting; positioning labels ~10px above atoms is intentional.
- 3D text scaling (v59.21): `spt/init-3-59.spt` sets `fontscaling TRUE`, and
  JSmol bakes the **live zoom** into a font's base size at definition —
  `font labels`/`font echo` sizes are not neutral unless defined at `zoom
  100`. Labels rebuild inside `showAtomSymbols3D` at zoom 100; any JSmol echo
  (if re-added) should go through `fMulerEchoZoomWrap()` (reads live zoom,
  defines at 100, restores in the same script). Never define echoes with
  `fontscaling OFF`: they then stay a fixed pixel size forever and stop
  tracking zoom (the v59.20 regression). `set fontscaling ON` after the fact
  does not re-scale them.
- Viewer-height rows (v58.43): two states only — the `Full` button (built in
  JS, in the old checkbox slot before the slider) or a specific px height
  (slider). The slider is disabled while Full is active and enabled for a
  specific height; no Auto/Manual checkbox, no `Full`/`Auto` text. The px
  readout is hidden while Full is active and shows `Npx` only for a specific
  height. Full shows the effective height implicitly and the lit
  `aria-pressed` button marks the mode. The range input has a flat skin (no
  thumb shadow, no track border). Legacy `null` still loads/renders but the UI
  never writes it.
- Add UI text to `js/mulermoc-nom-lang-59.js`; legacy inline strings exist,
  so keep GR/EN parity and existing fallback behavior in new code. Greek
  values are UTF-8.
- Do not change chemistry/naming behavior unless the task asks for it; v59 keeps
  the compatibility baseline.
- Do not commit ignored artifacts (screenshots, `node_modules/`,
  `tools/muler-harness/package*.json`, compare outputs).
- If a CSS rule “does not apply”, verify it in the CSSOM before changing it —
  an invalid neighbor rule may have swallowed it.

- Two-slot viewer (v60): `#viewerSlot0` / `#viewerSlot1` each host a 2D or
  3D pane; default stays 2D (slot 0) + 3D (slot 1). Each slot has a
  `.viewerKindSwitch` 2D/3D button; `fMulerApplyViewerLayout()` mounts the
  panes and parks unused ones in `#viewerPaneParking`. Primary 2D keeps
  `#jsmeNomeclatureSVG`/`jsmeNomeclatureApplet`; secondary 2D uses
  `#jsmeNomeclatureSVG2`/`jsmeNomeclatureApplet2` with its own analysis
  context and heavy-atom/H graph mapping (selected SKELETAL atom order may
  differ in O/FG atoms). Primary 3D keeps `jmolAppletNomeclature`/`#view3DHost`/
  `#muler3DNumLayer`; secondary 3D is `jmolAppletNomeclature2`/`#view3DHost2`/
  `#muler3DNumLayer2`. Dual-3D camera sync is JS-side (`fMuler3DCopyCamera` from
  `moveto`), **not** Jmol's native `sync` command — native sync swallowed
  regular `Jmol.script` loads on the primary applet. Paint/color scripts use
  `fMuler3DApplyPaintScript()` with per-applet style veils; 2D saves are
  `fMulerSave2DPngTarget(sel, suffix)`, 3D saves are
  `fMulerSave3DPngTarget(opts)` (secondary filenames end `_2`). Scenario steps
  carry additive optional `viewerSlots` + `show.slotVisible`; legacy steps map
  `show.viewers` onto the default 2D + 3D slots.
  - Title bar has one `#secondViewerBtn` second-viewer on/off toggle (slot 1
    visibility; square two-row icon, top row filled always, bottom row filled
    when active); slot kinds live on each slot's `.viewerKindSwitch`. Legacy
    `fToggleViewer2D/3D` names remain as wrappers.
  - Secondary 2D: bond map uses secondary-space lookup + heavy-only signature
    (expanded ↔ condensed/skeletal graph maps), secondary hover uses the same
    context-swap path (`fMulerSecondary2DHoverTick`), and numbering maps the
    primary chain into secondary atom indices (`fMulerNumberingChainForMode`/
    `fMulerMapChainAtomsToSecondary`; primary `fShowNumbering` syncs secondary
    via `fMulerSyncSecondary2DNumbering`; both panes cleared by
    `fMulerRemoveNumberBadges`). Secondary 3D defaults to `spacefill` (primary
    stays `ballnstick`), including scenario normalize/capture/apply fallbacks.
  - Horizontal viewer layout (v60.02): `#viewerLayoutControl` in
    `#viewerVisBtns` is an icon dropdown (`#viewerLayoutBtn` current-layout
    icon + caret, `#viewerLayoutMenu` with vertical/horizontal icon options;
    `fMulerSetViewerLayout`, legacy `fToggleViewerLayout` wrapper) selecting
    `mulerViewerLayout` (`vertical` default / `horizontal`). Effective
    `mulerViewerLayoutEff` applies horizontal only when `#viewerCol` width ≥
    `MULER_VIEWER_H_MIN_COL` (560px) or during scenario authoring
    (`MuLERMoCScenario.authoring && !present`), where the control stays
    visible/enabled even when the pinned author bar narrows the column;
    Present/explore below 560px fall back to vertical CSS/JS (preference kept)
    and hide the control. `#viewerStack` wraps the slots/split (`row` in
    horizontal; viewer column max-width widens to 860px); `#viewerSplit` drag
    is axis-aware with separate `viewerSplitRatio` (vertical) /
    `viewerSplitRatioH` (horizontal) and `aria-orientation`; horizontal uses
    single-viewer height for both panes and hides `#viewerBothHeightSetting`
    (`viewerBothH` vertical-only); `fViewerHeights2D3D`/`fResizeViewers` size
    each pane to its slot width. Scenario additive `viewerLayout` (`"vertical"`
    default, captured/applied/stashed/restored); legacy steps stay vertical.

## Commits and handoff

- Do **not** commit or push unless the user asks. At session end, propose the
  commit and wait for confirmation.
- Before committing: tree is coherent, version/docs synced, agreed checks
  green, `git status`/diff inspected.
- Stage only the intended files; do not blind-stage unrelated work.
- Prefer one coherent commit per batch unless the user asks otherwise.
  Message style: `v59.NN: short summary`, with a body listing the changes and
  the verification that ran.
- Never push unless explicitly asked.

## Ask before changing

- Quiz-eye behavior, chemistry/naming results, or a new version fork.
- Any schema-breaking change or removal of an existing probe hook.
- Large visual redesigns beyond the requested tweak.
