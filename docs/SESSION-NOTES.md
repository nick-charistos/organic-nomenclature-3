# Session notes — 2026-12-22 (resume point for next session, other machine)

> **Resume pointer (cross-machine):** 2026-12-22 — **v59.48 committed &
> pushed** (`d57924a`, `origin/main` matches; `?v=59.48`). Done in the batch:
> title-bar Load/Export JSON icons (up-arrow `loadMolecule` + 20px molecule
> buttons); M2b mirrored-chain probe; M4 naming audit (`audit-naming.js --bless`,
> `reference.history`); M5 dev per-file loader (`js/mulermoc-nom-loader-59.js`,
> `/api/molecules`, `MulerDataReady`, `menuIndex`, bundled fallback); M6 154
> built-ins migrated to `molecules/builtin/*.json` (audit + validator 154/154,
> menu/probe parity); v59.47 inline-3D custom JSON fix (`fInitData` respects
> `sdf3D`); v59.48 Arial override for 2D SVG labels in Firefox. **Next:** M7
> release generator (generated bundles/menu index/thumbs); post-2013 later.
> **From home:** `git pull`; `node tools\muler-harness\server.js 8901`;
> `http://localhost:8901/mulermoc-nom-59.html?lang=gr` (dev loader mode
> `files` with `/api/molecules`, bundled fallback otherwise). Local-only note:
> two user custom JSONs (`custom_3_4_dimethylnonane`,
> `custom_3_5_7_trimethylundecane`) are staged in the work index but **not**
> committed/pushed; re-add or drop them on the other machine. **v59.42
> committed** (`b22dfeb`): JSON-only export + M3 dev JSON sandbox, shared
> `MulerRecord`; **v59.41** (`4356bab`) schema v3 + samples + validator;
> baseline commit `6d72268` (`probe-name-baseline.js` + `name-baseline.json`).
> **v59.40 committed** (`?v=59.40`): a solved
> substituent keeps its 3D green in presentation quiz mode —
> `fMulerSelectPushState` no longer erases the 3D paint on a target-less
> classic/solved display, and `fMulerPresentSolved3DFlush` (called from the new
> `javascript "fMulerAfter3DLoad()"` tail of the load script) re-asserts the
> component after the SDF load clears. **v59.39 committed** skeletal-with-CHn
> labels keep the C glyph on the atom, terminal `H₃C` flip; **v59.38**
> condensed vertical CHn alignment; **v59.37** present pick
> mode only with a live quiz target (no crosshair/picks on solved views);
> **v59.36** new default scenario (old stored scenarios removed);
> **v59.33–35** quiz tag alignment + locant companions.
> Earlier:
> **v59.33** aligns the drawer's main-chain and locant quiz tags into one
> chain-driven block (`fScenarioQuizAlignChainLocants`) — the chain tag requires
> every capable locant, deselecting it frees them all, and locant tags are
> mirrors that never toggle on their own; stored locant-only sets are repaired
> upward in the drawer render and at runtime. **v59.34** stops a saturated
> bond-type label (“-αν-”) from linking to a locant. **v59.35** resolves a
> bond-type companion from the rendered name by the bond's chain locants
> (`fBondLocantCompanion`), so “-ιν-” links to “4-” in both the Greek
> (`compNumber1`) and English (`compBondPos`) layouts.
> Earlier in the same working history: **v59.30** solving
> the main chain auto-solves the locants
> (`fMulerQuizSyncChainLocants`; white, interactive); **v59.31** locant
> selection UX — a locant click shows numbers only (no atom/bond paint, also
> in authoring), a name component with a locant adds the numbering + a green
> companion outline on the locant box (free authoring always; selection/Present
> only when the component and its locant are solved/open), and solving a
> component shows numbering only when the chain/locants are open; **v59.32**
> fixes the companion mapping for split branches and second multiple-bond
> labels (`compBranchSub1` → `compNumber2`, `compBondType2` → `compEndNumber`),
> colours the numbering with the locant emphasis (dark `#193F8F` for the
> companion locant, light `#9ac1ed` for the rest), keeps it across selection
> repaints, clears it on deselect under an armed viewer, and links the FG
> suffix to its per-molecule locant (`fSuffixCompanionMode`).
> **Next: schema v3 freeze** — `molecules/schema.json` + samples (incl. the
> synthetic `iupac-2013` record), v3 export, v2→v3 normalizer, Node structural
> validator; then quiz multi-chain verification. Plan:
> `docs/SCHEMA-V3-PLAN.md`.
> **Open for the owner:** confirm the C9 alkene form (`εννεένιο` vs
> `εννεαένιο`); C9+ branch naming gaps (`EN_SUB_GR` has no nonyl,
> `fDescribeCarbonBranches` caps branches at C8). See the dated entries below.
> **Schema freeze plan (resume from home):** `docs/SCHEMA-V3-PLAN.md` — record
> shape, schema.json/samples, v3 export, v2 → v3 normalizer, validator checks,
> open questions.
> **154 molecules** (141 + 6 branched alkanes + 7 Anastasia student molecules, v59.17); every stored form uses one
> frame (heavy 1.17, H 0.78). **Design rule: expanded = condensed + H** — the
> expanded form is derived from the condensed molfile and keeps its heavy atom
> order, coordinates and orientation; it only adds explicit H (O–H/N–H, NH₂
> as two H), drops S-groups and opens nitro as N⁺(–O⁻)(=O). `mainChain_Expanded`
> = `mainChain_Condensed`. Condensed/skeletal keep their school abbreviations;
> X–H bond lines (C–H, O–H, N–H …) are grey like the H labels. Terminal acids
> place both O at ±60° from the chain (O=C–O 120°), aldehydes put the C=O
> collinear (`CCC=O`); ketones stay 90°, esters keep the bridging O. Carbon
> branch backbones are vertical off the horizontal chain (deepest path
> continues straight); 12 molecules were re-laid out for this. Expanded
> C–H/O–H bonds are orthogonal (0/90/180/270), terminal sp groups (C≡N,
> C≡C–H) are linear, and formate H–C=O is linear.
> `core-59` has lossless V2000 I/O (charge/S-group/stereo/counts/trailer
> round-trip) and a charge-aware expanded generator. Data regenerated by
> `tools/muler-harness/normalize-2d.js` (`2d-upgrade-report.json`), contact
> sheets by `tools/muler-harness/contact-sheet.js`.
> Verified: all 422 stored molfiles round-trip byte-identically; audit 147
> molecules / 0 issues (0 condensed↔expanded orientation or atom/coordinate
> mismatches); `probe-final`, `probe-coverage56`, `probe-fg-quiz`,
> `probe-compact-main`, `probe-explain-all`, `probe-scenario-quiz` green;
> visual pass on the owner-reported flipped molecules, the 5 relayouts, the
> 22 +H and 6 new molecules. Fork rebased on **v58.51** (`.scQuizPrompt`
> wrapper) and the orchid quiz CSS; v59 asset refs bumped to `?v=59.15`.
> v59.02 removes the «Κανόνες Ονοματολογίας» bullet from the grouping selector
> (rule mode/data/`?grouping=rule` kept). v59.03 links the header and footer
> MolWave lockup to `index.html` (`homeLink`: Αρχική σελίδα / Home) and syncs
> the current-tree docs (README, plan banners). v59.04 makes quiz steps
> settings-only: author free-mode solves never edit a step or seed Present;
> every capable tag toggles; legacy `preSolved` is ignored. v59.05 switches the
> 2D/3D selection highlight from cyan to the orchid quiz accent (2D fill
> `--orchidLight`, 3D fill `--orchidDefault`, hover ring/bond and numbers
> `--orchidDark`, 2D numbers outlined in white); the JSME palette slot and JSmol
> colour derive from the same constants. Verified with `probe-final`,
> `probe-coverage56` and `probe-compact-main` (all green). v59.06 previews a
> step when its collapsed row opens (row click or expand button, same path as
> Go; closing/editing does not re-apply), uses the presentation-line icon on
> the authoring handle (40px), and trims the condensed/expanded bond hover at
> the label boxes (skeletal/3D unchanged). Verified with
> `probe-scenario-quiz`, `probe-final` and `probe-coverage56` (all green).
> v59.07 makes the mobile authoring handle content-sized and icon-only
> (56px floor) while the pinned panel caps at 100vw (unpinned reserves the
> 40px handle); measured at 360/390/430px with no horizontal overflow.
> v59.08 centers the portrait menu header controls, hides the Menu text and
> keeps the authoring pick checkbox beside the hamburger (away from the
> scenario tab). v59.09 moves portrait authoring to an in-flow accordion
> above the footer (title starts collapsed; tab/close hidden), hides the dev
> notice outside New/Edit drafts, caps the mobile menu list at 210px, and
> auto-collapses the menu during molecule drafts (state restored on exit).
> Verified with `probe-scenario-quiz` and `probe-final` (both green) plus
> mobile checks at 360/390/430px. v59.10 converts the 2D/3D control rows to
> native radios/checkboxes plus a native 3D style select (28px rows) and the
> menu grouping to a native radio group; IDs/classes remain for probe and
> scenario compatibility. v59.11 turns both viewer pickers into icon
> dropdowns: 3D style in the 3D tool cluster (`visBall`/`visSpace`/`visSticks`)
> and 2D representation in the 2D tool cluster (`viewCondensed`/`viewExpanded`/
> `viewSkeletal`), with icon+label radio menus opening above the tools,
> EN/GR labels and keyboard/Escape/click-outside. The 3D menu drives `vis3D`
> (`fSyncStyle3DUI()`); the 2D menu keeps the existing `.mode2DOption`
> radios (probe/scenario hooks) and `fSyncMode2DUI()` mirrors the trigger.
> `condensedZigZag` shows the skeletal icon. The CHₙ toggle is now an icon tool
> in the 2D cluster, left of the representation picker, hidden unless skeletal
> is active and using the condensed icon. The 3D hydrogens and atom-symbols
> checkboxes are now icon-only toggles in the 3D tool cluster, styled
> like the rotate button (`hydrogens3D` / `atomSymbols`, native checkbox
> semantics/aria kept); state is colour-only (unchecked light blue, checked
> dark blue, no background; hover-only very-light-blue fill); the rotate
> toggle uses the same colour-only model;
> `fSyncToolToggleUI()` re-asserts
> both on boot so form restoration cannot leave atom symbols unchecked.
> The empty `#radio2DMode`/`#controls3D` bars are gone: the tool clusters are
> overlays inside `#jsmeNomeclatureDIV` and the new `#view3DHost` wrapper;
> `#viewerSplit` adds a 1px light-blue rule only when both viewers are visible
> (inner host corners square while shown). Jmol's canvas is confined to its
> own stacking context so it cannot intercept overlay clicks; probe selectors moved to
> `#view2DTools .mode2DOption`. Verified: `probe-final`, `probe-mode-quiz`,
> `probe-quiz` + `probe-scenario-quiz` green; headless 1280/768/360 plus
> host/menu geometry and hydrogens/atom/CHₙ toggle/focus/visibility checks.
> v59.12 keeps the 3D sticks labels visible: the atom spheres stay
> translucent (labels sit on the sphere surface, not inside the wireframe
> tube) and bonds stay opaque; the style is applied inside the load script
> after `spt/init-3-59.spt`, and the veil is re-asserted after every atom/bond
> color reset (clear highlights, pick paint/clear, branch/chain/FG/multi-bond/
> single-bond highlights). Verified by `node --check` and an owner visual pass
> in sticks mode (molecule switch, picking on/off, highlights); no probes run.
> Post-v59.14 tweaks raise the sticks sphere surface to 70 %, the 3D label font
> to 24, and give the open settings panel `z-index:120` (unversioned commits).
> v59.13 makes the 2D/3D divider draggable: session-only ratio, 0.5 default,
> ghost drag, keyboard reset/adjust, hidden in Present and for a lone viewer;
> verified at 1280px.
> v59.14 builds 3D atom labels at zoom 100 and restores the camera; load calls
> use the new molecule's own framing so it never inherits the previous zoom.
> Verified live: ethane 150 → butane 50, and label toggles preserve 150.
> v59.15 keeps the authoring page title empty: Exit clears `#pageTitle` (the
> non-present `fScenarioFillStepPanel()` branch no longer restores `appTitle`),
> so the MolWave header stays the only heading and `#pageTitle:empty` hides the
> node again; Present step titles are unchanged. Verified headless
> (empty → Present title → empty, no page errors).
> v59.16 localizes the draggable divider's aria label (EN “Resize viewers”),
> lowers the split grab lane below the 2D tools (`z-index:50`), and makes
> draft 3D previews use the draft SDF's init fit instead of `selectedMol`'s
> framing; stale title/boot comments corrected. Verified: `probe-final` and
> `probe-scenario-quiz` green; EN/GR divider label and z-order checked.
> **Docs (2026-11-24, docs-only, no code):** closed-release menu thumbnails are
> precomputed skeletal SVGs rendered at build time from the stored skeletal
> MOLs by the app's own `MuSVG` renderer (no JSME at boot, no SmilesDrawer or
> other renderer dependency; `methane` falls back to formula text). The closed
> educational build is fully precomputed and must stay Drupal-embeddable
> (synchronous scripts, no fetch/scan, `?libs=local`, no PII, URL contract).
> Recorded in `MOLECULE-DATA-ROADMAP.md` (Constraints + Menu index + M7) and
> `TEAM-COLLABORATION-PLAN.md` §6; `LAYERS-PLAN` entry URLs and the
> `PROJECT-PLAN` module header refreshed to v59.
> **Icon/UI backlog:** stage 2 is mostly done — the 3D style + 2D
> representation dropdowns and the hydrogens/atom/CHₙ toggles ship in v59.11.
> Remaining: viewer tool-button icons (2D/3D visibility, rotate/zoom/save) and
> settings-panel native conversion.
> The viewer icons are imported into `ui-icons.js`; other
> `imgs/{view-*,style-*}-*-Sharp.svg` drafts remain owner seeds (gitignored).
> Decisions: equilateral trigonal 3D geometry, spacefill edges overlap the
> centre, one filled path per icon with no strokes, 2D methane/ethane/zigzag
> concepts.
> **Docs resync (2026-11-23, docs-only):** current-tree references were synced
> to v59.10 across README/AGENTS/plans; the EN teacher-guide encoding is
> repaired; the harness README records the v59.04 settings-only quiz contract.
> No code change (v59.11 bumps the asset refs).
> Docs: current index `docs/README.md`; historical material in `docs/archive/`
> (pre-v54 notes split to `docs/archive/SESSION-NOTES-pre-v54.md`).
> Committed: v59.01 (ff2058c) + v59.02 (7e18c65) + v59.03 + v59.04 + v59.05 + v59.06 + v59.07 + v59.08 + v59.09 + v59.10 + v59.11 + v59.12 + v59.13 + v59.14 + v59.15 + v59.16 + v59.17 + v59.18 + v59.19 + v59.20 + v59.21 + v59.22 (9ecd22c) + v59.23 (460a5a2) + v59.24 (4443e2f) + v59.25 (013726c) + v59.29 (de11ad4; includes v59.26–29) + docs handoff (e2f4777) + v59.30–32 (36c4b42) + v59.33–35 (f5b301b) + credits (3822036) + v59.36 (41eb0bf) + v59.37 (d9b6861) + v59.38 (4afb271) + v59.39 (161da15) + v59.40.
> **Working tree (uncommitted, 2026-12-01):** v59.39 (skeletal-with-CHn labels
> keep the C on the atom; plain condensed unchanged). Asset refs are
> `?v=59.39`. Owner verifies; commit pending.
> **Committed in v59.38:** condensed / condensed-zigzag CHn labels on
> vertical bonds keep the C on the bond axis (unshifted JSME x; backplate +40),
> horizontal/diagonal labels stay group-centred. **Committed in v59.36:** the default scenario is
> `scenarios/Το_όνομα_της_κύριας_ανθρακικής_αλυσίδας.scenario.json` (9 steps) and
> the old `Αλκάνια-Αιθάνιο-τεστ` is deleted; docs no longer list the removed
> alkene scenarios. **Committed in v59.35:** the drawer’s chain and locant
> quiz tags are one chain-driven block (`fScenarioQuizAlignChainLocants`): the
> chain tag requires every capable locant, deselecting it frees them all, and
> locant tags are mirrors (a click only toasts “The locant follows the main
> chain”). Stored locant-only sets are repaired upward (drawer render +
> `fScenarioQuizRequiredModes`), so molecule steps have no locant-only
> quizzes. New lang key `quizLocantFollowsChain`. v59.34 makes the bond-type
> companion unsaturation-only (“-αν-” never links); v59.35 resolves the
> companion from the rendered locant box by the bond’s chain locants
> (`fBondLocantCompanion`), covering both the Greek and English slot layouts.
> Next session starts with the schema v3 files, not with the corpus.
>
> **Previous pointer (v58.50):** 2026-11-21 — **v58 is LIVE**
> (`index.html` → `mulermoc-nom-58.html`, `?v=58.50`, review follow-ups +
> student hover/3D fixes + step-row architecture/corners/density + the
> 58.17–58.50 feature/UI batch).
> Scenario quiz contract: steps store their required component set
> (`quiz.modes` + labels; deferred `quiz.types` for menu quizzes), the drawer
> master checkbox owns quiz existence, Update never destroys an authored task,
> Present never auto-arms (it arms only the drawer-chosen `startMode`, else
> shows `.scQuizStartPrompt`) and gates on the stored set, Esc clears picks on
> quiz steps (no longer exits the lesson), forward jumps can't skip a gated
> step, menu steps gate until a molecule is picked. `probe-scenario-quiz.js`
> is green; the full 2D suite was re-run against v58 and is
> green (final/quiz/mode-quiz/explain-all/fg/loc/bond/branch/coverage56/
> smoke56/compact-main/shift/skel-joints; `probe-3d-pick` still owner-side).
> New in 58.17–58.50: three-state comp eye (shown/veiled/removed, 14px icons,
> explain rows follow), draft author fields + split oracle rows, spin switch,
> measured viewer-height clamp, pinned bar/footer fit + merge, step-row
> separators + quiz row last + section titles (Viewers/Naming/Menu/Quiz),
> safer generated draft headers, the quiz component editor (master checkbox,
> binary tags, collapsible list), the locant chain rule, switchable menu quiz
> types, step-independent quiz progress, the pinned-authoring footer below the
> viewport, the hidden presentation footer, the shared viewport tooltip layer,
> the add-step open/reveal behaviour, the two-state viewer-height controls,
> the 3D rotate toolbar button (replaces the bar checkbox), and the explicit
> quiz start component + idle start prompt.
> Owner decision:
> comp eyes stay usable on quiz steps (teacher aid; hiding a required comp
> removes it from the todo set) — revisit if users report.
> Remaining owner-side: the browser Present matrix (quiz editor tags/menu
> types, Esc, revisit, deferred menu arm, non-quiz step after quiz), then
> `probe-3d-pick` on a machine with working 3D and the parked v55 sweeps
> below (overview table both languages, narration voices, menu rail), P3
> blessing of Greek word forms, completion-callback wait spike, energy
> comparison, settings tabs.
> Full record: `docs/CHANGELOG.md` [v58]/[v57],
> `docs/SESSION-NOTES.md` 2026-11-16/17/18/19/20 entries,
> `docs/learning-activities-Plan.md` Stage 0, audit
> `docs/REVIEW-SCENARIO-QUIZ-58.md`, review `docs/REVIEW-V58.md`. Routine on
> the other machine: pull first, hard-reload (Ctrl+Shift+R), then resume from
> `git log --oneline -5` + `git status`. OpenCode sessions stay machine-local.
>
> Previous pointer (2026-11-11): HEAD `b247b98` — v55
> overview toggle relabel (Explain naming) + docs; tree clean. Remaining: browser sweep
> `css/jsme-nick-55.css` `.explainTable` `gap` 4px → 6px. Remaining: browser sweep (overview table both languages + row clicks, EN boxes, narration voices, menu rail, Present round-trips) + P3 blessing of Greek word forms,
> completion-callback wait (spike), energy comparison for true convergence,
> settings tabs (registry groups by row id when needed). Full record:
> `docs/SESSION-NOTES.md` 2026-11-09/10/11 entries + `docs/CHANGELOG.md` [v55] +
> handoff `docs/archive/session-handoffs/SESSION-HANDOFF-2026-11-09-TIERED-3D.md`. Routine on the
> other machine: pull first, hard-reload (Ctrl+Shift+R — `?v=55.0` unchanged),
> then resume from `git log --oneline -5` + `git status`. OpenCode sessions
> stay machine-local.
>
> Previous pointer (2026-11-08): HEAD `v54.42` + pointer — co-editor
> batch reviewed + committed: title-bar Save-all entry (`#saveMolBtn`),
> footer credits polish, OC fetch `verify=0`, OC-mismatch outline disabled
> (`?v=54.42`). Esprima clean, cross-refs verified, no naming-engine changes.
> Tree clean. Remaining: browser 141 sweep (both languages, both variants,
> piece clicks on the 4 fused rows) + P3 blessing of new Greek word forms.
> Routine on the other machine: pull first, then resume from
> `git log --oneline -5` + `git status`. OpenCode sessions stay machine-local.
>
> Previous pointer (2026-11-08, now superseded): HEAD `147f44f` — docs:
> ordering applies to traditional/common names too (§Q).
>
> Previous pointer (2026-11-07, now superseded): HEAD `0886181` — v54
> decorated-branch naming + fail-closed locants (`?v=54.23`).
>
> Previous pointer (2026-11-07, now superseded): HEAD `f781ed7` — v54 Blue Book
> EN audit + Traditional/Systematic toggle (`?v=54.22`).
>
> Previous pointer (2026-11-06, now superseded): HEAD `5d40ebe` — OpenClatura second
> oracle (display rows, verdict badge+glyph, merged verdicts, stale-marker fix),
> `?v=54.16`. Tree clean, pushed. Full record: `docs/archive/session-handoffs/SESSION-HANDOFF-2026-11-05-2D-BONDLENGTHS.md`
> + `docs/SESSION-NOTES.md` 2026-11-05/06 entries.

> **Resume pointer (cross-machine):** last commit `ab590dc` (2026-11-04) —
> v54 draft flow (validated skeletal ladder, depict race fix, canonical SMILES,
> auto-linearize, `?v=54.3`), verified live, tree clean. Routine:
> end-of-day commit + push and update this pointer; on the other machine pull
> first, then resume from the baseline below + `git log --oneline -5` +
> `git status`. OpenCode sessions themselves stay machine-local.

> **Current baseline (2026-11-04): v54 live.** `index.html` →
> `mulermoc-nom-54.html`, 141 `nameExamples` keys plus author customs. Full English version (`?lang=en`, Greek default; per-step scenario language, molecule-carrying switch, grouping-carrying switch with menu-state restore) over the v52 base. New in v54: molecule Edit/New drafts (dedicated edit applet, engine + PubChem preview with GR + predicted EN, per-name correct/wrong/unconfirmed verdicts with PubChem auto-check for EN, freshness state machine), Accept into `custom_*` molecules (same-molecule redraw updates in place, new molecule forks, stored never overwritten) with generated 2D variants (linearized school-condensed, H-expanded, JSME zigzag skeletal) and per-molecule save; inline SDF 3D loading; atom-mapped chain-stepper 3D tracking. v53 adds: 207-string chrome table with build-time translation, slot-transliterated systematic EN names + PubChem/CIR oracle with live verdict tints, oxocarboxylic merge (`κετο-` → systematic `οξο-` with derived locants), ester `-oate` fix, molecule info panel (SMILES + PubChem IUPAC, live-only). v52 base has a unified rich note
> editor: inline WYSIWYG, modal WYSIWYG + HTML source view, staged Apply/Cancel
> with dirty confirm, and lazy legacy-text upgrade. The 2026-10-26 refinement
> adds block lists, per-block font size/alignment, an image sizing dialog, a
> top card that spans the visible app columns, and a rail that stretches to the
> app row. The 2026-10-29 refinement floats Explain as a second sheet under the
> expanded full-name overlay (portal + rect-pinned top, shrink-wrapped and
> centered under the selected component). Main JSME applet stays in depict mode
> (2D highlight pipeline); ORGNL applet stays full-edit for future inputs. It
> retains the v51 safe rich HTML notes, rule-table components, compact icon
> toolbar, Snap-free native `MuSVG` 2D overlay, v50 presentation text rails, and
> persistent naming shell.
> Default scenario `scenarios/Αλκάνια-Αιθάνιο-τεστ.scenario.json`. v51 and earlier
> remain runnable. See `docs/CHANGELOG.md [v52]` and
> `docs/archive/session-handoffs/SESSION-HANDOFF-2026-10-26-RICH-NOTE-EDITOR-V52.md`. The v43 header and
> body below are kept as historical working notes.

> Entries before v54 are archived in
> [archive/SESSION-NOTES-pre-v54.md](archive/SESSION-NOTES-pre-v54.md).

## 2026-11-03/04 — v54 draft flow: validated skeletal ladder + depict race fix (verified live)

* Commits: `d081c88` (shared sandbox engine pass + drawing master switch), `35d791e` (drawing engine + beautifier), `aa6d250` (switch default ON, dead `engineFailed` dropped, guarded Enter, STAGE2 refresh), `ab590dc` (this batch).
* Skeletal ladder is JSME-first (display applet → edit applet on PubChem canonical SMILES) with built-in `fZigzagMol` fallback. Each rung validated at acquisition (`_acceptSkel`: parse + heavy count + non-zero coords + geometry differs from drawing) so a bad rung falls through instead of stranding the ladder; post-ladder validation stays as safety net. Per-rung console receipt (`won …` / `rejected (…)` / `accepted …`, `skelSrc=` in slots line).
* Two parser defects fixed along the way: counts line located by shape (`fMolCountsLine`, JSME uses a 2-line header) and fail-closed parsing (no phantom `C@(0,0)` on truncated reads). Same locator applied to `fMakeAnnotatedSkeletal` + horizontal-equivalent chain check.
* Depict layout race fixed: `fMolDraftDepictSmiles` is async (input once, poll `molFile()` up to 6×120ms until output carries the drawn heavy count); `fMolDraftAccept` async (sole caller is a fire-and-forget `onclick`). Root-caused from a 151-char truncated read + `heavy 9 vs 0` rejections.
* Also in batch: canonical SMILES end-to-end (info panel shows PubChem canonical when available, links + copy follow display), auto-linearize default-on with manual button only when off, drawing master switch, `?v=54.3` cache-busters (mixed old/new files had muddied one debug round — bump busters with every JS change from now on).
* Verified live by owner: `display(canon)` rung wins via read-until-stable (`depict settled`, `skelSrc=display`), builtin fallback intact. Standing rules re-armed: no commit without explicit word; `git status` clean at `ab590dc`.

## 2026-11-05 — v54 2D bond lengths + New/Edit slot contract (working copy, uncommitted)

* Bond vars (`core-54.js`, hardcoded per owner): `MOLGEN_CC_LEN = 1.17` (all heavy–heavy, every slot) + `MOLGEN_CH_LEN = 0.585` (~half C–C); linearizer / zigzag / expanded H top-up read them (was `1.17` / `0.78`). Headless-verified: C–C uniform 1.17 (linear + zigzag), 10 topped-up H all at 0.585. Stored 141 untouched.
* New ignores the 2D radio (full triple generation; heavy skeleton linearized at Accept via the CC var). Edit same-molecule updates only the edited slot in place (history `updated-slot:<variant>`; skeletal still via ladder, never verbatim). Edit-different asks via `fScenarioConfirm` fork dialog (stored source untouched). Draft bar states the contract at entry + preview (same/different hint). New lang keys `draftSlotOnly/draftAllViews/draftSameHint/draftForkHint/draftForkConfirm/draftForkYes`.
* `?v=54.4` cache-busters. `node --check` clean (core/molview/lang), `git diff --check` clean. Browser click-through pending (New Accept geometry, Edit single-slot update, fork dialog, bar hints).

## 2026-11-05 (cont.) — H–H overlap check (CH=0.5 kept; placement, not length, is the residual cause)

* Headless sweep over all 141 regen-expanded MOLs (`fGenExpandedMol` from condensed, current vars): non-vicinal H–H min per molecule. CH=0.5 → worst 0.170 (3 offenders: `isopropyl_4_dimethyl_3_5_heptanol_2`, `ethyl_2_methyl_3_pentanoic_acid`, `ethyl_3_isopropyl_2_dimethyl_4_5_hexanoic_acid`); CH 0.55–0.78 → worst 0.004–0.156, i.e. worse. Stored hand (ChemDraw) layouts clean everywhere (min 0.321). Conclusion: near-coincident H come from largest-free-sector bisection aiming neighbor H into shared pockets on canonical orthogonal-branch layouts — no HLEN in range clears it. Kept CH=0.5 (least-bad worst case + under-half goal). Real fix queued: collision-aware H placement (nudge if within threshold of placed atoms), verifiable with the same harness (`hh-overlap-check.js` / `hh-sweep-check.js` pattern).
* Cache-busters `?v=54.5` (core vars changed again since 54.4).
* Per-mode C–C pixel equalizer planned → built: `fMol2DModeScaleFactor()` (meanAll/meanHeavy of loaded MOL) + `fMol2DModeScale()`/`fApplyMol2DScale()`; display scale writes in `fLoadMol2D`, `fReapplyZoomScale2D` + both scenario apply sites route through it. Headless check under depict model: all expanded cases equalize to 1.40. `?v=54.6`. Browser pixel check pending (per-radio C–C equality, zoom ±, mode switch, Save→Present round-trip).

## 2026-11-05 (cont.) — JSME depict investigation: no fixed-length lever (negative result)

* Question: can depict views follow `MOLGEN_CC_LEN` absolutely (fixed bond length), so condensed shows CC live and expanded keeps stable C–C with short H?
* Checked: official JSME option surface (`JSME_test.html` + Dash reference) exposes only reaction/noquery/oldlook/noatommovebutton/polarnitro/depict + display knobs (area scale = zoom, line width, font size, antialias) — no bond-length/depict-length parameter. Local pinned bundle (`jsme/*.cache.js`) contains no `bondLength`-family identifiers. Web search of docs/issues turned up no depict-length feature.
* Measured behavior (console `lens()` bond tables, custom_decane): stored heavy 0.10 → applet 1.40 (condensed/skeletal), stored mixed (0.10 heavy + 0.585 H) → applet heavy 2.17 — i.e. depict rescales per-view by whole-input properties (mean-normalization fits the 0.51 reading exactly; count/extent dependence visible in the 2.17 reading). Ratios survive, absolutes don't.
* Conclusion: through depict, absolute CC can never show and cross-view C–C pixel equality is unachievable (different mixes normalize differently). Vars remain data-level truth (stored MOLs, exports, edit-canvas template view, skeletal fallback) + live ratio control (expanded H/CC ratio renders exactly). Decision on the CH slider value left to owner (0.5 = shortest H + most expanded inflation; 0.78 = shipped-years look; 1.0 = middle).

## 2026-11-06 — Display compensation + placement + Edit contract hardening (working copy)

* Per-mode C–C pixel equalizer (`fMol2DModeScaleFactor` = meanAll/meanHeavy of loaded MOL; `fApplyMol2DScale` on all display scale writes): expanded views scale down to condensed C–C pixel equality. Headless proof: all expanded cases → 1.40.
* Expanded-only label compensation (`fApplyMol2DFont`, boot base 9, clamp 7–20) + overlay numbering compensation (`fShowNumbering`: 380→380/factor clamp 296–844, stroke + anchors; other modes byte-identical). Set before `readMolFile`, re-asserted per scale write.
* Collision-aware H placement (`MOLGEN_H_MINSEP = 0.4`, largest-gap-first + maximin fallback; clean molecules byte-identical) + symmetric-splay refinement (±δ pairs, both stay near ideal sectors). Sweep: all CH 0.5–0.78 clear 0.4 (0.5 → 0.404, zero sub-0.25).
* Edit contract: New radio-free full generation; Edit-same updates only its slot (`updated-slot`); Edit-different forks via confirm; **fork ⇒ full generation** (outcome-based `isFork`, `drawnVariant` ignored); Edit skips auto-tidy (customs survive verbatim); stray-H guard at Edit-expanded Accept (H32 class, 1.75× min-H reference; 0/141 stored flagged). 8 new lang keys. Owner applet-option edits kept (minus `depictaction`/`canonize`/`autonumber`; atom order no longer canonicalized).
* Cache-busters `?v=54.12`. `node --check` + `git diff --check` clean throughout; headless geometry/overlap/equalizer proofs green. Browser click-through pending (owner).

## 2026-11-06 (cont.) — OpenClatura second oracle: display (Ph1), verdict (Ph2), merge (v54 working copy)

* `fFetchIUPAC_OC` (`iupac-54.js`, `/name?smiles=` + `format=json`, parser verified live incl. 422 shape; single attempt, fail-soft, no bulk). Rule-built systematic EN speaks where record-lookup goes mute (amber novels); OPSIN round-trip status carried per answer. Convention mismatch (PIN vs school retained/implied-locant) is by design — display only, P3 decides.
* Phase 1: "IUPAC (OpenClatura)" rows (OPSIN shown only when unmatched) in molecule info (select-time `fLogMolSelectWithOC`, entry-cached, guarded repaint) + draft preview (post-PubChem, canonical-first; amber drafts finally named); persisted as `openclaturaEN`/`openclaturaOpsin` on customs. 4 lang keys.
* Phase 2: `fMatchENvsOC` + `fMatchEngineEN_OC` + `fValidateENAgainstOC` (headless-verified); live `OC` badge + outline (`verdict-oc-*`, EN-only, composes with PubChem fills); read-only ✓/✕/? draft glyph; `[EN-CHECK-OC]` logs. REVIEW §O stubbed pending throttled live run.
* Merged display verdicts (owner choice): either oracle agreeing keeps panel untinted; draft auto-check OR with `enAutoSource`; PubChem-row glyph; green OC badge dropped. Batch tables stay per-oracle; GR untouched.
* Stale-marker fix: each completion hook recomputes both markers (build-time red cleared on OC arrival; OC tip re-asserted on PubChem repaint). Found via `2-isopropoxy-2-methylpropane` (OC emits the retained school form, `matched`).
* Cache-busters `?v=54.16`. `node --check` clean throughout; headless comparator truth tables green. Browser click-through pending (owner).

## 2026-11-09 (cont.) — wait window, STOP saga, further rounds, save-dialog removal (v55 working copy)

All `*55*`-only (`molview-55.js` + `lang-55.js` + `scenario-55.css`); naming engine untouched. Statics: braces balanced everywhere (JS parens +2 is the pre-existing naive-counter artifact, base-identical); no `node` here so no `--check`; owner browser-verified each step live.

* Minimizing status on the auto path (handoff open item 1): tier-3 local entry sets `molDraftStatus` → `draftMinimizing`, restored to `Preview: ‹name›` (+ same/different hint) after the tier resolves; manual path already had it.
* Blocking wait window (`#molDraftMinWait`, scenario-confirm skin): flat 3D first, Cancel aborts via `_submitId` bump (stale continuation guard-fails), ESC closes, backdrop deliberately does NOT cancel (a stray click aborted a run — fixed); live `(Ns)` countdown from a page-side interval (zero applet traffic). Closes on resolve/miss/Draw/teardown/Present.
* Wait budget scaled by system (`fMolDraftMinWaitSecs`: 10 s ≤ 30 heavies, +1 s/heavy above, cap 120 s); relax sleep + both window call sites + fire log share it.
* `minimize STOP` (`fMolDraftMinStopEngine`) on Cancel-abort, Draw, teardown. Prophylactic STOP at both run entries was added then reverted same day: sending STOP to the idle applet breaks the following inline load (deterministic `load-verify heavy=0` on the 18-heavy diacid that verified `heavy=18` via direct-Prepare split test) — noted at both sites.
* Save dialog removed (owner: redundant with Accept): manual stores best-effort directly; dialog code + `#molDraftMinOK` CSS + `draftMinSave3D` key deleted. Accept stays the author gate, provenance stays labeled.
* Steps: `MOLMIN_STEPS` (fresh/auto, gated ≥ 0.05 Å) + `MOLMIN_FURTHER_STEPS = 100` (further from last minimized geometry, no gate — any valid candidate banks; miss keeps previous with renamed `draftMinFurtherMiss` "no valid result" toast, never a convergence claim). Verdict logs carry numeric `disp=`. Further rounds reload the stored SDF deterministically first (zap + inline load + echo verify with length logging) instead of trusting live applet state (that trust produced the false `heavy=0` miss that started this thread).
* Re-optimize entry: `draftMinMore` (+100) button on `jsmol-min` previews; guard admits fresh + unminimized-retry + further, still blocks PubChem/remote.
* Root-caused from console mid-session: the minimize command had been blanked to `" "` by an uncommitted worktree edit (bit-identical 2557-char read-backs, `unmoved — rejected` both FFs, small molecule included) — restored to `select all; minimize steps N`. Owner in-tree tuning kept as-is (steps 500 via `MOLMIN_STEPS`, global `minimizationCriterion 0.005` in `spt/init-3.spt`, green `.viewerFullBtn`).
* Standing rule re-confirmed the hard way: any mid-run applet poll risks interrupting the in-flight minimize; the only legal mid-run applet script is the halt command — and even that only when a run is actually in flight.

## 2026-11-09 (cont.) — settings cleanup + i18n rebuild (v55 working copy)

* `#customMolSetting` row deleted (title-bar `#saveMolBtn` is the single save-all entry); `acceptKept` toast reworded to point at it. No dedicated CSS existed.
* `#atomSymbolsCheck` moved back to `#controls3D` (after hydrogens); id-based handlers/sync untouched. Bar label translates via the value-matched bar list.
* Settings labels are `data-lang`-keyed with one generic loop; positional map + autoLinearize id-block deleted. This also fixes the pre-existing EN rotation (map shifted from the autoLinearize row onward — confirmed live when `#atomColorModeRow` showed "3D atom symbols:").
* `MULER_VIEWER_SETTINGS` + `fSyncViewerSettingsUI()` (molview): panel-open and scenario-apply sync through one loop; DOM-truth checkboxes keep direct paths. No DOM rebuild — all bindings survive. Tabs hook: group by row id later.
* EN fixes found live: data-lang loop used `(root || document)` in a rootless function (ReferenceError swallowed → loop dead) and wrote `firstChild` (indentation whitespace) — now `document` + first non-empty text node (span-safe). `atomSymbolsBar` key (`Σύμβολα ατόμων` / `Atom Symbols`); orphan `atomSymbols3D` retired. The bar-text/colon mismatch that started this thread (`'Σύμβολα ατόμων:'` key vs `'Σύμβολα ατόμων'` text) is now impossible by construction.

## 2026-11-10 — drift fixes + present viewerCol hide (v55 working copy)

All `*55*`-only (`molview-55.js` + `scenario-55.js` + docs); naming engine untouched. `node --check` clean on both JS files.

* Drift fix: `MOLMIN_FURTHER_STEPS` 200 → 100 to match commit msg / CHANGELOG / `draftMinMore` "+100"; `MOLMIN_STEPS` stays 500 (console-proven `minimize steps 500` convergence). Docs corrected from stale "steps 300" / `minimizationCriterion 0.01` to tree truth 500 / `0.005` (`CHANGELOG.md`, this file's 2026-11-09 entry).
* PubChem tier validates heavy count: `fMolDraftFetchSDF3DTiered` passes `expectHeavy` (was `0`, skipping the check); same guard on the legacy direct-PubChem fallback in `fMolDraftSubmit`. `expectHeavy=0` still skips as before.
* Present hides `#viewerCol` when both viewers off: `fScenarioChrome` adds `fScenarioHide("viewerCol", present && !show2D && !show3D)` (flex-recenter like `menuCol`); authoring (`present=false`) untouched. `fScenarioRestoreChrome` ids add `viewerCol` so Exit / authoring Go restores it. Text span/height + `fResizeViewers` already tolerate hidden cols (offsetParent skip / zero-width early-return).

## 2026-11-10 (cont.) — step drawer button groups (v55 working copy)

All `scenario-55.js` + `lang-55.js`; naming engine untouched. `node --check` clean on both files.

* Drawer `showRow` split into `.scShowRow.scStepViewersSettings` (2D/3D `show.controls`, viewer-off disable unchanged) + `.scShowRow.scStepNameSettings` (master `show.naming` first, then `nameSettings`/`nameClick`/`nameEye`); `.scMenuGroupsRow` untouched. Existing `.scShowRow` flex/tooltip/disabled CSS reused, no new rules.
* New master `showNaming` key ("Εμφάνιση ονομασίας" / "Show naming"), default checked (absent/legacy = true via `fScenarioDefaults`); off disables the 3 naming children (`disabled` + `.disabled`, values kept so re-check restores ticks); `nameEye` keeps its molecule-gate. Present already hides the naming container on `show.naming===false`.
* `fScenarioUpdateStep` preserves `show.naming`; capture already defaults `naming:true`. No schema bump (additive boolean).

## 2026-11-10 (cont.) — naming master hides analysisCol (v55 working copy)

* `show.naming===false` in Present now hides `analysisCol` wholesale (`fScenarioApplyNamingChrome`, alongside the existing `nameAnalysisContainer` hide); authoring early-returns untouched. `fScenarioRestoreChrome` ids add `analysisCol` so Exit / authoring Go restores it. Naming-off also hides rules (same column) — turn naming on if a step needs `#ruleTheoryContainer`.
* In-tree owner CSS kept as-is: `.mu-note .note-embed` flex-column centered (`css/mulermoc-nom-scenario-55.css`), `.mu-note .note-embed > div:first-child` max-width 400px.

## 2026-11-10 (cont.) — present content max, conditional (v55 working copy)

* Shared Present max 900px applies only to narrow cases: `fScenarioChrome` toggles `.present-wide-viewer` on `#pageContainer` when Present shows a viewer and menu is off or naming is off; CSS lifts `#viewerCol` 620px → 900px only then (`#pageContainer.presenting.present-wide-viewer #viewerCol`), text `max-width` stays 100%.
* `fScenarioSyncStepTextWidth` clamps spans ≤900px to a centered 900px card and keeps wide multi-column spans at full measured width (text == columns as before); all-columns-hidden sets a centered 900px card instead of clearing to full width. Viewer-only steps keep viewer and text at the same 900px.

## 2026-11-10 (cont.) — single-column 900px + drawer collapse/tooltips + dev-banner hide (v55 working copy)

* Single-column Present max refined: `fScenarioChrome` counts visible Present columns and toggles `present-single-menu/viewer/analysis` (+ `present-wide-viewer` kept as the viewer-only alias); CSS gives any lone column `width:100%; max-width:900px; flex:0 1 900px` centered. Multi-column steps keep base widths; text clamp unchanged (narrow → 900px, wide → full span).
* Present hides the dev banner: `#pageContainer.presenting #devNotice{display:none !important}` (whole bar incl. close; authoring untouched; viewer budget already skips hidden banners).
* Step rows collapse (accordion): `.srow` renders `collapsed` with `.srowHead` (grip/number/title/buttons + `.scCollapse` toggle pinned absolute left of delete) + `.srowBody` (note/viewers/naming/groups); minimize/maximize icons added to `ui-icons.js` from `imgs/`; expanding a row collapses siblings; head-space/row-padding click and title focus-in expand (buttons/inputs/grip excluded); `Update` re-opens its row. No schema change (live-only).
* Collapse animation: `.srowBody` `max-height .28s` + `opacity .22s` with delayed `visibility`; expanded bodies use `overflow:visible` so inner bubbles aren't clipped; `prefers-reduced-motion` disables it.
* Drawer tooltips: srow head edge anchoring (Go/Present left, Up/Down/Collapse/delete right, Update/Dupe centered, last-row flips above) and `width:max-content` with caps so short hints hug content (`auto` + `anywhere` had collapsed to letter-wide stacks).

## 2026-11-10 (cont.) — v55 review fixes (code + docs sweep, v55 working copy)

* Code review (base `bfa9ce0`, `node --check` clean on all four JS files) found 2 majors, fixed: Draw during a manual minimize now invalidates the in-flight run (`_submitId` bump + `_minimizing` clear in `fMolDraftBackToEdit` — was submit-only, so the stale continuation painted); Present entry aborts any in-flight minimize (`fMolDraftMinWaitAbort` + STOP + close in `fScenarioPresentBegin` — the wait window/engine stranded into Present before).
* Minors fixed: tier-3 outer catch closes the wait window; `fMolDraftLocal3DRelaxFF` comment now says scaled budget; `fScenarioRestoreChrome` clears the five `present-single-*`/`present-wide-viewer` classes (a future restore-without-chrome path would strand the 900px cap); drawer render syncs naming checkboxes display-only (no `show.naming` write on render — pristine/legacy imports stay clean, Update still preserves it).
* i18n: drawer tooltips + Update toast localized (`collapseStep`, `showNamingTip`, `nameSettingsTip`, `nameClickTip`, `nameEyeTip`, `molOnlyNaming` keys; viewer-needs + Updated-step toasts via `fMulerPre`). Remaining hardcoded toasts elsewhere (`Save at least one step first`, Present-failure) predate v55 and stay as-is.
* Docs sweep: README/`PROJECT-PLAN(-GR)`/`LAYERS-PLAN` baselines moved v52 → v55 (141 molecules, `*-55.js` file refs); `LAYERS-PLAN` lang + Phase-5 EN items marked shipped in v53; didactic plan schema notes cover `show.naming`, whole-column hiding, single-column 900px caps, drawer accordion, and the true Update-preserve list; CHANGELOG [v55] verified line-by-line against code.

## 2026-11-10 (cont.) — sticky hidden components across menu browsing (v55 working copy)

* `fInitProps` no longer wipes `window.nameHiddenComps`: hiding follows the author across molecule switches (menu steps in Present/authoring + main-app browsing hide the same slot ids everywhere; unknown ids ignored, one eye-click restores). Fresh starts reset explicitly: cold boot (`[]`) and draft New entry (Edit keeps the live set — same template). Step contract unchanged: scenario apply overwrites with the stored set, Present entry/exit stash + restore, Save/Update/Accept capture the live set. No schema change.

## 2026-11-10 (cont.) — draft 3D status helper + EN narration fixes (v55 working copy)

* `fMolDraftSDF3DStatusHTML(d)` replaces the two copy-pasted tiered-3D blocks in `fMolDraftRenderPreview` (the no-3D fallback carried a literal `</div>` in its string and never closed the first row); tier-2 comments corrected to `write MOL`-only read-back. Owner scenario-drawer CSS polish accepted as-is.
* `fWireENTTS` no longer hijacks `#narrateAnalysisToggle` in EN (it spoke the whole name and killed the flag flip via `stopPropagation`) — `#readNameBtn` only; EN scrape skips `.comp-hidden`; toggle tooltip via `narrateOn`/`narrateOff`.
* Component-click explanations speak English in EN mode (`fSpeakMuler`/Zira when `lang==en`, `fSpeakGreek` otherwise); same guard on the `#readNameBtn` fallback. No English voice installed on the machine is the only unfixable case (then the Greek voice reads EN text) — verified owner machine has 4× en-US voices, so all paths are app-side.

## 2026-11-10 (cont.) — EN box segmentation + tint retirement (v55 working copy)

* Diene euphony vowel rides the stem (`[penta] [-1,3-]`, GR convention) with a vowel-guard; `yn`/`en` regain terminal `e` before locant-led di/tri-suffixes (`…-5-yne-2,7-dione`, mono `2-one`/`1-ol` untouched — propargyl pattern safe); `comp9loc` splits post-`stripLoc` digit-led suffixes (`2,7-dione` → `[-2,7-][dione]`); fusion loop looks past `comp9loc`; `engineEN` applies the same `infix2` fusion (boxes == engine, `[EN-CHECK]` green). 14-case fusion + 6-case split matrix simulated headless, all green.
* Systematic-substituent mint tint retired (`.sysDiff` rule commented out, tooltips kept). Open: diene+mono-suffix `diyne-1-ol` vs `diyn-1-ol` (no dataset molecule exercises it — needs a chemistry call before touching `:323`).

## 2026-11-10 (cont.) — viewer height bound + scroll stability (v55 working copy)

* `fViewerHeights2D3D` clamps every emitted height to its viewer width (width/height ≥ 1 everywhere: auto, stored caps, Full); `fStableViewportH()` caches `innerHeight` (refresh on width change or >120px deltas) so mobile URL-bar slides stop recomputing heights mid-scroll and ping-ponging the column observer; settings panel `70vh` fallback + `70svh` override.

## 2026-11-10 (cont.) — collapsible menuCol + width share (v55 working copy)

* ☰ icon first in the menu title (template-owned, survives rebuilds; `scPickToggle` keeps absolute-left, collapse absolute-right, title centered); `#menuToggle` + `fToggleMenu` retired (two mechanisms would desync); `#menuCol.collapsed` = 40px rail (icon + vertical-rl MENU, portrait: full-width bar) persisted in `localStorage`, stashed/expanded/restored across Present; freed 190px split viewer +80 (cap 700) / naming +110 (width 460, 350 floor untouched), row total conserved, animated with reduced-motion guard; toggle language (darkBlue expanded) + darkEarth hover per title-bar convention; pick toggle truly hidden in rail via 3-id selector (specificity tie with later scenario stylesheet was the bug); collapse button added to all six shared tooltip lists (its bubble never rendered before).

## 2026-11-10 (cont.) — explain-all overview table (v55 working copy)

* `Επισκόπηση`/`Overview` toggle in the naming toolbar (list icon, `.active` language, live-only flag like eye-edit, never stored in steps): one row per visible name box with its explanation, GR + EN + sys variants uniformly, hidden comps skipped, `none` modes skipped.
* Box id→mode switch extracted to global `fNameAnalysisModeForBoxId` (single source for clicks + table; click path verified equivalent incl. `numberingFlag=false` default); per-mode scrape drives `fExplainNameComp` with paints suppressed (quiet guards in `fHighlightFG/FG3D`, `fShowAnalysisNumbering`, `fColorFragmentBonds3D`, `fShowRule`; mode flags + rule-panel visibility restored; synchronous loop, no flash).
* Row clicks delegate to the box click (identical highlight/select/narration incl. draft + hidden guards) then repaint from a keyed cache (molecule + lang + hidden + variants + box signature) — no rebuild per click; full rebuilds funnel through the `fShowNameAnalysis` tail hook (select/eye/variant). Toggle-off restores the single explanation with highlight repaint.
* Owner styling accepted (full-length flat rows, divider chips, selected stem connector off). Toggle-button tooltip bubble never rendered (missing shared skin-list entry) — added to all six lists. Quiz-mode hook noted in code (`QUIZ-FUTURE`), not implemented; no read-all button per owner call.

## 2026-11-11 — console silence (v55 working copy)

* All 109 active `console.*` calls across the five v55 JS modules commented out, none deleted (owner request): standalone statements via `//` line comments (incl. multi-line + ASI-style `")` endings in core), mid-line calls via `/* … */` so surrounding `try`/`catch`/`return`/`if`/`for` survive (verified: skeletal `[C]`-echo + parser guards keep their `return null`).
* Caught by `node --check`: three unbraced bodies where the console call *was* the body — `if (_skelSrc) console.log` (molview) and `for (…slice(0,20)) console.log` ×2 (name-en) — gained `{}` so no following line is swallowed (the `if` case was a hard syntax error, the `for` cases would have silently re-bodied the loop onto the next line).
* Gated `fMulerDebugLog` (`window.MULER_DEBUG`) untouched — debug path still available; restore any call by uncommenting. `node --check` clean on all five files. Pre-existing owner working-tree tweak left alone: `css/jsme-nick-55.css` `.explainTable` `gap: 4px` → `6px` (unstaged, not mine).

## 2026-11-11 — overview scrape paints nothing (v55 working copy)

* Toggling `Επισκόπηση`/`Overview` on left the last scraped row's highlight on the 2D/3D viewers with no box selected: `fNameExplainTableBuild` scrapes every row through `fExplainNameComp` with `__mulerExplainQuiet` set, but `fHighlightAtomChain`, `fHighlightAtomChain3D`, `fHighLightMainChain`, `fHighLightMainChainBonds` ignored the flag (plus the `esterEster` direct `fJSmolScript` bond loop) — `compCarbonsCount` alone triggers it on nearly every molecule.
* Fix: same quiet early-return in all four functions + site guard on the ester loop; pre-toggle viewer state now stays, toggle-off repaint unchanged. `node --check` clean.

## 2026-11-11 — overview toggle relabel (owner working copy, committed as-is)

* `explainAll` tooltip/label `Επισκόπηση`→`Εξήγηση ονομασίας`, `Overview`→`Explain naming` (`lang-55.js` key + `teaching-55.js` fallback tip); no behavior change. No syntax check needed (string-only edit); verified via `git diff` (2 lines).

## 2026-11-11 — overview scrape, second leak family (v55 working copy)

* Bond painters also ignored the quiet flag — `fHighlightMultiBonds[3D]` (every αν/εν/ιν row) and `fHighlightSingleBondsCC[3D]` (ester-acid rows) — so alkenes/alkynes/esters still highlighted with nothing selected after the first fix. Same quiet early-return in all four; full audit of the `fExplainNameComp` body confirms no other paint path remains. `node --check` clean.

## 2026-11-11 — sticky component selection (v55 working copy)

* Selecting a component keeps it selected across molecule switches when the new molecule has the same component: `fInitProps` no longer resets `nameAnalysisMode`, so the existing mode→box restore in `fShowNameAnalysis` fires on select (falls back to `"none"` when the box is absent/hidden). Explicit reset added in `fDeselectMol`.
* Scenario safety: apply seeds the step's stored mode before `fSelectMol`, so steps never inherit the author's live selection; the stored-highlight replay drops a pre-restored `.selected` first so the triggered click can't toggle OFF (clicking a selected box deselects) and always repaints both viewers. `node --check` clean on molview + scenario.

## 2026-11-11 — draft 3D PubChem tier via JSmol `load :` (v55 working tree)

* `$SMILES` resolves via NCI/CADD Cactus (generates 3D, not a PubChem lookup), so tier-1 is now `fMolDraftPubChem3DFromJSmol` (`load ":cid:"` preferred when the PUG hit carries a CID, else `load ":smiles:"` canonical-first) — applet proxy-routed, no page CORS. Page-side PUG fetch stays as tier-1b fallback (applet-dead/proxy-blocked/headless); `$SMILES` stays tier-2 (Cactus), local minimize unchanged.
* Shared zap→load→`write MOL` core factored into `fMolDraftJSmolLoadAndReadBack` (both remote tiers); `MULER_SKIP_REMOTE3D` now skips all three network tiers; provenance split `pubchem-jsmol`/`pubchem-fetch` (legacy `pubchem` still renders generic); labels/toasts say Cactus. `node --check` clean; live dual-mode (`?libs=`) + novel-SMILES verification pending.

## 2026-11-11 — collapsed rail expands on title click (v55 working tree)

* Clicking the collapsed rail's `.panelTitle` expands via `fMenuCollapseSet(false)` — expand-only; button `stopPropagation` + target guard against double-toggle; `cursor: pointer` on the collapsed title. Keyboard stays on the button alone (owner choice). Verified live in headless Chrome (rail expands, no errors).

## 2026-11-11 — tooltip audit + fixes (v55 working tree, headless Chrome)

* New scratch harness (outside the repo): Playwright driving installed Chrome over a local no-cache server; `audit.js` reconstructs every bubble from authored CSS rules + canvas-measured text and checks containment in all `overflow` ancestors + viewport (GR/EN × 1500/1100px, drawer open, row expanded, align menu + big-note modal open, collapsed rail) — 0 spills on the final tree.
* Revived dead tooltips (attribute set, zero skin selectors): `.draftVBtn`, `.ruleTheoryToggleBtn`, `#devNoticeClose`, `#scScrollLeft/Right`, `.scLangBadge` added to all six shared tooltip lists; `.scenarioAuthor` input tooltip dropped instead (inputs cannot render `::before/::after`; `setTip` call + orphaned lang key retired).
* Clip fixes, all re-verified to zero: `devNoticeClose`/`scPin`/`scCloseBar` right-anchored; `scDragHandle` left-anchored; `scUpdate`/`scDupe` into the right-anchored head group; `sshow` row-relative (`.scShowRow` positioned, `max-width: 100%`); collapsed `menuCollapseBtn` per-state geometry + rail overflow lifted while collapsed; modal first-button left-anchored. Braces balanced, `git diff --check` clean. Open: `scScroll` pinned scrolled state, Present-mode bubbles.

## 2026-11-11 — bond-atoms default on + chain-mode row hidden (v55 working tree)

* `#bondAtomsCheck` ships `selectedCheck`; step-capture/stash fallbacks + new-step template `styleHighlight.bondAtoms` flipped to `true` (legacy steps keep stored `false`). Verified live (`fShowBondAtoms() === true`).
* `#radioChainMode` commented out of settings (restore note inline); engine `data` path, step capture/apply, sync and lang key kept; default stays algorithmic. Verified live (row absent, sync safe, zero page errors).
* Included as-is: parallel owner tweaks — `<title>` → `Ονοματολογία Οργανικών Ενώσεων`, auto-linearize label → `Αυτόματη γραμμικοποίηση νέων μορίων:` (HTML + GR/EN), `.scLangBadge` `position: absolute !important`.

## 2026-11-12 — v56 fork + selection-mode button (v56 working tree)

* Forked v56 from committed v55 (`mulermoc-nom-56.html` + `js/*-56.js` + `css/*-56.css` + `data_56.js`, `?v=56.0`; `index.html` stays on v55, v55 files untouched). Only the new HTML wires versions — no functional `55` refs inside JS/CSS. Pre-fork, v55 got its own commit (italic sec-/tert- + explainChip + ROADMAP.md).
* Selection entry (phase 1A UI only, no click capture yet): `MuLERIcons.selectAtoms` (mouse-click SVG, shared registry additive); `#selectAtomsBtn` left of Edit; `fToggleAtomSelect` owns `window.MulerUserSelection.active` + crosshair cursor (owner picked pointer, implemented crosshair per recommendation — one-word change to revert); gated by new default-on "Allow selections" checkbox (uncheck-while-active exits mode; no mid-draft checkbox guard); dimmed without molecule; `draftLocked` block; hidden in Present. Lang keys `selectAtoms`/`allowSelect` + setTip.
* Verified: `node --check` clean (molview/teaching/lang/icons-56), harness (order, icon, toggle on/off, checkbox gating incl. active-exit, EN tooltip, zero page errors), screenshots of active state. Click capture + selection contents = phase 1B next.

## 2026-11-12 — v56 phase 1B: 2D click selection (RESUME HERE)

* Implemented + verified headless: hit testing on `#jsmeNomeclatureSVG` (armed-only, draft/Present/no-molecule guards), atoms via order maps, bonds via `svgBondList` ranges + topological vertex fallback for implicit C; H is its own pick in expanded; condensed CHn selects the heavy atom (+group record); compacted labels select the whole fragment; separate translucent cyan overlay (`#mulerSelectLayerSvg`) so component highlights never clobber; repaint hook at end of `fMulerSelectRepaint`; Esc/empty-canvas clear. `node --check` clean, zero page errors. Committed as part of the v56 batch below.
* NEXT (planned, not implemented — see conversation): in-SVG halos *under* content instead of the translucent overlay: insert halo path/polygon/circle (never rect/text/line/`g`) right after the JSME white bg rect; add a 2-line `mulerSelHalo` skip guard to the compacted-geometry circle loops; delete overlay creation + transform mirroring; verify with the headless matrix + a non-interference assertion + screenshots. Rationale + full design in session history.
* DONE 2026-11-12 (working tree, uncommitted): halos are now opaque-cyan `<path data-muler-sel>` inserted right after the white bg rect (paths only, so order maps / bond groups / circle scans / logo strip stay blind); sibling overlay + transform mirroring deleted; `data-muler-sel` guards added to both circle loops; `fMulerSelectClearLayer` clears halo paths. `node` unavailable here — verify with `node --check` + harness matrix on the browser machine before commit.
* REWORKED 2026-11-12 (working tree, uncommitted — owner: path halos showed cyan rim + white inside): selection paints through the native JSME background channel instead — palette slot 2 → cyan, boot-time wrapper merges component (slot 9) + selection per channel, component-wins, install verified + self-healing. `node` unavailable here — same browser-machine verification before commit (plus overlap → green, clear-keeps-selection).
* REWORKED 2026-11-12 (working tree, uncommitted — owner: condensed COOH/CHO picks showed detached cyan blobs at hidden atoms): selection push paint-filters condensed-skipped atoms (anchor only paints; state keeps full members for 1C) + fill-restricted circle twin of the near-text collector in the compaction cleanup. Same browser-machine verification (condensed acid/aldehyde/cyanide/nitro × fragment pick, no blobs, anchor label cyan).
* REWORKED 2026-11-12 (working tree, uncommitted — owner: picks still shifted a full label): dumps proved the rect map off by one (bg rect deleted by the near-text cleanup every render, `rectIdx = 1` then eats the first label). Anchors now prefer text centers; collector skips index 0. Verify: scripted center-picks identity, real clicks, rect census, green-vs-number spot-check, `node --check`, screenshots.
* REWORKED 2026-11-12 (working tree, uncommitted — owner: skeletal FG heteroatoms highlight carbons): skeletal has no per-carbon texts so order maps can never align there — heteroatom anchors now resolve geometrically via bond-endpoint proximity (greedy, element-letter tiebreak), carbons stay topological. C-side multi-line bond ends adopted the nearby resolved joint's atom (free-atom rule had given them to the far atom: skeletal C=O clicks gave O). Verify: skeletal O/C-joint/C-side-end/bond picks, `node --check`, screenshots.
* NEW 2026-11-12 (working tree, uncommitted — owner request: hover preview): rAF-throttled mousemove reuses the click pick path and paints a stroke-only cyan ring (`#mulerHoverRing`, DOM overlay, never the applet channel) around the hovered atom/fragment label, skeletal vertex circle, or bond; per-render geometry cache; armed-mode only. Skin: `MULER_HOVER_SW` 55→30, `MULER_HOVER_BOND_W` 180→110, `stroke-opacity` 0.55 on rings. Verify: ring on label/bond, no ring on empty canvas, `node --check`, screenshots.
* NEW 2026-11-12 (working tree, uncommitted — 1C quiz v1, main chain): box click while armed sets `MulerQuizTarget` (prompt instead of highlight); live compare with exact/subset/wrong/disjoint verdicts (wrong reported by count, no red paint per owner), exact replays classic green path. Accepts any tied pool chain (auto-adopt via stepper path when not live; adopted-only in data mode) and either direction of symmetric chains (orienter-indifference oracle). Direction enforced otherwise (C1-first; asymmetric reversed full match → `direction` verdict). Probe `probe-quiz.js`. Verify: exact/subset/wrong/disjoint/direction/alternative-chain × 3 modes, green reward, unarmed-click regression, `node --check`, screenshots.
* NEW 2026-11-12 (working tree, uncommitted — sequence badges + order validation): pick-order numbers below each selected label (`mulerSelNum*`, white text + cyan halo, skipped by highlight scraping like numbering badges); exact-set walks must be bonded end to end (fragment-internal pairs exempt — one click asserts no internal order), else new `order` verdict naming the break by pick numbers. Either traversal direction greens; C1-first numbering direction is a follow-up. Verify: badges on atom/fragment/vertex/skeletal, scrambled full pick → order verdict, `node --check`, screenshots.
* REWORKED 2026-11-12 (working tree, uncommitted — quiz exposed paint/state divergence: plain clicks accumulated cyan while selection replaced, because JSME bg sets accumulate). Plain clicks now toggle membership (additive, JSmol-style; shift identical; kinds stay exclusive); Push is reset-first per channel so highlight always equals selection. Mode hygiene: arming select clears all highlights + deselects components; disarming clears selection paint + arrays; exact quiz match clears the pick so green stands alone.
* READY TO COMMIT 2026-11-12 (v56 selection + quiz batch): cyan channel selection, reset-first exact paint, hover preview, pick accuracy (order maps, bond groups, bg protection, skeletal hetero anchors, joint adoption), quiz v1 with sequence badges, order + direction validation, pool-wide multi-chain acceptance with auto-adopt, symmetric-direction acceptance. Owner live-tested selection + hover + quiz basics in browser; formal `node --check` + harness matrix still pending on the browser machine.
* Included as-is: parallel owner tweaks — `selectAtomsBtn` 20px icon, cursor back to `crosshair` (live-tested choice), `spt/init-3.spt` picking/measurement off; plus `#jsmeNomeclatureSVG` anchoring for the hover overlay. `index.html` stays on v55. Owner live-tested selection + hover in browser; formal `node --check` + harness matrix still pending on the browser machine.
* Home continuation: harness lives at `tools/muler-harness` in this repo (moved from Temp) — `node server.js 8901`, then run the probe scripts; standard verify = `node --check` on touched files + headless matrix.

## 2026-11-13 — v56 main-chain compacted-carbon picks

* Owner rule: only when selection is about the main chain, and only for carbon-anchored compacted labels, the whole label resolves to the anchor carbon. Free selection keeps the whole fragment; `NO2`/future NOx/SOx stay fragments. `MULER_SELECT_PURPOSE_BY_TARGET` maps `compCarbonsCount` → `mainChain`.
* `fMulerSelectCompacted` now carries `box` (text+tagged backplate), `atomBox` (`getExtentOfChar` anchor glyph), and `symbol`. The compaction tags the resized group backplate with `data-muler-compact-rect`; these tags are ignored by atom/rect order maps.
* Pick: main-chain + carbon → `{kind:'atom', compactAnchor:true, compactAtomBox}`; everything else → existing fragment. Free `COOH` still selects `C+O+O`; main-chain `COOH` selects C only. Arming a main-chain target collapses an existing carbon fragment to its anchor; NOx/SOx are untouched.
* Paint: carbon-only state restores the group backplate to white, hides the anchor ellipse, and inserts a rounded `path[data-muler-compact-sel]` behind the C glyph only (path keeps order maps/highlight scraping blind). Group picks keep the native whole-label cyan. For carbon-only picks, hover and the sequence badge use the carbon glyph box; free fragment picks keep the whole-label hover/badge geometry.
* Verified headless (`probe-compact-main.js`): free `COOH` `[4,5,6]` full cyan → target armed normalizes `[4]`; whole label click = atom 4 with C-only path/white backplate; re-click clears; hover width 285 vs 900 label; C1-first completion = exact green; `HCOOH` atom 1 immediate exact; `CN` atom 2 + methyl exact; `NO2` remains a multi-atom fragment; zero page errors. `node --check` clean.
* Review hardening (2026-11-13, same working tree): free selection uses `textBox` (glyph run) while only a main-chain target uses the backplate union — the wider backplate no longer steals free picks. The paint pass marks the backplate it whitened (`data-muler-compact-white`) so it repaints from state even when no fresh render followed the clear, while a green component backplate still wins; Present is guarded like the badges. Path + ellipse hide no longer require a tagged backplate, and the ellipse hide is ownership-guarded by the backing rect. Probe adds the free backplate edge, clear/marker restore and methanal.
* Harness verified on the browser machine (2026-11-13, `playwright-core` installed under Temp so the repo stays clean; `node tools/muler-harness/server.js 8901`): `probe-compact-main.js` passes with zero failures and zero page errors — free `[4,5,6]` vs armed `[4]`, white backplate + marker, one glyph-sized path (w 207 vs 900 label), ellipse hidden, badge under the glyph, free backplate edge not a fragment, clear drops path + marker, methanal path, `HCOOH`/`CN`/`NO2` cases, exact green. Regression matrix still green: `probe-frag2`, `probe-quiz`, `probe-shift`, `probe-pick7` (no actions), `probe-smoke56` — all exit 0 with zero page errors.

## 2026-11-13 — v56 skeletal vertex joints (aldehyde carbonyl picks)

* Owner report: in skeletal mode, clicking the carbonyl carbon of an aldehyde selects the oxygen (acids/ketones were already fixed). Reproduced with real clicks: propanal offset C=O line end (4975,2446) → atom 4 (O); butanal (5239,2821) → O; ethanal's true carbonyl joint → the methyl carbon while the methyl end resolved to the C–C bond.
* Root cause: `fMulerSelectVertices` clusters line endpoints at 40 SVG units, but the representative (longest) line of a multi-line bond ends ~60 units off the true joint. At an aldehyde carbonyl carbon only ONE single bond is drawn (C–C; the aldehyde H is implicit), so the true joint is a degree-1 vertex. `fMulerSelectVertexAtoms` then falls back to the greedy "first free endpoint" rule, which gave the offset C=O end the oxygen; the joint-adoption pass could not help because it requires a multi-bond target (`verts[u].bonds.length >= 2`). Ketones/acids have two or more drawn single bonds at the carbonyl carbon, so that pass covers them — exactly why only aldehydes remained broken.
* Fix: `fMulerSelectVertices` now merges each offset multi-line end (degree-1 vertex on a multi-line bond) into the nearest vertex carrying a different bond within `MULER_SELECT_JOINT_EPS` (150), keeping the joint's coordinates and skipping candidates that already carry that bond (excludes the bond's opposite end and degenerate short bonds). Joint atoms then resolve through the existing common-atom rule; the far end gets its own atom via the free-atom rule. All modes (same geometry); the joint-adoption pass stays as a safety net and its comment was updated. Net effect: propanal/butanal/pentanal/propynal carbon → C; ethanal joint → carbonyl C and methyl end → methyl; methanal unchanged (no second bond); ketones/acids/ester assignments identical; also normalizes the same offset pattern on propene/butene_2/pentyn_4_one_2/propenoic_acid.
* Verified headless: new `probe-skel-joints.js` (16 molecules: ethanal/propanal/butanal/pentanal/propynal, propanone/butanone/pentanone_2, butanoic/propenoic acid, methyl methanoate, propene/butene_2, ethyne, ethanenitrile, nitroethane) — per molecule: every vertex pick is an endpoint of all its bonds (A=0), no unmerged multi-line offset end remains (B=0), every carbonyl carbon's incident-bond line endpoints (the exact old failure spot, plus a quarter-point along each line) pick the carbon (C=0); zero page errors. Direct clicks at the old hotspots now select the carbon: propanal (4975,2446)→3, butanal (5239,2821)→1, pentanal (5564,2820)→5, ethanal joint (4620,2497)→1 and methyl end (3970,2873)→3. Regression matrix still green: `probe-smoke56`, `probe-frag2`, `probe-quiz`, `probe-compact-main`, `probe-shift`, plus `probe-pick7` condensed actions and skeletal `ethanal` vertices (O end → O, joint → C, methyl end → methyl, empty clears).

## 2026-11-13 — v56 quiz verdicts final-only

* Owner rule: while selecting, do not print that atoms are outside the main chain, nor how many chain atoms are picked — only the final verdict. `direction`/`order` stay as final feedback because they only fire when the picked set already equals the target set.
* `fMulerQuizRefresh`: `subset`/`wrong`/`disjoint`/`empty` now hide the verdict line (`fMulerQuizVerdict("clear")`); `exact` unchanged; `direction`/`order` still render.
* `fMulerQuizPrompt`: keeps the instruction on `nameAnalysisExplain` but hides the neutral verdict line instead of writing `quizEmpty`.
* `fMulerQuizVerdict` untouched as a renderer (all kinds kept for future FG/branch quiz targets); a comment records the final-only schedule.
* Verified headless (`probe-quiz.js` rewritten with assertions, `?lang=en`): ethane arm = prompt only + hidden verdict, first pick silent, second pick = success line; 2-methylpentane branch atom (outside the chain) stays silent and keeps the quiz armed; full reverse = "wrong direction"; scrambled complete set = "wrong order". Zero failures/page errors. Regression matrix green: `probe-compact-main`, `probe-smoke56`, `probe-frag2`.

## 2026-11-13 — v56 selection mode owns the viewer (2D style switches)

* Owner rule: switching the 2D style while selecting must not leave a name-component highlight in the viewer; the user selects and only a correct verdict paints green. Keep the quiz armed across the switch.
* Root cause: the mode handler runs `fLoadMol2D()` + `fShowNameAnalysis()`, whose tail calls `fExplainNameComp()`; `nameAnalysisMode` was still the quiz mode, so the classic component highlight was replayed. `fMulerSelectPushState` also disarmed the quiz on any render-key change (molecule **or** 2D mode), so the intended "pick in the new style, then verdict" flow could not work.
* Fix: (a) `fExplainNameComp` returns early while `fMulerSelectActive()` unless `window.__mulerQuizReward` is set; the exact branch of `fMulerQuizRefresh` sets that one-shot flag around its `fExplainNameComp()` call and clears it, so the green is reward-only. (b) `fMulerSelectPushState` tracks `sel.molName`: a 2D-style change drops the selection contents but keeps `window.MulerQuizTarget` and re-asserts `fMulerQuizPrompt()` (instruction, hidden verdict); only a molecule change calls `fMulerQuizDisarm()`. The comp5 box keeps its `.selected` class (name panel, not the viewer).
* Verified headless: new `probe-mode-quiz.js` — condensed→expanded→skeletal→condensed with the quiz armed: 0 green shapes at each step, target `compCarbonsCount`, prompt "Select the main chain.", verdict hidden, selection empty, comp5 selected; picking the 4 chain atoms in the restored condensed style → success line + green; post-exact style switch → 0 green; select mode off → classic comp5 click paints green and survives a style switch. Zero failures/page errors. Regression matrix green: `probe-quiz`, `probe-compact-main`, `probe-smoke56`, `probe-frag2`, `probe-shift`.

## 2026-11-13 — v56 explain-all overview in selection mode

* Owner bug: opening/closing `nameExplainAllBtn` nested `explainTable` inside every `explainCell`; the table also failed to open at all in selection mode (it only appeared after the carbon-count box was armed, and every cell repeated "Select the main chain.").
* Root cause: the overview build sets `__mulerExplainQuiet`, sets `nameAnalysisMode` per component, calls `fExplainNameComp()` and scrapes `#nameAnalysisExplain.innerHTML`. The selection-mode viewer guard (previous entry) returned before writing the explanation, so the scrape picked up the quiz prompt, and on re-open the previous table markup itself → nesting. Closing re-called the guarded `fExplainNameComp`, so the table stayed on screen.
* Fix: (a) the `fExplainNameComp` guard also admits `__mulerExplainQuiet` builds — text generation only, since every paint helper already no-ops on that flag; (b) `fNameExplainTableBuild` rejects scraped HTML containing `explainTable` (defensive); (c) the `#nameExplainAllBtn` close branch in teaching-56 restores `fMulerQuizPrompt()` when a target is armed, otherwise clears the panel; (d) arming a quiz box and an exact verdict repaint the cached table when `nameExplainAll` is on, so the panel does not flip to the single explanation.
* Palette follow-up: the working tree moved the selection color to `#6ddcbe`, but the fill tests only matched the hex form while JSME emits `rgb(109,220,190)`; `fMulerSelectIsSelectionFill` and the compaction circle cleanup now use `fMulerFillMatches` (derives hex + rgb from `MULER_SELECT_CYAN`, legacy `#22d3ee` kept), restoring the C-only compact paint path and ellipse hide under the new palette. `probe-compact-main.js` derives the expected fill from `MULER_SELECT_CYAN` instead of hardcoding cyan. Owner badge tweak kept as-is: sequence-badge glyphs are selection-color text with a black halo.
* Verified headless: new `probe-explain-all.js` — no quiz, 3× open/close: 1 table / 3 rows / 0 nested, per-component cells, 0 green, close clears the panel; quiz armed: target survives, close restores "Select the main chain."; style switch with the table open: clean rebuild + target kept; exact with the table open: success + green + table stays, close empties. Zero failures/page errors. Re-ran `probe-compact-main` (green under `#6ddcbe`), `probe-mode-quiz`, `probe-quiz`, `probe-smoke56`, `probe-frag2` — all green.

## 2026-11-15 — v57 fork + 3D picking (v57 working tree)

* Forked v57 from v56 (`mulermoc-nom-57.html` + `js/*-57.js` + `css/*-57.css` + `data_57.js` + `spt/init-3-57.spt` + `zz-test-core57.html`, `?v=57.0`; `ui-icons.js` shared, `index.html` stays on v56). Carries the working-tree `init-3-56.spt` halo tweak (`color selectionHalos [x7ddfff]`, green commented out) into `init-3-57.spt`; v56 files otherwise untouched. No chemistry changes.
* Spike (owner-run, closed): pickCallback fires for atoms + bonds with `set bondPicking true`; `show picked` empty; drag-rotate silent; bond picks read-only. No `SELECT BOND` mode in this build (verified in `j2s/JV/ActionManager.js` pickingModeNames + `j2s/JS/ScriptEval.js` `cmdSetPicking`).
* Implemented in `molview-57.js`: `window.__mulerPickCb` (guarded, `#N` parse, bond gate mirrors 2D atoms-only ignore, H→parent mirror + quiz fold), bidirectional mirror-at-toggle via cached heavy map (`fMulerHeavyMapCached`, same cache discipline as `fTranslateChain2D3D`), `fMulerSelectPush3D` (cyan full-rebuild, empty no-op, off/Present skip), `fMulerSelectClear3DPaint`, picking scope sync on arm/disarm + both `fLoadMol3D` scripts, 2D-toggle mirror tails, Repaint/Clear/Esc/PushState-drop hooks. Quiz compare untouched (reads 2D mirror).
* Static verification only: brace/paren/bracket skew identical to `molview-56.js` (naive-strip artifacts equal); no `node` on this machine. Browser run pending on the browser machine: 3D pick atom/bond/empty, Shift/Esc, rotate-drag silence, SDF-unchanged, cross-viewer toggle symmetry, quiz exact/direction/order from 3D picks, full harness regression + `zz-test-core57.html`.
* Known v1 gaps (documented in code): 3D empty-canvas emits no callback (no clear from 3D background); 3D H→2D-H identity best-effort (parent fallback); Present exit does not restore 3D cyan until next selection event; unmappable atoms stay 3D-only.

## 2026-11-15 (cont.) — v57 3D callback signature fix (v57 working tree)

* Owner console test: `__mulerPickCb` installed (function), but 3D clicks left `MulerUserSelection` empty; wrapper logged `PICK FIRED "jmolAppletNomeclature"` — the applet name, not pick data.
* Root cause (verified in bundled sources): the page function is applied to the PICK data array (`j2s/JU/GenericApplet.js doSendCallback`), i.e. `(htmlName, strInfo, atomIndex, map)` (`j2s/JV/StatusManager.js` PICK payload, `data[0] = htmlName` overwrite). The handler parsed arg0 for `#N`, found none, silently returned. Each atom click fires twice (bitset echo with index -1 via `setAtomsPicked`, then the authoritative 0-based index via the `atomOrPointPicked` tail in `j2s/JV/ActionManager.js`).
* Fix in `molview-57.js`: handler reads `arguments[2]` (0-based → +1 atomno), ignores index -1 (exactly-once per click), atom-only path kept (H→parent mirror, quiz fold, toggle, refresh, repaint); `#N` parser deleted. Armed picking script drops `set bondPicking true`: mode-0 `bondPicked` swallows bond clicks silently, while without it they resolve to the nearest atom (Viewer.js `getBondsPickable` gate) — bond quizzes solvable via endpoint atoms in 3D v1.
* `node --check` clean on all 9 v57 JS files (`node.exe` v26.13.1 via Windows path); skew identical to v56. Browser re-test pending: atom click → cyan + state, re-click clears, mid-bond → endpoint atom or silent (report which), SDF unchanged, quiz exact from 3D atoms, full regression.

## 2026-11-15 (cont.) — v57 3D background-click clear (v57 working tree)

* Owner request: 2D empty click deselects, 3D empty clicks kept the selection (JSmol is silent on empty background — `atomOrPointPicked(-1)` returns early, no callback). Chose press/release tracking over double-click (consistent with 2D, no fast-picking misfire risk, no new gesture).
* Implemented in `molview-57.js`: `fMulerSelectBind3DClear` (bound once next to `fMulerSelectBindOnce`; capture-phase `mousedown`/`mouseup` on `document`, container-checked against `#nomeclature3D`) — release with < 6px travel, left button, fresh press (< 2s), no intervening pick → 2D empty-canvas clear path (Clear + refresh + repaint). `__mulerPickCb` sets `__muler3DPickSeen` on every genuine pick; a 250ms grace timer covers capture-vs-applet ordering, so atom picks and rotates never clear. Same armed/draft/Present/molecule guards.
* Static verification only (skew identical to v56). Browser check pending: empty-space click clears (2D mirror too), rotate-drag never clears, tiny-jitter atom click keeps the pick, Esc unchanged.

## 2026-11-15 (cont.) — v57 3D→2D paint fix (v57 working tree)

* Owner console diagnosis: after a 3D click `atoms2D=[1], atoms3D=[3]` (ethanol, condensed; map ok, fixed file loaded) — mirror worked, 2D stayed dark. Manual `fUpdateSVG()` lit the 2D atom cyan: bg props alone don't redraw the labels.
* Fix in `molview-57.js`: `__mulerPickCb` tail now calls `fUpdateSVG()` after repaint (mirrors the 2D paths; 3D cyan stands since `fUpdateSVG` only re-pushes 2D). Static check clean (skew identical to v56). Browser re-test pending.

## 2026-11-15 (cont.) — v57 3D bond picking via -3 payload (v57 working tree)

* Owner console test settled doc-vs-code: with `set bondPicking true` a mid-bond click fires `PICK("jmolAppletNomeclature", "[\"bond\",\"3 1 C2 #2 -- C3 #3 1.51...\",...]", "-3", "{...index=2...}")`; with the flag off it is silent. The doc was right — the reporting path bypasses mode-0 `bondPicked` (found at `corejmol.js:29041`: `setStatusAtomPicked(-3, '["bond",...`, map)`); index -3 is a constant bond marker, identity head = 1-based bond position, `#N` pair = endpoints, map carries the 0-based index.
* Implemented in `molview-57.js`: armed script re-adds `set bondPicking true`; `__mulerPickCb` dispatches on the index (`>= 0` atom, `-1` echo ignored, `-3` bond with JSON-parse + bondList3D cross-validation + map/endpoint fallbacks); bond branch mirrors into `bonds2D` (atoms-only quiz gate restored) with kinds-exclusive toggle; 2D→3D bond mirror already existed.
* Deselect reworked to double silent-tap (same file): single silent releases only record time+pos (bond-vs-background unknowable), a second within ~450ms/~8px clears via the 2D empty-canvas path; any genuine pick breaks the chain; empty selection never fires (Esc-guard parity) — ends the spurious `select all` console echoes on silent taps.
* `node --check` clean on all 9 v57 JS files (`node.exe` v26.13.1 via Windows path); skew identical to v56. Browser re-test pending: bond click → `bonds3D` + mirrored `bonds2D` + cyan both viewers, re-click clears, atoms-only quiz ignores bond clicks, bond quiz exact via 3D bond line, atom picks unaffected by the flag, double-tap clears, single tap quiet, SDF unchanged, full regression.

## 2026-11-15 (cont.) — v57 toggle-empty + double-tap fixes (v57 working tree)

* Owner reports: (1) re-click clears only 2D, 3D stays cyan; (2) double-tap empty does nothing.
* (1) Root cause: toggle-to-empty leaves 3D paint because `Push3D` no-ops on empty (reward-green protection) and nothing else erased it (also affected the reverse direction: 2D unpick leaving 3D cyan). Fix: new `fMulerSelectClear3DIfEmpty()` called at the end of both toggles (2D `fMulerSelectToggle`, 3D `__mulerPickCb`) before quiz refresh — always safe, since reward green is painted after, by refresh.
* (2) Root cause: `mousedown` cleared the pending grace timer, so any second tap within 250ms ate the first tap's classification — fast double-taps could never register. (Bubble listeners are not an option: JSmol calls `stopPropagation()` in its canvas mouse handlers, verified in `JSmol.min.js`, so capture is mandatory.) Fix: flush-on-mousedown — classification extracted into `fMulerSelect3DSilentSettle(px, py)`; a pending timer is settled immediately on the next press (pick flag final by then), otherwise the grace timer settles it. Single silent taps record only; genuine picks break the chain.
* `node --check` clean on all 9 v57 JS files (`node.exe` v26.13.1 via Windows path); skew identical to v56. Browser re-test pending: re-click in either viewer clears both; 2D unpick clears 3D; fast double-tap empty clears; slow/offset double-tap does nothing; atom double-click = plain double toggle; drag never clears; bond flow + full regression as before.

## 2026-11-15 (cont.) — v57 3D halo re-select (v57 working tree)

* Owner report: picking several 3D atoms left halos on only the last-painted bond pair. Root cause as diagnosed: JSmol halos follow the current selection, and each `select pair; color bond` in the push replaced it. Fix in `fMulerSelectPush3D`: re-select the full picked atom set after the bond loop (one appended command; colors persist per atom/bond). Green path untouched (owner confirms green halos fine).
* `node --check` clean on all 9 v57 JS files (`node.exe` v26.13.1 via Windows path); skew identical to v56. Browser check: pick 3+ atoms spanning a bond → halos on all picked atoms, not just the last pair.

## 2026-11-15 (cont.) — v57 go-live (index → v57)

* `index.html` redirect (meta + script + fallback link) now points to `mulermoc-nom-57.html`; CHANGELOG v57 header flipped to LIVE. v56 files untouched except restoring the working-tree `spt/init-3-56.spt` halo tweak to committed state (the content lives on in `spt/init-3-57.spt`).
* v57 ships fork + 3D picking (pickCallback atom/-3-bond dispatch, 2D↔3D mirror incl. H→parent, cyan full-rebuild push with halo re-select, toggle-empty erase, double-tap deselect, picking scope on arm/disarm/load, quiz unchanged). Browser verification still pending on the browser machine: bond/atom pick matrix, double-tap, quiz exact from 3D, full harness regression + `zz-test-core57.html`.

## 2026-11-15 (cont.) — v57 armed main-chain 3D numbering + settings-guard fix (v57 working tree)

* Owner reports: (1) no chain numbering in 3D while the main-chain quiz is armed (2D shows it); (2) toggling 3D settings checkboxes (hydrogens, atom symbols) during the quiz pops the default 3D numbering back.
* (1) Root cause: `fClearHighlights` wipes 3D echoes (`removeEcho3D`) but never removes the 2D `text[id^=number]` badges, so 2D keeps the aid while 3D goes dark. Fix: all three arm paths (sticky re-arm, box-click arm, chain-first return) now run `numberingFlag = true; fShowAnalysisNumbering(0)` for `compCarbonsCount` after the badge pre-clean — the shared classic numbering both viewers use (badges + echoes, no highlight paint, synchronous so no interval leaks past disarm). `fMulerQuizDisarm` now clears the aid (removeEcho3D + override null + flag false); 2D badges die in the toggle re-render. Exact-reward path untouched (classic repaint sets its own overrides).
* (2) Root cause: `showAtomSymbols3D`/`showHydrogens3D` re-ran `fShowNumbering3D()` on `nameAnalysisMode == "compCarbonsCount"` with no select-mode check. Both call sites now skip while `fMulerSelectActive()` (dropMenu routes through `showAtomSymbols3D`, covered; `rotate3D` paints nothing).
* Static verification only (`node --check` clean via node.exe v26.13.1, skew identical to v56). Browser check pending: arm main-chain quiz with and without a prior unarmed click (no duplicate badges, 3D echoes match 2D order); pick atoms (numbers persist, no green); disarm/molecule-switch (both clean); exact (green + numbers both); armed settings toggles (viewer untouched, prompt/target intact); adopted-chain molecule (both viewers agree); full regression.

## 2026-11-15 (cont.) — v57 pick-sequence numbers in 3D, no auto-numbering while armed (v57 working tree)

* Owner correction: while selecting, no automatic chain locants anywhere — only pick-sequence numbers in cyan, mirroring the 2D `mulerSelNum` badges. Supersedes the arm-time auto-numbering (reverted).
* Implemented in `molview-57.js`: new `fMulerSelectSeq3D` (hooked in `fMulerSelectRepaint` after the 3D push): same gating as the 2D badges (armed main-chain purpose only, non-empty, Present excluded), position = index in `atoms3D` (= 2D pick order), one cyan + one black shadow JSmol echo per picked atom (`mulerSelSeq3D*` ids, same geometry as chain echoes), single self-clearing script per repaint (`set echo off` first — safe, no chain echoes can be live while armed). Explicit echo clears added where state is emptied outside repaint: exact branch (before the reward paints chain echoes), `fMulerSelectClear`, PushState drop, disarm (already had one). Settings-toggle guard from the previous entry kept.
* Static verification only (`node --check` clean via node.exe v26.13.1, skew identical to v56). Browser check pending: arm → no chain numbers anywhere, only prompt; pick atoms in either viewer → matching cyan sequence numbers both sides; deselect a middle pick → both renumber identically; disarm/empty/exact → clean then chain locants + green on exact; armed settings toggles silent; adopted-chain molecule consistent; full regression.

## 2026-11-15 (cont.) — v57 3D sequence-echo deselect fix (v57 working tree)

* Owner report: deselecting a 3D atom leaves its number ("1") on screen. Root cause: `fMulerSelectSeq3D` early-returned on empty picks before the rebuild, so the `set echo off` never ran for toggle-to-empty. Fix: no empty early-return — armed main-chain always rebuilds (`set echo off`, then current picks), so deselecting the last pick actively clears. Safe: no chain echoes can be live while armed (classic path blocked, settings toggles guarded, no arm-time numbering), and the main-chain gate still protects the exact reward (target cleared first).
* Static verification only (`node --check` clean via node.exe v26.13.1, skew identical to v56). Browser check: pick 3 → 1,2,3; deselect middle → 1,2 renumbered, no ghosts; deselect all → clean; 2D-driven deselect mirrors; exact → chain locants only.

## 2026-11-15 (cont.) — v57 3D H folds onto parent when armed (v57 working tree)

* Owner report: in the armed main-chain quiz, tapping an alkyl H in 3D highlighted the H while selecting the parent C — 2D armed picks fold H→parent before the toggle, so state and paint disagreed in 3D.
* Fix in `molview-57.js`: new `fMulerPickTargetHOnParent` (2D H attached to a heavy atom that is itself in the armed target set, mirroring the keep-if-target half of `fMulerQuizHydrogenParent`); armed 3D H picks now fold onto the heavy parent in both state and paint, except target hydroxyl/aldehyde H which stays atomic (also newly selectable from 3D, as in 2D expanded). Free selection unchanged (H stays atomic, H highlight). Did not use JSmol `connected(selected) and _C` at paint time: it cannot distinguish H-parents from C-neighbors of picked carbons and cannot express the target-H exception without quiz state anyway.
* Static verification only (`node --check` clean via node.exe v26.13.1, skew identical to v56). Browser check: armed main-chain on ethanol — alkyl-H tap highlights parent C (exact still reachable); hydroxyl-H tap highlights O with hetero hint; free mode H tap highlights the H; FG alcohol quiz — hydroxyl-H tap selects the H; full regression.

## 2026-11-15 (cont.) — v57 quiz progress tints (v57 working tree)

* Owner request: while select mode is armed, quiz-capable unsolved name components get a `--veryLightEarth` tint (`.quizTodo`); solving one returns it to default white with full classic behavior on click (green highlight, never re-arms) — per-component progress toward quiz variants.
* Implemented: per-molecule solved sets (`window.__mulerQuizSolved`, keyed by `selectedMol`), cleared when select mode toggles off (fresh round); `fMulerQuizIsSolved` / `fMulerQuizMarkSolved` / `fMulerQuizPaintSolved` (tint = quiz-capable via the same resolver as the arm gate + unsolved; hydrocarbon `-io`/atom-less boxes stay default). Arm gate in `fMulerQuizArmForBox` + sticky re-arm fall through to classic for solved modes; chain-first return skips solved stashes; exact marks solved before clearing the target. Paint calls on arm/exact/disarm-toggle, chain-first return, and the `fShowNameAnalysis` tail (covers rebuilds); armed-only (classic browsing untouched).
* Static verification only (`node --check` clean via node.exe v26.13.1, skew identical to v56). Browser check: arm → tints only on quiz-capable boxes; solve → white + classic; out-of-chain branch pick stays hint-only; molecule switch → per-molecule tints; toggle off/on → fresh round; full regression.

## 2026-11-15 (cont.) — v57 solved-box classic paint while armed (v57 working tree)

* Owner report: clicking a solved component while armed fell through to the classic path but painted nothing (dark viewer) — the viewer-owns-viewer guard in `fExplainNameComp` blocks everything while select mode is armed.
* Fix: the guard now admits solved modes (per-molecule `fMulerQuizIsSolved(nameAnalysisMode)`; deselect/"none" and unsolved modes stay quiet). Solved-box clicks get the full classic treatment in both viewers — green highlight, numbering, explanation, narration — as if select mode were off for that box; arming another unsolved component still works. `__mulerQuizReward`, quiet scrapes and replay bypass untouched.
* Static verification only (`node --check` clean via node.exe v26.13.1, skew identical to v56). Browser check: solve chain → comp5 click paints classic green + numbers + explanation, no prompt, no re-arm; arm comp9 → quiz works; solved comp5 click mid-quiz → classic comp5 (ester quiz disarmed); same-box deselect + non-quiz boxes unchanged; full regression.

## 2026-11-15 (cont.) — v57 class-only quiz verdict styling (v57 working tree)

* Owner request: `mulerQuizVerdict` mixed inline styles with classes — now class-only so all visual design lives in CSS.
* `fMulerQuizVerdict` is content-only: kind class + glyph + text. Removed the per-kind `col` assignments (including the dead `col = "var"` on exact, which rendered green only by accident through CSS fallback) and both `el.style` writes; show/hide is the new `mulerQuiz-hidden` class, creation default is hidden (previously an empty white box occupied layout until the first clear). CSS kind colors were seeded to match the previous *rendered* output exactly (live hints stay #333 — the stylesheet's redAlert never actually rendered since inline won), so no visual change; restyle freely under `#mulerQuizVerdict` in `css/jsme-nick-57.css` (marked manual-skinning area).
* Static verification only (`node --check` clean via node.exe v26.13.1, skew identical to v56). Browser check: each verdict kind renders as before (exact green, hetero/wrong red, live hints grey, hidden = no box); probes' hidden-detection (computed style) unaffected; full regression.

## 2026-11-15 (cont.) — v57 H rank mapping via live bond lists (v57 working tree)

* Owner console probe: `atomConnectivityList[H]` is the bare number `0`, never a neighbor array — the connectivity table is built without H rows. That silently broke every H-neighbor lookup (2D H→3D mirror returned -1, target-H check never matched).
* Fix in `molview-57.js`: new `fMulerSelectHRank2D3D` / `fMulerSelectHRank3D2D` (rank = position among the parent's H neighbors in bond-list order, both directions, expanded-only, fail-closed); all three H paths (`fMulerSelectPairFor2D` fallback, `fMulerPickTargetHOnParent`, armed/free 3D pick branches) now read the live per-mode `bondList`/`bondList3D` instead. Free-mode H picks mirror H↔H on both viewers; armed fold and target-H behavior unchanged.
* No `node --check` here (owner verifies manually).

## 2026-11-15 (cont.) — v57 free-select 3D parity: strict paint + condensed/skeletal group completion (v57 working tree)

* Owner tune-up (free mode, also armed): 2D keeps atoms/bonds exclusive but 3D cross-highlighted (two bonded atoms painted the bond, bond picks painted endpoints); condensed/skeletal 3D picks stayed atomic while 2D uses compacted fragments / implicit-H units.
* Fix in `molview-57.js`: (A) `fMulerSelectPush3D` rebuilt strict via new `fMulerSelectPaintSets3D` — atom picks paint atoms only, bond picks paint exactly the picked bonds (bonds-first then atoms, final selection = atoms or none so halos never leak onto bond endpoints). (B) condensed paint completion: fully-selected compacted fragments paint member heavies + internal 3D bonds, every picked heavy paints its 3D H neighbors + C-H bonds (`fMulerSelectH3For`, bond-list scan since connectivity has no H rows); carbon-only anchor picks stay H-only. (C) condensed 3D atom picks delegate via `fMulerSelectCompFor2D` to the same 2D unit (whole fragment, or anchor-only under main-chain carbon rule) through the shared toggle — state, groups, mirror identical by construction. (D/E) skeletal paint completion: picked carbons paint H neighbors + C-H bonds, plus whole-branch expansion (`fMulerSelectBranchGroups3D` from 3D C-C adjacency off `mainChainAtoms3D`) so a branch pick highlights the full alkyl group. Quiz compare untouched (state-based); armed gates (bond ignore, H fold, target-H) run before delegation.
* Known wrinkle for live check: skeletal branch paint shows the whole branch after one pick while the verdict still wants every branch atom — flag if that reads as done-too-early; the fix would be state expansion like (C).
* No `node --check` here (owner verifies manually). Browser check: expanded two bonded atoms → no bond paint, bond pick → no atom halos; condensed COOH/alkyl 3D pick → full group + Hs + internal bonds in 3D, re-click clears both sides; condensed 3D atom inside a group → whole 2D fragment toggles; skeletal branch carbon → whole branch + Hs in 3D, state stays single; armed main-chain compacted 3D pick → anchor only; probe-3d-pick asserts state only (condensed default molecules have no comps).

## 2026-11-16 — v57 reps lock on solved/target-less display (working tree)

* Owner refinement: after a quiz is solved the component works as in non-selection mode — and in that case the reps must not be selectable. Agreed rule: reps accept picks iff select mode is armed AND (no name box selected → free picking, or the selected box has a live quiz target). A selected box with no live target locks the reps: solved components (classic view after exact) and target-less boxes (atom-less hydrocarbon `-ιο`, same classic fallthrough). Locked = total no-op on rep clicks (2D, incl. no empty-canvas clear; 3D pick + double-tap), hover ring off, default cursor. Esc untouched (escape hatch that clears frozen picks); quiz compare, tints, classic paint, solved sets unchanged.
* Fix: new `fMulerSelectRepsLocked()` (`molview-57.js`, active + no draft/Present + no live target + `.nameCompBox.selected` or `nameAnalysisMode !== "none"`); guards added to the 2D click handler, `fMulerHoverTick` (with hover clear), `__mulerPickCb`, and `fMulerSelect3DSilentSettle`; `fMulerSelectPickingScript` reports picking OFF when locked (applet ignores hits); new `fMulerSelectSyncRepsLock()` (cursor `repsLocked` class + change-only picking sync) called from `fMulerSelectRepaint` — every lock transition already flows through repaint (arm, classic box clicks via the `fUpdateSVG` tail, exact via caller tails, toggle, sticky re-arm) — plus directly from the teaching-layer classic box-select, which paints without a repaint. CSS: `#jsmeNomeclatureSVG.selecting.repsLocked` default cursor (`css/jsme-nick-57.css`). Probe `probe-3d-pick.js`: after the ethane chain exact, a 3D pick must leave all four state arrays empty (locked), then deselecting comp5 restores free picking.
* No `node --check` here (owner verifies manually). Browser check: solve chain → 2D/3D clicks dead in both viewers (no halos, no state, default cursor), verdict/explanation intact; click `-ιο`/atom-less box → same lock; arm unsolved → picks live again; deselect solved → free picking; sticky molecule-switch restore on solved → locked; draft/Present unaffected.

## 2026-11-16 — v57 review follow-ups (working tree)

* Implements the review's recommendations except the three live-gated items (branch paint-vs-verdict needs the owner's read; double-fire and H-rank identity need live observation first).
* `molview-57.js`: (1) explicit `fMulerSelectClear3DPaint` on exact after state-empty (before the green reward) and on draft entry; Present entry erases 3D in `fMulerSelectPushState` (repaint restores on exit). (2) Heavy-map cache key is `selectedMol|mode2D` (was molecule-only). (3) Fail-closed 3D picks: armed/free H with an unmappable parent returns (no-op); a 3D bond with no 2D counterpart returns instead of storing 3D-only state. (4) Bond-head validation: payload `#N` endpoints must match a `bondList3D` entry or the pick fails (head-only/map-index picks still adopt). (5) `condensedZigZag` joins the condensed 3D completion family (H/C-H; `fMulerSelectCompacted` stays condensed-only so no-op there). (6) Esc guarded out in draft/Present.
* No `node --check` here (owner verifies manually). Browser check: exact → no cyan ghost under green; draft entry/exit → 3D clean then restored; condensed→skeletal same-molecule switch → mirror identity holds; condensed 3D C-H tap → nothing (no 3D-only bond); zigzag vs condensed same pick → same cyan family; Esc in Present → selection kept.

## 2026-11-16 — probe-3d-pick runs on Firefox too (working tree)

* JSmol needs Firefox on the owner's machine: `probe-3d-pick.js` now takes `MULER_BROWSER=firefox` (Playwright's own `firefox` build via version-matched `playwright install firefox`; branded firefox.exe unsupported — `MULER_FIREFOX` stays unset for the bundled build). Chrome remains the default; sweep/settle/mirror logic untouched. No `node --check` here (owner verifies manually).

## 2026-11-16 — probe-3d-pick Firefox hardening (working tree)

* Owner's Firefox run failed everywhere with the model arriving mid-sweep (`rawlen:1 → full`): the load gate gave up at ~70s but the sweep ran on the dead applet anyway, plus a probe-side arg bug (`(x, y)` received the whole point array → every CANVAS guard failed) and 3s settle misattributing lagged callbacks (`got [1] want [5]`).
* Fix: CANVAS check destructures `([ex, ey])`; load budget ~210s and molecules that never load are skipped, never swept; settle drains to quiescence (3s silent cap, 9s post-activity cap + tail drain); `MULER_BROWSER=firefox` (Playwright's own build; branded unsupported) with `security.fileuri.strict_origin_policy=false` set in-profile; `MULER_HEADED=1` for a watched headed run. No `node --check` here (owner verifies manually).

## 2026-11-16 — probe defaults to vendored JSmol (?libs=local) (working tree)

* Playwright Firefox never loaded a model in 210s while manual Firefox works: the probe used the app's CDN default, so every blank profile re-downloaded the 47MB j2s tree (no cache, maybe no proxy). New `MULER_LIBS` env (default `local` → vendored `JSmol.min.js` + `j2s/` off the harness server; `cdn` for parity runs); app default for real users unchanged. If local still stalls, next step is applet console + `show info` capture, not more budget.

## 2026-11-16 — Stage 2: 2D probes retargeted to v57 (working tree)

* All 15 headless-Chrome 2D probes now open `mulermoc-nom-57.html` (`-56.html` kept only in `probe-compare55-56.js`, which is explicitly cross-version). Harness README/package.json describe the live tree.
* Static triage (4 parallel tracks + verdict-text diff): verdict texts/glyphs byte-identical v56→v57; style asserts are display-only; bond/group/branch/locant/compact/quiz probes need no logic changes (fresh `open()` per section resets per-molecule solved sets; no post-exact canvas picks without reload; solve-then-click blocks use distinct unsolved modes).
* One intended-change fix: `probe-mode-quiz.js:124` now expects the solved classic green after a post-exact style switch (was: must stay clean — predates the solved fallthrough). No `node --check` here (owner verifies manually with the probe runs).

## 2026-11-16 — 2D probe failures triaged: probe bugs, no app changes (working tree)

* Owner run: 11/14 green (all 7 quiz probes, frag2, final, skel-joints, compact-main, coverage56). Two failures, both version-independent probe bugs confirmed in code (v56 behaves identically — pick/toggle/mode-label paths untouched by v57):
* `probe-smoke56`: (1) step 2 opened the bare landing page with no molecule, so `LineGroups` is empty — now opens `?mol=ethene`. (2) The mode switch used a Greek-only regex on an EN page (`probe-final` passes with the same pattern only because it opens the Greek-default page) — now bilingual `/^(expanded|ανεπτυγ)/i`.
* `probe-shift`: ethene condensed has a single bond group, so the fallback anchor click kinds-replaces by design (total stays 1) — now runs on butane (3 C-C groups) to exercise accumulation. Same Greek/EN note applies to `probe-pick7`'s MODE regex, left alone (Greek-default page, works).

## 2026-11-16 — Stage 2 done: 2D suite green on v57 (working tree)

* Owner runs: all 13 automated 2D probes pass on `mulermoc-nom-57.html` (quiz/fg/bond/branch/locant/mode-quiz/explain-all/coverage56/compact-main/skel-joints/shift/final/smoke56/frag2); `probe-pick7` (manual args) and `compare55-56` (cross-version by design) untouched. The two failures found were version-independent probe bugs (smoke56: molecule-less landing + Greek-only mode regex on EN page; shift: single-group ethene kinds-replaces by design → butane) — no app changes. `MULER_LIBS=local` default + `MULER_BROWSER=firefox` + `MULER_HEADED` + skip-dead-molecule hardening landed in `probe-3d-pick.js`; the 3D probe itself stays parked (model never loads under Playwright Firefox; manual matrix is the gate).

## 2026-11-16 — v58 fork for the scenario quiz contract (working tree)

* Serious upgrade → new version per convention: forked v57 → v58 (html + 8 js + data_58 + 2 css + init-3-58.spt + zz-test-core58.html, `?v=58.0` uniform). Surgical ref rename only (`nom-57`/`nick-57`/`data_57`/`init-3-57`/`?v=57.x`/`CORE57`/`-57.js`/`.css`; historical `v56`/`v57` code comments and IUPAC `P-57.1` untouched). `index.html` stays on v57 (live); probes stay on v57 until the flip; no chemistry changes.
* Next: the 9-question audit (step schema, apply path, Present guards, nameClick chain, step-change vs quiz state, solved sets vs steps, capture requirements, drafts, probe surface) → findings note → schema → snapshots → student mode.

## 2026-11-16 — v58 fork + scenario×quiz audit (working tree)

* Forked v57 → v58 (authoring-only; index stays on v57): html + 8 js + data_58 + 2 css + init-3-58.spt + zz-test-core58.html, `?v=58.0`, surgical rename only (historical version comments and IUPAC `P-57.1` untouched). Harness stays on v57 until the flip.
* Audit findings (`docs/REVIEW-SCENARIO-QUIZ-58.md`, 9 questions): steps store the box (`nameAnalysisMode`) but never the task (no target/selection/solved) — applying a mid-quiz step yields the reps-locked display by accident, not contract; 18 Present guards inventoried (entry/picks/arm/hover/paint/Esc all dead); Present box clicks can only classic-select (student mode needs an explicit exception); step-change quizz-determinism is accidental (sticky by luck); solved sets have no step dimension; capture needs target+mode+mol+prompt+selection snapshot; drafts already trump everything; no probe covers Present/scenario-quiz. Recommended schema: `step.quiz` (live task) + `step.quizSnapshot` (worked example) + per-run completion ledger + single-chokepoint student-mode exception.

## 2026-11-16 — Stage B: scenario quiz contract (v58 working tree)

* Schema (additive, validated, fail-soft): `step.quiz {kind, mode, mol, prompt}` + `step.quizSnapshot {mode, atoms, bonds, verdictText, verdictKind}` + `step.allowSkip`. 14 Present-blocked pick/arm/paint/hover/Esc guards now route through `fMulerSelectPresentBlocked()` (student exception when the current step has an unresolved quiz task); chrome/panel guards untouched. Capture via new drawer Quiz button (live task or post-exact worked example, stamps the step's box mode). Present auto-arms the task; worked-example replay paints reward-green + verdict without arming. Ledger per (run, step); gate blocks forward moves (skip allowed); exact marks solved + "continue" toast. Probe `probe-scenario-quiz.js` (capture, gate, auto-arm, solve, skip, replay — 2D only). No `node --check` here (owner verifies manually).

## 2026-11-16 — selection reset on reload/restart (v58 working tree, owner report)

* Owner: solving any name quiz by picking, then reloading the molecule, must reset; same in Present (solved step + restarted presentation deadlocked the gate: ledger fresh but per-molecule solved blocked re-arm, no target, no way forward).
* Fix: menu reselect of the current molecule clears its solved entry (switches keep per-molecule progress; toggle-off still clears all); `fScenarioPresentBegin` clears solved sets alongside the ledger reset. Narrowed after review: NOT in `fSelectMol` (runs on every same-molecule step apply — would wipe mid-run progress/tints). Probe extended: restart re-arms the gated task; reselect clears solved and re-arms.

## 2026-11-16 — consolidated Stage B per owner review (v58 working tree)

* Owner review of Stage B: quiz capture rides Update (no button; armed→set, disarmed→clear-with-toast); numbered badge row gains an `is-quiz` badge under the molecule/menu badge; `requireSolution` checkbox (default on) replaces allowSkip; nameClick forced on + disabled for quiz steps; menu quizzes arm on whatever gets picked (empty task.mol + fSelectMol hook with debounce); fresh attempt per entry (picks + solved cleared on auto-arm); gate keys on live target (no ledger); solved displays fall back to the classic lock (no replay machinery).
* Removed again: Quiz button + wiring/CSS/lang, __mulerLastExact, StudentComplete hook, snapshot validation/replay, run ledger. PresentBegin + menu-reselect clear solved sets (restart/re-take re-arms).
* Probe rewritten: capture via Update, gate, auto-arm, solve, requireSolution opt-out, menu-quiz deferred arm, reselect reset, restart re-arm, solved-display reps lock.

## 2026-11-16 — Stage B hardening (v58 working tree, uncommitted)
* Removed dead `var __mulerStudentArmAt/Key` globals (window-scoped debounce only); fixed stale comments (menu-pick hook, auto-arm note); CHANGELOG hook/count/wording corrected (menu-pick, 15 guards, free).
* Probe: `ensureArmed` toggle-proof arming helper (box selected-state after reload is uncertain); reselect/re-arm phases use it; dropped the nested `armSelectUnused` dup. Drawer requireSolution checkbox now unchecked+disabled on classic steps.
* Not yet verified here (no node/browser in agent env): owner runs `node --check`, probe-scenario-quiz, and the Present matrix before commit.

## 2026-11-16 — just-solved capture (v58 working tree, owner cons)
* Owner cons: requireSolution inactive, nameClick not forced, Present reps dead with no prompts, no quiz badge. Common root: `st.quiz` never stored — the natural flow (arm → solve to verify → Update) captures nothing, because exact clears the target and capture only honored a live one. Silently classic steps → dead Present.
* Fix: exact records `__mulerJustSolved {mode, mol}` (consumed on capture-use; reselect/toggle-off clears it); capture stores from it with a "saved" toast. Mismatch/missing-box auto-arm skips now toast; naming-hidden/menu-deferred stay silent. Drawer Διάδραση row hidden (not locked) on quiz steps.

## 2026-11-16 — menu-only early return + cache-bust (v58 working tree)
* Found by reading: menu-only steps returned before `fScenarioApplyQuiz` — the step-apply path never ran the quiz block for them. Now called in the menu branch too (usually a no-op until the menu-pick hook fires).
* `mulermoc-nom-58.html`: `?v=58.0` → `?v=58.1` on all v58 assets (never bumped since fork; stale-JS doubt removed).

## 2026-11-16 — select-ON capture + post-solve freedom (v58 working tree)
* Owner: whole chain verified live (arm → store → Present auto-arm all read back correctly). New asks: quiz step even with no box clicked (select-ON Add), and post-solve other-comp arming in Present.
* Capture precedence: live target → just-solved → shown comp if resolvable → main-chain default if resolvable → classic. Store toast names the mode.
* Present: `fScenarioStudentTask`/gate are mode-matched (practice targets never gate); `fMulerSelectPresentBlocked` unlocks completed quiz steps (solved mark for loaded mol) — reps pickable, other boxes arm as practice. `RepsLocked` already returns false in Present. Revisit still re-quizzes (auto-arm clears solved).

## 2026-11-16 — menu quiz steps (v58 working tree)
* Owner: select-in-pick-flow dies and Add never stores a menu quiz step. Found: menu-only captures structurally can't carry quizzes (all branches need a loaded mol), and menu-step preview/deselect disarms the live target via fDeselectMol.
* Fix: `__mulerQuizIntent {mode, mol}` recorded on every successful arm (incl. RearmSticky); cleared on toggle-off, explicit box-deselect, reselect, Present entry — preserved across teardown/switches, mol-guarded at use. Menu-only capture with select ON stores `{mode, mol: ""}` from just-solved/intent when that mol is in the subset. Pure-deferred apply clears picks and returns before any box lookup. `?v=58.2`.

## 2026-11-16 — handback: v58 scenario quizzes complete (uncommitted)
* Final contract (all owner-reviewed, arm→store→Present chain verified live by owner): capture precedence live → just-solved → shown-comp → chain-default → classic; deferred menu quizzes via intent; mode-matched task/gate; solved-unlock free exploration; Διάδραση hidden on quiz steps; `?v=58.2`.
* Tree state: 9 modified (`mulermoc-nom-58.html`, `css/mulermoc-nom-scenario-58.css`, `js/mulermoc-nom-{molview,teaching,scenario,lang}-58.js`, `docs/{CHANGELOG,SESSION-NOTES,learning-activities-Plan}.md`) + 1 untracked (`tools/muler-harness/probe-scenario-quiz.js`). v57 files untouched.
* Owner-side before commit: `node --check` all v58 JS + probe, Present matrix (gate, revisit re-quiz, menu deferred arm, post-solve freedom). Then commit; v58 stays authoring-only until the flip (2D suite retarget to `-58.html` only then).

## 2026-11-16 — menu-quiz follow-ups (v58 working tree)
* Owner: select button must stay usable with no molecule (menu building), menu quiz must save then, and each newly picked molecule must arm its own task.
* Fix: `fMolDraftSyncButtons` no longer forces `btnInactive` on the select button in scenario pick mode; menu capture drops the blanket select-ON requirement (records below only ever come from armed quizzes). Switch path reads correct; added failure toasts (mode + molecule) + `__mulerLastQuizError` stash so a stuck switch names itself; probe 6b covers solve-propane → pick-ethane → re-arm → solve. `?v=58.3`.

## 2026-11-16 — deferred quiz for all menu-carrying steps (v58 working tree)
* Owner: mismatch toast ("δείχνει άλλο μόριο") on every non-preloaded pick — quiz pinned the loaded molecule. Fix: all three capture branches store `mol: ""` whenever the capture carries a menu (molecule+menu included); task follows every pick. Fail-closed mismatch kept for menu-less steps. Probe 2e: molecule+menu authoring → deferred quiz → Present arms pinned mol on apply → propane pick re-arms → solve. `?v=58.4`.

## 2026-11-16 — blank slate + persistent solved display (v58 working tree)
* Owner: new molecule preselected chain comp (leak via fShowNameAnalysis restoring stale nameAnalysisMode); solved comp should stay green while browsing.
* Fix (Present deferred menu quizzes only): cross-mol menu picks reset mode/box/paint/verdict/target before load; unsolved picks arm then blank the box/paint (prompt + target live); solved picks show solved display via new fMulerQuizShowSolved (green + explanation, no target). Same-mol re-click = retake; authoring sticky untouched. Probe: blank-slate asserts + 6c solved-display return (display + gate pass). `?v=58.5`.

## 2026-11-16 — free practice + gate v2 (v58 working tree)
* Owner: every unsolved comp selectable+solvable in quiz steps (menu + molecule); solved comps default-highlight.
* Teaching box gate shrunk to re-click-keep; ArmForBox same-box re-click no longer dismisses someone else's live target; classic fallback only disarms with no live target; PresentBlocked unblocks on any live target; gate = task-unsolved-for-relevant-mol AND armed-once-this-visit (`__mulerTaskArmed`, reset per apply, set on task arm incl. manual, cleared per run; fail-open when never armed). Probe phase 9 on methyl_2_propene (practice arm/solve, gate hold, solved-box toggle w/o killing task, task solve, advance). `?v=58.6`.

## 2026-11-16 — exact comp-state save/restore (v58 working tree)
* Owner: menu revisit reselects solved comp + requires re-solve; new molecules inherit preselected chain comp (ghost green from stale comp-arg records surviving fClearHighlights).
* Fix: fClearHighlights resets __mulerCompAtomArg/BondArg; quiz captures force nameAnalysisMode "none" + snapshot authoring solved sets (quiz.preSolved, validated); ApplyQuiz seeds (union) then shows display instead of re-arming; same-mol reselect reset is authoring-only. Probe: 3c stay-solved revisit, phase 10 preSolved capture/restore. `?v=58.7`.

## 2026-11-16 — env note: Node lives on Windows (`node.exe`)
* Agent env has no `node`, but the Windows install is reachable from here: `/mnt/c/Program Files/nodejs/node.exe`. All 9 v58 files (`core/molview/teaching/note/scenario/iupac/lang/name-en-58.js` + `probe-scenario-quiz.js`) pass `node.exe --check`. Use that path for future syntax checks; browser/server runs stay owner-side.

## 2026-11-18 — non-quiz teardown after quiz (v58 working tree, owner report)
* Owner: after a quiz step, the next non-quiz step showed the molecule as quiz (tinted, not white) and stalled — no quiz prompts (correct), no highlighting on comp selection (wrong).
* Root cause: `fScenarioApplyQuiz` returned early on non-quiz steps, leaving `MulerUserSelection.active` + stale `MulerQuizTarget`; `PaintSolved` re-tinted (armed) and `fExplainNameComp` early-returned (viewer owned by selection).
* Fix (`scenario-58.js`): Present non-quiz apply does a light teardown (disarm, picks cleared, select off, `__mulerStudentArming=false`, debounce cleared, 3D cleared, repaint/strip-tints/`UpdateSVG`, classic `Explain`, reps/picking sync). Run progress `__mulerQuizSolved` kept. Authoring preview untouched. `?v=58.8` pending (bumped with the multi-comp batch below).

## 2026-11-18 — multi-comp quiz steps: all `.quizTodo` must solve (v58 working tree, owner request)
* Owner: quiz solution is when every quiz name comp is solved, not only carbon count; pre-solved comps (no `.quizTodo`) behave normal; suggested `.freeComp` marker for default behavior.
* Fix: new `fMulerQuizTodoModes()` (capable − solved − hidden, mirrors paint). Gate/task/unlock/auto-arm all use the todo set: gate passes only when todo empty; `StudentTask` accepts any live todo; auto-arm prefers primary else first todo; full-done shows solved display; `PresentBlocked` unblocks while todos remain (post-solve next-box arm works) and on full-done (free exploration), stays fail-closed on mismatch. `ArmForBox` counts any todo arm toward `__mulerTaskArmed` and starts fresh arms with blank picks. Teaching re-click keep protects the live target. Paint adds `.freeComp` for capable+solved (classic white, marker only) alongside `.quizTodo`. `?v=58.7` → `?v=58.8` on all v58 assets. `node --check` clean (molview/scenario/teaching).

## 2026-11-18 — v58 went live (`index.html` → v58)
* `index.html` redirect (meta + JS `location.replace` + fallback link) now points to `mulermoc-nom-58.html`. CHANGELOG v58 header flipped to LIVE; harness README describes the v58 live tree.
* 2D probe suite retargeted: the 15 probes that hardcoded `mulermoc-nom-57.html` now target `-58.html` (`probe-compare55-56.js` intentionally cross-version; `probe-scenario-quiz.js` already targeted 58). Probes are URL-string-only changes — no assertions touched.
* v57 files untouched/frozen. Owner-side before/after the flip: hard reload, run the 2D suite against v58 (it now exercises the live tree), then the Present matrix (quiz gate all-todo, revisit re-quiz, menu deferred arm, post-solve freedom, non-quiz step after quiz).

## 2026-11-18 — quiz steps hide “Εμφάνιση ονομασίας” (v58 working tree, owner request)
* Owner: in the drawer a quiz step must not offer the naming master — hiding the name in a quiz has no meaning. Decision on hidden components (`.comp-hidden` exempts a comp from the todo set): leave as-is; revisit when activity types land.
* Fix: `_isQuizStep` computed before the naming row; the master label is hidden (also checkbox disabled) and `show.naming` is forced true on render and in `_syncNameRow`. Capture + Update + validate (imported/legacy files coerce silently) + `fScenarioApplyQuiz` (replaces the old “naming off → classic” fallback) all force `naming`/`nameClick` on. Probe asserts hidden + checked + stored on. `?v=58.8` → `?v=58.9`.

## 2026-11-18 — v58.11: review follow-ups (working tree, plan agreed with owner)
* Review lives in `docs/REVIEW-V58.md`. H1 was reframed there: the all-`.quizTodo` completion is the owner's 58.8 decision, so the fix stores the required set with the step instead of reverting to single-mode.
* `quiz.modes` + `quiz.modeLabels` captured from the step's molecule (deferred menu steps stay per-pick); `fMulerQuizTodoModes(required)` filters gate/tint/auto-arm; the drawer quiz row lists the components and carries an explicit Remove button.
* `fScenarioUpdateStep` keeps `old.quiz` when the capture had no quiz signal (no more destroy-on-edit / silent retarget); the old "disarmed Update clears" flow is retired.
* Esc used to **exit the presentation** on a quiz step (prototype `keydown` handler) while molview's student-mode Esc cleared picks — a student pressing Esc to fix a wrong pick dropped out of the lesson. Quiz steps now swallow the presenter exit; passive steps keep it.
* Gate edges: deferred menu steps block forward moves until a molecule is picked (empty todo no longer reads as done); forward jumps clamp to the next step (`fScenarioGo`, hashchange) so a gated step can't be skipped, while cold `?present=1#step=N` links still enter directly via `fScenarioPresentBegin`; the arm debounce is keyed per step and moved after the solved-display branch.
* Robustness: `fMulerQuizTodoModes` returns `null` when the naming panel isn't built (unknown ≠ completed), the Present guard fails closed on its outer catch, todo is computed once per guard, the solved display now repaints tints (`.freeComp` was missing), `preSolved` is scoped to the step's modes and omitted when empty, `quizIntent` is cleared on exit/teardown, unknown modes warn on import, `prompt` is no longer written, `.freeComp`'s empty CSS rule is gone, badge text/tooltip localized. `?v=58.11`.
* Pre-existing 58.8 regression, caught by bisecting `probe-compact-main` (green at the 58.0 fork + 58.7, red from 58.8): "fresh arm starts blank" cleared the selection in authoring too, wiping the fragment→anchor normalization, so a compacted label picked before arming the main-chain quiz left the task armed with no pick (missing badge/ellipse/paint, toggle drift, wrong exact). The reset is now student-mode only; the authoring contract is v56 again. Probe green.
* Probe `probe-scenario-quiz.js` rewritten for the contract (13 sections: capture/set/labels, keep-on-Update, explicit removal, just-solved, select-ON Add, menu pre-pick gate, pinned gate + all-required, requireSolution:false, stored-set narrowing, authored pre-solved restore, jump clamp, reselect reset, reps lock). Green; `probe-quiz`/`probe-final`/`probe-mode-quiz`/`probe-explain-all` re-run green; `node --check` clean.

## 2026-11-18 — student hover + 3D picking on Present quiz steps (`?v=58.12`, owner reports)
* Owner: "hover is not working in 2D quiz-step" and "3D picking worked only in the first quiz-step".
* Hover root cause: `fMulerHoverTick` and its `mousemove` binder kept the pre-student-mode raw `fMulerSelectPresenting()` returns. 58.7 added the student-aware check *below* the tick's raw one, so it was dead code and the ring never ran (the pick/paint internals paint fine — verified). Fix: both sites use `fMulerSelectPresentBlocked()`; authoring/passive/reps-lock behavior unchanged.
* 3D root cause: the applet picking mode is written by the 3D load tail — computed *before* `fScenarioApplyQuiz` arms and while select is off after a non-quiz teardown — and by `fMulerSelectSyncRepsLock` on a lock transition, which cannot happen in Present (reps lock is disabled there). So every Present quiz step kept `picking OFF`; the first step only looked right when it inherited the authoring-loaded model. Fix: `fMulerSelectSync3DPicking` is idempotent (script-string marker) and is called from the repaint tail, `fMulerQuizDisarm`, and the `jmol_isReady` hook; the 3D load writers record the appended tail so a reload can't leave the marker stale. Jmol queues scripts, so the post-arm sync executes after the load's `picking OFF` tail.
* Verified headless: `show picking` = `atom` on quiz steps, `off` on passive, 0 commands on idle repaints; hover ring present on quiz steps and absent on passive. `probe-scenario-quiz` extended with both assertions (plus `probe-quiz`/`probe-mode-quiz`/`probe-final`/`probe-compact-main`/`probe-coverage56` green).

## 2026-11-18 — clearing picks erased the solved 3D green (`?v=58.13`, owner report)
* Owner: clicking empty space in 2D clears the green highlights in 3D in a quiz step, after a component was solved.
* Root cause: 3D selection cyan and the classic green share the atom-color channel. `fMulerSelectClear()` wiped 3D unconditionally while select mode was active, on the (v57) assumption that the green only lives under an armed-but-empty state that never reaches the clear path. In student mode a solved step *is* armed + no target + green, so the empty-canvas clear (and Esc) erased it. 2D kept its component channel, hence the 2D/3D mismatch. Toggle-to-empty (`fMulerSelectClear3DIfEmpty`) had the same gap.
* Fix: `fMulerSelectClear` only wipes when there was 3D pick paint, and after any wipe re-asserts the classic display with the exact-reward opt-in (`fMulerRestoreClassic3D`: no-op with a live target, no live component paint, or no selected box/naming mode). `fMulerSelectClear3DIfEmpty` restores the same way. Armed quizzes still wipe cyan and paint no green.
* Verified headless via script capture: no-pick empty click sends no 3D paint script; a wipe with picks is followed by `X79dc6d`; toggle-to-empty restores; armed clear does not. `probe-scenario-quiz` extended; `probe-quiz`/`probe-mode-quiz`/`probe-final`/`probe-compact-main`/`probe-coverage56`/`probe-explain-all` green.

## 2026-11-18 — step-row architecture: two-row head + text/settings body (`?v=58.14`, owner request)
* Owner: `.srow` head should be two rows (meta rail + title/actions) and the body should nest the note toolbar/editor in `.scStepText` and the settings rows in `.scStepSettings`; the absolutely-positioned collapse/delete were the main problem.
* Fix (`scenario-58.js` + `mulermoc-nom-scenario-58.css`): row built from explicit nodes (no `innerHTML` + move-children trick). Head = `.srowHeadTop` (`.scDragHandle`, `.scStepNumberWrap`, `.scStepBadges`, spacer, `.scStepToggles` with collapse/delete) above `.srowHeadMain` (`.scStepTitleWrap` + `.scStepActions` with Go/Present/Update/Dupe/Up/Down). Body = `.scStepText` (toolbar + note) above `.scStepSettings`. Grip/collapse/delete/lang badge are in flow; no absolute corners. Tooltip anchors moved to `.scStepActions`/`.scStepToggles`; icons are class-mapped (the old positional pass was one DOM reorder away from mislabelling buttons). Collapse got `aria-controls`/`aria-expanded`; groups got labels (`stepActions` key).
* Verified headless: structure counts (1 headTop, 1 headMain, 1 text, 1 settings, 2 toggles, 6 actions, toolbar+note in text), computed `position` not absolute for grip/collapse/delete, accordion + drag arming + title commit unchanged; drawer screenshot checked. `probe-scenario-quiz` asserts the structure; `probe-final`/`probe-mode-quiz`/`probe-compact-main` green.

## 2026-11-18 — step-row corners: grip top-left, toggles top-right (`?v=58.15`, owner request)
* Owner wants the drag handle and the collapse/delete pair back at the row corners (as before), asking whether to use absolute positioning or margin/padding tricks.
* Decision: neither — the head is a 3-column grid (`24px | minmax(0,1fr) | auto`) with areas `grip | top | toggles` / `grip | main | toggles`. Grip and toggles are direct `.srowHead` children, span both head rows, and are placed at the corners with `align-self:start` / `justify-self`; number/badges and title/actions stay in the middle track. Everything remains in flow (long badges/titles cannot run under the corners, no reserved padding), `.scStepTopSpacer` removed. Insets are left to the owner's CSS pass (no negative margins shipped).
* Verified: probe asserts head `display:grid`, grip/toggles as direct head children and controls non-absolute; drawer behavior unchanged; `probe-scenario-quiz` + `probe-quiz`/`probe-final`/`probe-mode-quiz`/`probe-compact-main` green; drawer screenshot checked.

## 2026-11-18 — step-row density pass + badge guard (`?v=58.16`, owner CSS tweaks reviewed)
* Owner condensed the row (hidden `scStepTitleLabel`, tighter offsets). Review found the `margin-left:-50px` on the toggles collapsed the right grid track to 0px, so the top rail had no reserved space and long badges could slide under collapse/delete (stress test: 5px gap at 280px).
* Fix: head areas become `"grip top toggles" / "grip main main"` — the toggle track is only reserved on the top row (badges wrap), while title/actions span the full width (the owner's condensed look). Grip keeps a small fixed negative margin over its 0-width track; top rail clears it with `padding-left` instead of a position margin; toggles use `margin:-8px -8px 0 0` (no magic -50px).
* Verified: same visual x/y for grip/number/badges/title; long-badge stress no longer overlaps; `probe-scenario-quiz` green after the CSS change.

## 2026-11-18 — drawer row architecture: roles + dedicated quiz row (v58 working tree, owner request)
* Owner: `.scShowRow.scStepViewersSettings` checkboxes had no ids/classes; `requireSolution` sat in the name row. Asked for ids + three distinct row classes and a dedicated quiz row for a growing settings surface.
* Decision (no ids): ids repeat across scenario cards (invalid HTML, `getElementById` hits the wrong card); the stable scope is `.scenarioPanel[data-scenario-id] .srow[data-idx]`. Rows get `data-sc-row` + class (`viewers|naming|quiz|menu-groups`), every checkbox a `data-sc-role` (`ctl-2D/3D`, `naming`, `name-settings`, `name-click`, `name-eye`, `require-solution`, `menu-group-*`).
* Fix: `requireSolution` moves into its own `.scShowRow.scStepQuizSettings` (`data-sc-row="quiz"`), rendered only on quiz steps — classic steps render no quiz row. Probe prefers roles (text fallback kept) and asserts quiz-row presence on quiz steps, absence on classic ones. `?v=58.9` → `?v=58.10`.

## 2026-11-19 — compEye three-state cycle (v58 working tree, owner request)
* Owner: the per-component eye was two-state (shown / dash-veiled). Add a third state that hides the component entirely; icons: shown = eye, veiled = the naming-eye master icon (`eyeState`), removed = the icon the veiled state used (`eyeOff`).
* Implemented: `fNameCompState(id)` (`shown|veiled|gone`) + `fNameCompGone`/`fNameCompInvisible`; `nameGoneComps` alongside `nameHiddenComps`; render adds `.comp-gone` (`display:none`, wrap/eye row kept) and per-state eye classes/icons/tooltips (`hideComp` → `removeComp` → `showComp`); click cycles shown → veiled → gone → shown and still clears highlights when the selected box disappears. All veiled-skip sites (quiz todo/arm gates, stored replay, narration, overview rows, all-visible checks) also skip gone; `fExplainAllKey` includes the gone list. Step schema additive `styleName.gone` (capture/validate/apply/stash/restore; legacy → `[]`); New-draft reset clears both sets. `?v=58.16` → `?v=58.17`.
* Verified live in Chrome: 3-state cycle (class/display/icon/tooltip/arrays), capture + validate round-trip of `styleName.gone`, apply restores the removed box, quiz todo drops the removed comp. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — draft preview author input (v58 working tree, owner request)
* Owner: in `draftPreview` add Author's proposed name + Author's comments, saved in the generated molecule JS file, for student collaboration. Decision: also add a third "Submitted by" field filling the existing (previously always empty) `rec.author`.
* Implemented: `.draftAuthorBox` at the bottom of the preview with `Submitted by` / `Proposed name` / `Comments` (textarea), i18n keys `draftAuthorBy(_Ph)`, `draftProposedName(_Ph)`, `draftAuthorNote(_Ph)`. Values live on `window.MulerDraft` (`author`/`proposedName`/`authorNote`), persist on `input`/`change` without re-render, and are re-injected on every preview rebuild with focus + caret restored (verdict/oracle/3D updates no longer steal typing). Edit seeds them from the source custom record.
* Accept: `rec.author` / `rec.proposedName` / `rec.authorNote` (trimmed); in-place update copies them to `prev` and the history entry records author + proposed name. File writer header adds `Submitted by:` / `Proposed name:` / `Comments:` (multi-line comments indented); JSON body carries the fields.
* Verified live in Chrome: inputs/labels/placeholders, typing writes the draft, rebuild keeps values/focus/caret, header lines render (incl. multi-line comment indentation), JSON body includes all three fields. `?v=58.18` → `?v=58.19`. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — oracle rows split into source/name spans (v58 working tree, owner request)
* Owner: `draftOracleRow` text should split into a source span (e.g. “IUPAC (PubChem):”) and a molecule-name span, each with a class for CSS.
* Implemented: `.draftOCSource` (label + trailing space, margin-left 4px, weight 600) and `.draftOCName` (name, `color: inherit`) in all four named rows (IUPAC PubChem, Common PubChem, Systematic, IUPAC OpenClatura); `.draftOCMark` glyph unchanged. Plain status rows (fetching/no-record/3D) untouched.
* Verified live in Chrome: spans present, `IUPAC (PubChem): ` + `ethane`, OpenClatura row same shape. `?v=58.19` → `?v=58.20`. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — Present rotate switch keeps the step state (v58 working tree, owner report)
* Owner: the 3D rotate checkbox must reflect the step. Symptom: a spin step rotates but the switch shows unchecked.
* Root cause: apply forces `rotateFlag=false` during the load and syncs the bar there; the step‘s spin is restored later (immediate else or 400ms moveto timer) without a second bar sync. Exit also leaked: the delayed spin timer fired after `fScenarioRestoreAuthorSettings`, re-spinning authoring.
* Fix: new `fScenarioSyncSpinUi()` (rotateCheck classes only) called after the final `rotate3D()` in both branches; the delayed restore is gated on `MuLERMoCScenario.present`. Author rotate switch added to the Present stash and restored on Exit (`authorSettings.rotate`, bar sync, `rotate3D()`).
* Verified live in Chrome: capture spin on/off → Present step1 checked+rotating, step2 unchecked+stopped, back to step1 checked; Exit restores the author’s unchecked switch. `?v=58.20` → `?v=58.21`. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — full-height viewers clamp to the measured column top (v58 working tree, owner report)
* Owner: in authoring, both viewers at full height with both settings bars clipped ~30px. Present was acceptable (exact heights can be authored).
* Measured: viewerCol top 138.8 + heights 39/341/36/341/36 on a 917px viewport → bottom 933.8 (≈17px clipped; the dev banner and gaps made the `-30 header/-30 margins` constants drift). Chrome itself (111px) was counted correctly.
* Fix: `fViewerHeights2D3D` clamps `total` to `viewport − (viewerCol doc-top + scrollY) − 16` (clamp-only, so no layout can grow; `full`/both-split/phone caps inherit it). Play-bar branch left untouched (it is dead for the fixed bar and the measured top already includes its space).
* Verified live in Chrome: authoring both viewers+bars full → 326px each, column bottom 904 (<917); Present two-viewer step with note → 307px each, bottom 903; single-viewer Full unchanged at the width clamp (614). `?v=58.21` → `?v=58.22`. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — pinned author bar stops at the footer top (v58 working tree, owner report)
* Owner: pinned bar takes the full page height; the bottom drawer rows overlap the credits footer, and scrolling to them hides the app.
* Measured root cause: `body.scPinned #scenarioAuthorBar` is absolute with `bottom:0; max-height:none`, so its height ran to the body bottom (−31 → 1342) while the footer starts at 924 on a 917px viewport.
* Fix: `fScenarioFitAuthorBar()` caps the bar at `min(footer top, viewport bottom) − bar top − 8px`, computed in document coordinates (scroll-stable), 220px floor; `fScenarioScheduleAuthorBarFit()` debounces. Wired to build, window resize, pin toggle, drawer open/close, authoring toggle, and a footer `ResizeObserver`. Unpinned clears the inline cap (CSS 85vh/fixed top unchanged).
* Verified live in Chrome: pinned bottom 853 / viewport 861 (8px gap); footer raised above the fold → bar bottom 559 vs footer 568; footer restored → 853; unpinned inline cleared, fixed bar unchanged. `?v=58.22` → `?v=58.23`. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — pinned footer full width + seam (v58 working tree, owner follow-up)
* Owner: white space under the capped pinned bar; asked whether the footer can expand full width.
* Fix: `body.scPinned #creditsUs` full width (`margin-right:0; width:100%`) — safe because the bar now stops above the footer. `fScenarioFitAuthorBar` uses gap 0 when footer-limited (dark bar meets the footer, no white sliver) and keeps 8px when viewport-limited; rounding switched to `Math.round` so the seam is 0px.
* Verified live in Chrome: credits width = footer width (1905px, full page); footer-limited bar bottom 624 = footer top 624 (seam 0); viewport-limited bottom 909 with 8px gap; restore returns to viewport cap. `?v=58.23` → `?v=58.24`. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — pinned bar merges into the footer with +10px (v58 working tree, owner request)
* Owner rejected the decorative bridge; asked to simply add 10px to the calculated drawer height.
* Implemented: the fitter adds 10px only in the footer-limited branch, so the bar’s 10px bottom border overlaps into the footer (visual merge, no extra element). Viewport-limited keeps the 8px gap (adding 10 there would push the bar 2px past the viewport). Scroll offset uses max(documentElement/body/scrollingElement/window) so body-scrolled refits stay correct.
* Verified live in Chrome at 1100×640: footer-limited bar bottom 477 vs footer top 467 → 10px merge, screenshot shows a clean seam; viewport-limited bottom 632 (8px gap); restored 632. `?v=58.24` → `?v=58.25`. Committed in the v58.17–v58.28 batch.


## 2026-11-19 — explain rows follow the eye state (v58 working tree, owner request)
* Owner: a removed (`.comp-gone`) component's `.explainRow` must disappear too; the old `row-hidden` class only styled the chip.
* Implemented: rows carry `{hidden: veiled, gone: removed}` from `fNameCompState`; veiled rows use the renamed `chipHidden` class (same dash-chip look), removed rows use `row-hidden` → `.explainRow.row-hidden { display:none }`; gone wins if both flags were set. Scrape/cache unchanged (rows still built, just hidden), so cycling back restores the row with no rebuild.
* Verified live in Chrome: shown → `explainRow` flex; veiled → `chipHidden`, dash chip, row visible; gone → `row-hidden`, `display:none`, visible rows 6→5; cycle back → row returns. `?v=58.17` → `?v=58.18`. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — menu-groups row joins the shared show-row (v58 working tree, owner request)
* Owner: `.scMenuGroupsRow` should also get `.scShowRow` so the last drawer settings row carries the same separator as the others.
* Implemented: markup only — `menuGroupsRow.className = "scShowRow scMenuGroupsRow"`. The later `.scMenuGroupsRow` rule still wins for `display`/`align-items`/`gap`/`flex-wrap`/`flex-basis` (single nowrap line kept); `.scShowRow` now contributes the dotted bottom border + 4px padding (and the positioned tooltip anchor). No schema or behaviour change.
* `?v=58.25` → `?v=58.26`. `node --check` clean. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — quiz settings row after the menu-groups row (v58 working tree, owner request)
* Owner: `.scStepQuizSettings` should come after the menu settings row in the step drawer.
* Implemented: moved the self-contained quiz-row block below the menu-groups block, so `.scStepSettings` renders viewers → naming → menu groups → quiz. Conditions unchanged: quiz row only on quiz steps, menu row only on menu-carrying steps (classic menu steps still end at the menu row). No schema/state change; the probe finds the row by `[data-sc-row="quiz"]`, so order is irrelevant to it.
* Verified live in Brave (browse extension, `127.0.0.1` static server): a menu+quiz step renders `.scStepSettings` as viewers → naming → menu-groups → quiz, each `.scShowRow` with the dotted bottom separator; a classic menu step still ends at the menu-groups row. Test scenario was modified in memory only; tab closed after the check.
* `?v=58.26` → `?v=58.27`. `node --check` clean. Committed in the v58.17–v58.28 batch.

## 2026-11-19 — step-row settings polish + generated-file hardening (`?v=58.28`, review follow-ups)
* Step settings: shared `.scShowRow` dotted bottom separator (last settings row suppressed), menu-groups row joins the shared class, `.scStepSettings` top rule retired, quiz row last (58.26/27). Eye polish from the owner's CSS: `.compEye svg` normalized to 14px (the 18px `eyeState` no longer enlarges the veiled button) and `.nameCompContainer` aligns wraps to the top so a removed comp's eye row lines up with the others.
* Draft files: new `fMolDraftCommentSafe()` neutralizes `*/` in the generated `MULERMOC_*_data.js` block-comment headers (Submitted by / Proposed name / Comments, names/source fields) so user text can't break or inject into the file; bundle headers covered too. Verified headless by stubbing the download and inspecting the blob (fields render as `* /`; the header closes only at its own `*/`).
* Pinned-footer CSS comment repaired as a valid block comment (`body.scPinned #creditsUs` is back in the CSSOM; Brave check). Docs synced to 58.28 (README, PROJECT-PLAN/GR, LAYERS, ROADMAP, STAGE2, Presentation, REVIEW docs, learning plan, harness README).
* Owner decision recorded: comp eyes stay usable on quiz steps (teacher aid); hiding/removing a required comp removes it from the todo set — revisit if users report it. No code guard added.
* `?v=58.27` → `?v=58.28`. `node --check` clean; `probe-scenario-quiz`/`probe-final`/`probe-explain-all`/`probe-coverage56` green.

## 2026-11-19 — section titles on drawer settings rows (`?v=58.29`, owner request)
* Owner: every `.scShowRow` should start with a title — Viewers, Naming, Menu, Quiz (inline, not a separate line).
* Implemented: `span.scRowTitle` as the first flex item of each row via a local `_addRowTitle(row, key, fallback)` helper. New i18n keys `rowViewers` (“Viewers” in GR/EN, per owner), `rowNaming` (Ονομασία/Naming), `rowMenu` (Μενού/Menu), `rowQuiz` (Κουίζ/Quiz). The menu row's old `sshow scMenuGroupsTitle` span is replaced by the shared title; `menuGroupsTitle` retired. CSS adds the shared title style (Roboto Condensed, 0.72rem, bold, dark blue, nowrap).
* Drawer-only; `data-sc-row`/`data-sc-role` hooks and probe selectors unchanged (probes locate the container, not child order).
* Verified live in Brave (browse extension, `127.0.0.1` static server): GR shows Viewers / Ονομασία / Μενού / Κουίζ; EN shows Viewers / Naming / Menu / Quiz; titles are first children, bold 11.52px dark blue nowrap. Classic menu step ends at the Menu row, menu+quiz step ends at Quiz, and the last row still has no dotted border. Headless re-check: same order/borders, EN + GR, screenshots clean. In-memory test scenario only; no stored data touched.
* `?v=58.28` → `?v=58.29`. `node --check` clean; `probe-scenario-quiz`/`probe-final`/`probe-explain-all`/`probe-coverage56` green. Committed in v58.29.

## 2026-11-20 — locant re-click keeps the chain-first quiz (?v=58.30, owner report)
* Owner: with selection mode on, clicking a number locant redirects to the main-chain quiz (correct); re-clicking the locant without solving selected the locant and stalled (no prompt/target).
* Root cause: the redirect rewrote `boxId/$box` to the chain box, which was `.selected` from the first arm; the same-box deselect then disarmed the chain quiz and teaching fell through to the classic locant highlight.
* Fix: `fMulerQuizArmForBox` records `_clickedBoxId` and the redirect source; the same-box deselect now only runs when the **clicked** box is the armed target box. A locant re-click falls through to a fresh arm: chain target/prompt/box selection re-asserted, `__mulerQuizReturnTo` keeps the locant, and the chain solve still auto-arms it. Explicit re-click on the chain box still disarms.
* Verified live in Brave (pentanone_2 EN): click comp4 → comp5 selected + chain prompt; re-click comp4 twice → target `compCarbonsCount`, `returnTo compBondPos`, prompt kept, comp4 unselected; solve chain → `compBondPos` auto-arms; chain-box re-click disarms. Probe `probe-loc-quiz` extended (re-click assertion + `sel4/sel5` state), `node --check` clean. `?v=58.29` → `?v=58.30`. Committed in 9b8f5b5.

## 2026-11-20 — quiz component editor: tags = required vs pre-solved (?v=58.31, owner request)
* Owner: the quiz row's “Απαιτούνται” text should become an editor — every name component as a clickable tag (selected = required, unselected = pre-solved), with a collapsible header; also quiz creation without solving first. Clarified: “Απαίτηση λύσης…” stays the overall gate label; the tag group is “Συνθετικά κουίζ”.
* Implemented: quiz row always rendered — classic steps get Enable quiz (`data-sc-role="quiz-enable"`, seeds all capable modes); quiz steps get the gate checkbox + collapsible component header (`scQuizReqHead`, count selected/total, `window._scQuizReqOpen`) and tags (`data-sc-role="quiz-mode-<mode>"`, `selected|free|incapable`, name-box labels, semantic tooltips, name-order sort, last-tag guard, stored orphans). Tags write `quiz.modes`/`modeLabels`; `fScenarioQuizComponentList` builds the list from the displayed molecule + orphans.
* Present: `fScenarioApplyQuiz` marks `capable − required` solved per molecule (free comps, also deferred menu steps), and `fMulerQuizPaintSolved` puts `.freeComp` on non-required capable comps (never `.quizTodo`), so unselected = solved display/no gate. `fScenarioUpdateStep` keeps `old.quiz.modes/modeLabels` over capture (drawer authoritative).
* Verified live in Brave (ethane EN, in-memory scenario): Enable seeds 2 capable modes (suffix incapable/dashed); toggle bond-type off → modes shrink, header 1/3, tag free; Update keeps the 1-mode set; toggle back restores; collapse/expand works; Present → chain `quizTodo`, bond type `freeComp`, suffix plain; solving chain clears target/todo while bond type stays freeComp. Probe `probe-scenario-quiz` extended (tags/header, toggle off/on, Update keeps set, collapse, freePaint in section 9). `?v=58.30` → `?v=58.31`. Committed in 9b8f5b5.

## 2026-11-20 — quiz editor polish (?v=58.32, owner follow-ups)
* Owner: (1) clicking a component should not close the step row; (2) the solved-comp-then-save flow should show that comp as a free tag, not selected; (3) the component list should start collapsed.
* Fix: tag toggle now updates in place (tag classes/aria/tooltips, header count, badge tooltip) instead of `fScenarioRenderList`, so the row stays expanded and scroll is kept. Solved comps display as free (`selected = required AND unsolved`; solved tag click only toasts the state). Capture subtracts authoring-solved modes from `quiz.modes` (solved → free; primary kept if all solved); a just-solved capture refreshes an existing step's set while plain tag edits stay authoritative; primary mode is forced into the final set. `window._scQuizReqOpen` defaults closed.
* Verified live in Brave: default list closed (`display:none`), tag click keeps the row expanded (collapsed=false, header 1/3→2/3), solve chain then Update stores `modes:["compBondType"]` with chain free + bond selected. `probe-scenario-quiz` collapse assertion updated for the closed default. `node --check` clean. `?v=58.31` → `?v=58.32`. Committed in 9b8f5b5.

## 2026-11-20 — locants can be free only when the chain is free (v58.33, owner report)
* Owner: number locants must not be free unless `compCarbonsCount` is free.
* Implemented: `fScenarioQuizComponentList` flags `locant` (digit-leading box text; static fallback: compNumber1/2, compBondPos, compEndNumber, compSuffixLocants, compBranchLoc2, comp3loc*). Drawer forces locant tags selected + `chain-locked` while the chain is a required task (click only toasts; count includes them); re-selecting the chain unions its locants and any tag write persists the enforced set. Runtime: `fScenarioQuizRequiredModes` unions capable locant modes when the chain is required and unsolved (legacy chain-only files gate/tint locants; never `.freeComp`); `fScenarioApplyQuiz` free-marking consumes that effective set. Capture unions locants when the chain stays required. New i18n `quizLocantNeedsChain`.
* Verified live in Brave (pentanone_2 EN): locant comp4 initially `selected chain-locked`; click leaves modes unchanged; freeing the chain then frees the locant; re-selecting the chain re-adds the locant (chain-locked). Legacy `modes:["compCarbonsCount"]` step at Present → `todo` includes `compBondPos`, comp4 `quizTodo`. Probe `probe-scenario-quiz` section 14 added. `?v=58.32` → `?v=58.33`. Committed in 9b8f5b5.

## 2026-11-20 — quiz master checkbox replaces Enable/Remove (v58.34, owner request)
* Owner: remove `scQuizRemove` (disliked button).
* Implemented: one standard `.sshow` master checkbox `data-sc-role="quiz-enabled"` in the quiz row controls existence. Checked → seeds all capable modes (chain rule applied), forces naming/nameClick, shows gate + tags; unchecked → clears `quiz`/`requireSolution` with the classic toast. Enable button and Remove button removed, with their CSS (`.scQuizEnable`, `.scQuizRemove`), probe roles (`quiz-enable`, `quiz-remove`) and lang keys (`quizEnable`, `quizEnableTip`, `quizRemove`, `quizRemoveTip`); new `quizEnabled` + `quizToggleTip`.
* Verified live in Brave (ethane): no buttons in the row; initial checkbox unchecked with no tags/quiz; check → quiz with 2 capable modes, gate checked, 3 tags, list collapsed; uncheck → quiz null, tags 0, row intact, checkbox false. Probe section 1/3 updated to the checkbox. `?v=58.33` → `?v=58.34`. Committed in 9b8f5b5.

## 2026-11-20 — master checkbox keeps the step row open (v58.35, owner follow-up)
* Owner: toggling the quiz checkbox must not collapse the step row.
* Fix: the onchange records the row's `data-idx` + expanded state before `fScenarioRenderList`, then re-expands the rebuilt row (removes `collapsed`, sets the minimize icon/aria). Tag clicks already update in place.
* Verified live in Brave: row expanded → check → row still expanded, quiz on, 3 tags; uncheck → row still expanded, quiz null. `?v=58.34` → `?v=58.35`. Committed in 9b8f5b5.

## 2026-11-20 — quiz checkbox after Go (v58.36, owner report)
* Owner: on a preloaded scenario step 5, after Go the Ενεργό κουίζ checkbox still toasted “Ανοίξτε πρώτα το βήμα (Go)…” although the molecule was loaded.
* Root cause: `_sameMolEn` was computed when the drawer rows rendered (often the boot molecule), and the checkbox onchange used that stale closure value.
* Fix: the same-molecule comparison now runs inside the onchange against the live `selectedMol`; menu-only steps remain exempt; enabling re-renders tags from the loaded molecule. Probe section 15 added (two-molecule scenario, render on ethane, Go butane, click checkbox on step 2 → quiz created with butane modes).
* Verified live in Brave: after Go (molNow=butane, step molecule=butane) the checkbox creates `modes:["compCarbonsCount","compBondType"]` for butane. `?v=58.35` → `?v=58.36`. Committed in 9b8f5b5.

## 2026-11-20 — menu quizzes are all-capable tasks (v58.37, owner decision)
* Owner: menu steps must allow a quiz task across the picked molecules; per-component tags don't fit because components differ per molecule. Keep the master + gate checkboxes; show component *types* instead of real name components; manual solving tunes exemptions.
* Implemented: deferred (`quiz.mol:""`) semantics restored to all-capable — `fScenarioQuizRequiredModes` returns null for them, `fScenarioApplyQuiz` skips the pinned free-complement, so every capable comp of the picked molecule is `quizTodo`/gated, minus its authored `preSolved`. Drawer menu quizzes show read-only type chips (8 types) + hint + per-molecule pre-solved counts, no `quiz-mode-*` tags; enabling stores `{mode:"compCarbonsCount", mol:""}` (nominal primary, no modes). Capture records `preSolved` for every menu-carrying subset molecule (molecule+menu included).
* Verified live in Brave: menu-only capture with subset [ethane, butane] → master checkbox/ gate only; enable → 8 type chips + hint, no name tags; Present → pick ethane: todo `[compCarbonsCount, compBondType]`, both `quizTodo`, gate false; solving both → todo [], gate true. Probe section 16 added. `?v=58.36` → `?v=58.37`. Committed in 9b8f5b5.

## 2026-11-20 — switchable menu quiz types (v58.38, owner request)
* Owner: the menu quiz type chips must be clickable/switchable; unselected types are pre-solved/free for all molecules of the menu.
* Implemented: `quiz.types` (deferred only) with keys mainChain/locant/bondType/bondPos/fg/groupLocants/branch/substituent; chips are toggle buttons persisting in place (selected/free, `chain-locked` for locants while the chain type is selected). Deferred required = capable comps of the picked molecule whose type is selected (absent = legacy all-capable), minus `preSolved`; unselected types are marked solved/free for that molecule. Type-level chain rule: locant locked while mainChain selected, freeing the chain frees locants, last type cannot be removed. Enable seeds all types; capture keeps them; validation sanitizes; new `fScenarioQuizModeType`/`fScenarioQuizModesForTypes`.
* Verified live in Brave: all 8 types selected initially (locant chain-locked); bondType off → `quiz.types` shrinks, chip free; Present ethane → todo `[compCarbonsCount]` only, comp6 `freeComp`; locant chip click while chain selected is a no-op; chain off removes chain+locant. Probe section 16 extended. `?v=58.37` → `?v=58.38`. Committed in 9b8f5b5.

## 2026-11-20 — quiz step independence + menu-type semantics (`?v=58.39`, review follow-ups)
* Owner decisions: each step's quiz must be independent; zero menu types are invalid; `bondPos`/`groupLocants` lock with the main chain; selected hidden/atom-less tags stay removable.
* Step scope: solved/free/pre-solved state is keyed `scenario:<id>#<step>|molecule` (`fMulerQuizScopeKey` / `fMulerQuizSolvedKeyFor`), so step 1 cannot satisfy step 2; same-step revisits keep progress. Present uses the live scope, authoring capture uses the row scope with a molecule-only fallback for Go-less captures.
* Menu types: absent = legacy all-capable; non-empty = filtered capable set; empty/no-capable = empty todo (gate passes, never all-capable). The drawer blocks a zero-type cascade (mainChain + locant removal), validation warns on invalid/empty types, `Update` preserves authored `quiz.types`/`preSolved`, and the legacy pinned all-capable path no longer gets a free complement.
* Chain lock: `bondPos` and `groupLocants` now lock with `mainChain`; the runtime locant union uses the same type map (`fScenarioQuizStaticLocant` shared by the drawer/runtime).
* Tags: a required hidden/atom-less tag is enabled for removal (`removable`, `quizTagRemoveTip`); unselected incapable tags stay disabled. A just-solved capture stores the solved baseline for the remaining task.
* Editor split: a menu-less molecule quiz stores `quiz.mol` when enabled (legacy missing `mol` is inferred at render/validation), so it renders the real `scQuizTag` name components; any menu-carrying step (even with a selected molecule) is treated as a menu quiz (deferred when enabled) and renders component-type chips.
* Probes: `probe-scenario-quiz` sections 17–22 added (step independence, no-capable menu type, zero-type cascade, Update type preservation, hidden-tag removal, molecule-tags/menu-types split); green. `probe-loc-quiz`, `probe-final`, `probe-explain-all`, `probe-coverage56` also green. `node --check` clean.
* `?v=58.38` → `?v=58.39`. Committed in the v58.39–v58.40 batch.

## 2026-11-20 — pinned footer below viewport + presentation footer hidden (`?v=58.40`, owner decision)
* Owner: in pinned authoring the credits footer must always start at/below the viewport bottom, regardless of the scenario drawer state; the app keeps its natural height and the extra area is white space. Presentation keeps the header (navigation + Exit) but must not show the credits footer.
* Implemented: `fScenarioSyncPinnedAuthorHeight()` sets a measured `#authorLayout` min-height (`viewport height − author top + 1px`) before the bar fit, clears it when unpinned, and is re-run by `fScenarioFitAuthorBar`; `pageTitle`/`devNotice` ResizeObservers cover author-top changes. The bar fitter then caps at the viewport (8px gap) instead of the raised footer. Presentation adds `#pageContainer.presenting > footer { display:none }`; Exit restores it by class removal. Header and `calc(100vh - 30px)` presentation height are unchanged.
* Verified headless Chrome at 1400×900 and 1100×640: footer top ≥ viewport (drawer open/closed, unchanged within 1px), author min-height set, bar max-height ≤ viewport, drawer fits the bar; presentation footer `display:none` with header visible; Exit restores the footer.
* `?v=58.39` → `?v=58.40`. Committed in the v58.39–v58.40 batch.

## 2026-11-20 — shared viewport tooltip layer (`?v=58.41`, owner request)
* Owner: tooltips must not clip at parent/drawer/viewport edges; the quiz tags/type chips and last-row controls were visibly clipped.
* Implemented: new `js/mulermoc-nom-tooltip-58.js` + `#mulerTipLayer` in `css/mulermoc-nom-scenario-58.css`. One fixed bubble on `<body>` (z-index 5000) replaces every `[data-tooltip]` pseudo bubble while active; it flips below/above, clamps to the viewport (8px margin), wraps at `min(440px, 100vw − 24px)`, keeps the shared navy skin/arrow, and hides on scroll, resize, mouseleave, focusout, pointerdown, window blur and Escape. Existing pseudo tooltips remain as the no-JS fallback and are suppressed with `html.mulerTipLayer [data-tooltip]::after/::before { content:none; display:none }`.
* Verified headless Chrome at 1500×900 and 1100×640: main-app tooltip, real quiz tag, menu type chip and last-row show control show the layer with the correct text; bubble rect stays inside the viewport; pseudo content is `none`; scrolling the drawer hides the layer. No page errors; `node --check` clean.
* `?v=58.40` → `?v=58.41`. Committed in f107d2c.

## 2026-11-20 — new step opens and scrolls into view (`?v=58.42`, owner request)
* Owner: after Add step, the new row must appear open and the step list should scroll to show it when necessary.
* Implemented: the `.scSave` add handler expands the new last row (removes `.collapsed`, sets the minimize icon/aria) and replaces the unconditional `scrollTop = scrollHeight` with a nearest-visibility scroll on the `.scenarioDrawer` scrollport: tall rows align their head, mostly-visible rows do not jump, and rows below are brought just into view. Runs after rAF and again after the 280 ms row transition.
* Verified headless Chrome at 1400×900 and 1100×640, drawer open/closed: new row is expanded, its head is visible, the drawer scroll changes only when needed, and existing rows keep their order. `node --check` clean.
* `?v=58.41` → `?v=58.42`. Committed in 7d7580f.

## 2026-11-20 — two-state viewer-height controls (`?v=58.43`, owner request)
* Owner: the two viewer-height checkboxes are redundant — the user either sets Full or a specific height. Put the Full buttons where the checkboxes were, and never write “Full” in the value readout.
* Implemented: removed `#viewerMaxHeightCheck` / `#viewerBothHeightCheck` from `mulermoc-nom-58.html`; the JS-built Full buttons now insert before their sliders in the old checkbox slot. The slider is disabled while Full is active and enabled for a specific height (owner follow-up: restore the old inactive-when-Full behavior). Each row is label + `Full` + slider + px readout; the lit `aria-pressed` button marks Full, and the px readout is hidden in Full and shows `Npx` only when the slider is active (single: h2/h3; both: combined h2+h3). Moving the enabled slider stores that value and clears Full; clicking Full returns to the responsive sentinel. The native range gets a flat skin (appearance:none, no thumb shadow, no track border). Legacy `null`/Auto still loads, displays its computed height and stores a number on the first move; the internal null fallback is unchanged for old scenario files. Added a throttled resize resync while the settings panel is open.
* Verified headless Chrome at 1400×900 and 1100×640: DOM order (label, Full, range, value), both checkboxes gone, initial Full with disabled sliders and hidden values, slider→specific (`420px`, Full off, slider enabled, value visible), Full click (`full`, button lit, slider disabled, value hidden), flat track/thumb styles (no border/shadow), step apply/capture round-trips (`"full"` + `480px`), legacy null with no lit button and enabled sliders. `node --check` clean.
* `?v=58.42` → `?v=58.43`.

## 2026-11-20 — verification policy: milestone-first (process, no version)
* Owner: probes were slowing down small UI work — run them for major app advances, not CSS/UI tweaks.
* `AGENTS.md` now splits verification into a Quick lane (docs/CSS/copy/UI-control: `node --check` + visual/targeted headless check), a Milestone lane (behavior batches: the relevant probe once on the final tree), and a Full lane (major advance/release: the four-probe suite). Run-once rules: a docs/CSS/UI-only follow-up does not invalidate a green run; after code changes rerun only the affected layer.
* `tools/muler-harness/README.md` mirrors the policy.
* No `?v=` change; docs/process only. Verification: `git diff --check`.

## 2026-11-20 — explicit quiz start, no Present auto-arm (`?v=58.44`, owner request)
* Owner: a quiz step must not auto-select a component in Present. The author sets the start/armed comp in the step settings; with none set, show a prompt with a styleable class.
* Implemented: additive `quiz.startMode`, set only by the new drawer `Start component` select (None default, options = required comps; the chosen tag gets `.is-start`; removing it from the required tags clears it). Present arms only `startMode` when still required/capable; otherwise it stays idle and shows `.scQuizStartPrompt` (“Select a component to solve the quiz”) in `#nameAnalysisExplain`, and the required/free tints still paint. The nav gate now holds on the authored required todo even before the first arm (fail-open only when no required box is resolvable). Select mode alone no longer creates a quiz on Add/Update; the master checkbox or an armed/solved capture is the signal. `Update` preserves `startMode`.
* Updated `probe-scenario-quiz.js`: classic select-ON Add, drawer start select + marker + Update persistence, Present idle prompt/no target, menu idle after pick, manual arms, gate before/after solving, solved display without the prompt.
* Bug fix (owner report, “spooky” type chips): a menu step Updated with no live picks kept the old deferred `quiz.mol:""` marker while the new capture cleared `menuSubset`/`show.menu`, so the drawer rendered menu type chips on a molecule step until the quiz was rechecked. New `fScenarioQuizPinMolecule()` pins a deferred marker to `selectedMol`, drops the menu-only `types`, and materializes capable modes when the step molecule is live; it runs on load, drawer render, Update and Present apply. The drawer's menu-vs-name-tag choice now uses the same step-shape predicate as the master checkbox (`!selectedMol`/`menuSubset.length>1`), never `quiz.mol`. Multi-pick/menu-only steps keep their chips. Probe covers the exact add-1 / enable / add-2 / reopen sequence.
* Verified: `probe-scenario-quiz` green (including the pin regression); `probe-final`, `probe-explain-all`, `probe-coverage56` green on the same functional tree; all `js/*-58.js` `node --check` clean; headless checks at 1400×900 (idle prompt, manual arm, startMode arm, gate, drawer marker, menu idle, pin repair).
* `?v=58.43` → `?v=58.44`. Not committed yet (v58.43 also pending).

## 2026-11-21 — cache-busted asset refs (`?v=58.45`, fix)
* The 58.44 fixes were edited while the HTML still referenced `?v=58.44`, so a browser could keep the earlier 58.44 JS (helper present, old `quiz.mol` type-chip decision). `typeof fScenarioQuizPinMolecule === "function"` therefore did not prove the predicate change was loaded.
* Bumped all 14 asset refs in `mulermoc-nom-58.html` to `?v=58.45`. No behavior change beyond forcing a fresh fetch of the current 58.44 code. Hard reload once.
* Verification: `node --check` all v58 JS; `git diff --check`; 14 refs at 58.45. No new probe run (code unchanged). Not committed.

## 2026-11-21 — real quiz component labels (`?v=58.46`, owner report)
* Root cause found in the owner's live Brave tab: the “type comps” were real `.scQuizTag` stored/orphan tags, not menu `.scQuizTag.type` chips. Non-live steps fall back to `quiz.modeLabels`, and those labels were stored from `fScenarioQuizModeLabels()` — the generic mode/type names (“main chain”, “bond type”), not the live name fragments (eth/an/ol). Adding another step makes the previous step non-live, so it showed type names; the live step looked correct.
* Implemented `fScenarioQuizModeLabelsFor(modes, step)`: live name-box labels when the step molecule is live → per-molecule `window.__mulerQuizLabelCache` → old labels by mode → type fallback. Used by capture, master-checkbox enable, tag toggle, pin repair and Update fallback; the drawer render refreshes labels before building tags, so existing steps self-heal after one Go/render and switching away keeps the real fragments.
* Probe: the add-1 / enable / add-2 sequence now also asserts stored `modeLabels` and rendered non-live tag texts contain real fragments and not “main chain / bond type / functional group”.
* Verified: `probe-scenario-quiz` green; all `js/*-58.js` `node --check` clean; `git diff --check`; 14 refs at `?v=58.46`. Included in v58.46 commit `aef8767`.

## 2026-11-21 — MolWave public brand lockup (`?v=58.47`)
* Reviewed the owner-added header/footer lockup. Kept the brand styling and set the browser-tab title to localized MolWave branding while retaining the descriptive H1.
* Synced the README and current-tree docs to the official spelling/capitalization `MolWave`; v58.47 cache-busts all 14 HTML asset refs.
* Verification: light CSS visual check plus `node --check js/mulermoc-nom-lang-58.js` and `git diff --check`. No chemistry/quiz probes (branding-only).

## 2026-11-21 — footer badge without separator (`?v=58.48`, owner follow-up)
* Removed the unused footer separator span and `footer .molwaveLogoSeparator` rule. Header keeps its bullet; footer's MolWave badge sits directly next to “Organic Nomenclature”.
* Bumped all 14 asset refs to `?v=58.48`; docs current-tree banners synced.
* Verified header/footer visually in Brave; `node --check js/mulermoc-nom-teaching-58.js` and `git diff --check` clean. No behavior probes (tiny branding markup/style correction).

## 2026-11-21 — header as page heading, empty title gap (`?v=58.49`, owner follow-up)
* Header MolWave lockup is now the accessible page heading (`role="heading" aria-level="1"`); the visible tagline remains English for now.
* Kept the empty `#pageTitle` node for presentation step titles, added `#pageContainer:not(.presenting) #pageTitle:empty { display:none; }` so authoring has no blank h1 gap. `fScenarioFillStepPanel` still writes/shows the step title in Present.
* Bumped all 14 asset refs to `?v=58.49`; docs banners synced.
* Verified authoring header/title area and Present step-title path; `git diff --check` clean. No chemistry/quiz probes (branding/layout only).

## 2026-11-21 — 3D rotate button replaces the bar checkbox (`?v=58.50`, owner request)
* Registered the owner-supplied `imgs/rotate-3D.svg` as `MuLERIcons.rotate3D` in the shared `js/ui-icons.js` (Illustrator viewBox kept, title/ids stripped, `currentColor`, 16px attrs like the neighbours).
* Removed `#rotateCheck` from the 3D settings bar. New `#rotate3DBtn` in `#view3DTools` (rotate · zoom − · zoom + · save; rotate is first, left of zoom out) uses the icon and the shared `.viewerToolBtn` look, with `.active` + `aria-pressed` for the latched state and a GR/EN tooltip (“Περιστροφή 3D” / “Rotate 3D”).
* Behavior is the same switch underneath: `fToggleRotate3D()` flips the existing `rotateFlag` and calls `rotate3D()` (`rotate spin 60;` / `rotate off;`). `rotate3D()` now finishes with `fSyncRotate3DBtn()`, so Present apply, Exit restore, 3D reloads and initial load all keep the button’s state truthful without new call sites. Spin capture/apply/stash (`step.view3D.spin` ↔ `rotateFlag`) is untouched; `fScenarioSyncSpinUi()` and the pre-load control sync now mirror into the button instead of the checkbox.
* Owner decision: no extra per-step gate — it rides the 3D tools cluster with zoom/save in Present (visibility follows the step’s `3D controls` row, exactly like zoom); each step still applies its stored spin on entry and the teacher can stop/start it manually.
* Removed the dead `$("#rotateCheck")` handler, the `#rotateCheck` EN text selector and its CSS rule.
* Bumped all 14 asset refs to `?v=58.50`; CHANGELOG, README, didactic-scenario-plan and AGENTS current-tree banners synced.
* Verified `node --check` on all `js/*-58.js`, `git diff --check`, and targeted headless checks against `mulermoc-nom-58.html` (no `#rotateCheck`, icon hydrated in `#view3DTools`, click latches/unlatches `rotateFlag` + `aria-pressed`/`.active`, EN tooltip “Rotate 3D” through `#mulerTipLayer`, author stash/restore + `fScenarioSyncControlUi`/`fScenarioSyncSpinUi` mirror the global, no page errors) plus icon screenshots in both states. The probe suite stays v59-targeted in this tree, so it was not run.

## 2026-11-21 — quiz prompts share one wrapper (`?v=58.51`, owner request, frozen v58 tree)
* Worked in the frozen v58 tree while v59 is live. Only the pick prompts were unclassed: `fMulerQuizPrompt()` wrote `quizPick*` / `quizChainFirst` as bare text into `#nameAnalysisExplain`, while `fMulerQuizIdlePrompt()` already built `div.scQuizStartPrompt`.
* New `fMulerQuizPromptEl(extraCls)` clears the panel and appends one `div.scQuizPrompt[ + extraCls]`; `fMulerQuizPrompt()` writes its localized pick string into it, and `fMulerQuizIdlePrompt()` uses `div.scQuizPrompt.scQuizStartPrompt`. Every quiz prompt is now `#nameAnalysisExplain > div.scQuizPrompt`; repeated calls replace the wrapper instead of stacking, and the verdict line (`#mulerQuizVerdict`) is unchanged.
* Owner decision: `.scQuizPrompt` is a structural hook only — no new CSS. The idle start prompt keeps its dashed box via the existing `.scQuizStartPrompt` rule; pick prompts look exactly as before.
* Authoring parity (same owner request, folded into 58.51): `fScenarioQuizIdlePrompt()` no longer bails outside Present — it also runs when authoring mode is on and picking is active (same guards: previewed quiz step, molecule match, no live target, todos remaining). `fToggleAtomSelect()` calls it after `fClearHighlights()` (the disarm-time call runs before the wipe) and `fMulerQuizDropPrompt()` removes a lone prompt when pick mode is switched off. The authoring apply tail now calls it too, so Go onto a quiz step while picking is already on shows the prompt, and cancels `pending3D` so the async stored-highlight replay cannot repaint the classic explanation over it. Required/free tints are painted first, mirroring Present.
* Default-mode parity (same request): outside scenario mode (no authoring/Present) `fToggleAtomSelect()` shows the same `.scQuizPrompt.scQuizStartPrompt` directly on pick-mode entry when a molecule is loaded — that picking path is the practice/quiz path, so the start prompt now always appears before the first component is picked. Classic authoring steps keep no prompt (no quiz to start).
* No scenario/quiz logic, schema or i18n change. Bumped all 14 v58 asset refs to `?v=58.51`; CHANGELOG `[v58]` bullet + fork line synced (v59 sections, AGENTS, README and `index.html` untouched).
* Verified `node --check js/mulermoc-nom-molview-58.js` + `js/mulermoc-nom-scenario-58.js`, `git diff --check`, and targeted headless checks on `mulermoc-nom-58.html`: pick prompt → exactly one `div.scQuizPrompt` with the expected GR/EN text and no `.scQuizStartPrompt`; idle prompt → `div.scQuizPrompt.scQuizStartPrompt` with `quizSelectStart`; repeated calls leave one wrapper; authoring + pick on a loaded quiz step → start prompt on pick entry and after `fScenarioGo`, prompt dropped when picking is switched off, classic step shows none; no page errors. Probe suite not run (v59-targeted in this tree).

## 2026-11-24 — data/collab decisions: precomputed menu, Drupal closed build (docs-only)
* Owner direction settled for the v60 data work: the closed educational release is **fully precomputed** — `js/molecules-60.js` + `js/menu-index-60.js` load synchronously and the browser renders no chemistry at boot.
* Menu display modes (formula / name / skeletal) use **precomputed skeletal SVGs**, generated at build time from each record's stored skeletal MOL with the app's own `MuSVG` renderer. One renderer means menu thumbnails always match the viewer; the curated v59 geometry is preserved. Rejected: runtime JSME depicts (1000-applet boot cost) and SmilesDrawer (needs verified SMILES, auto-layout discards curated coordinates, extra dependency). `methane` (no stored skeletal form) falls back to formula text.
* Drupal embedding restated as a hard constraint on the closed tree: plain static files, synchronous `<script>` tags, no `fetch()`/directory scan/dev endpoint, no build step on the Drupal side, `?libs=local` CSP fallback, no global CSS leakage, frozen URL contract (`?scenario=`, `?lang=`, `?mol=`, `#step=N`), no PII (Drupal owns auth/session/logging/CSV; app only queues `researchMode` events).
* Docs updated: `MOLECULE-DATA-ROADMAP.md` (Drupal embedding contract, closed-mode precompute wording, "Decided (2026-11-24)" block, menu requirements incl. search normalization and thumbnail fallback, M7 generator scope + size/cold-load acceptance), `TEAM-COLLABORATION-PLAN.md` §6 item 5, `LAYERS-PLAN.md` LEARN/EXPLORE entry URLs (v55 → v59), `PROJECT-PLAN.md` module header (v55 → v59.16), this entry + resume pointer line.
* No code change; no `?v=` bump. Verification: `git diff --check` only.

## 2026-11-25 - 7 Anastasia molecules live as built-ins (?v=59.17)
* Converted the student draft bundle (`mols/new-mols-molwave/MULERMOC_custom_20251125_7mols_data.js`, author A.TH.) to `data_59.js` shape with a throwaway Node batch reusing the sanctioned pipeline (`fLinearizeMol` / `fGenExpandedMol` / `fZigzagMol` in a VM, same as `normalize-2d.js`): `methyl_3_hexane`, `ethyl_4_heptane`, `methyl_2_propane` (isobutane, fills the C4 branched gap), `isopropyl_5_trimethyl_2_3_7_octane` (C14 stress case), `ethyl_2_butene_1` (positional isomer of stored `methyl_3_butene_1`, verified distinct), `methyl_2_butene_1`, `propyl_3_hexen_1_yn_4` (school-rule hex-en-yne parent; the OpenClatura hept-yne PIN reading stays an alias per the no-Greek-PIN policy).
* Per record: school-rule main chains in numbering order (hand-verified, incl. the C14 tie case), condensed linearized to 1.17, expanded derived (heavy order/coords preserved, H valence-complete at 0.78), skeletal from `fZigzagMol`, SDFs filed under `mols/nomeclature-moc2/`, mainChain3D mapped by heavy-graph isomorphism. No dupes by normalized-SMILES + CID. Menu positions (flat `Ola ta moria` list): 69/98/116/127/139/140/154.
* Verified: generation-time audit 7/7 clean, `node --check`, VM load 154/154 with 0 orphans. No probes per working mode; owner verifies live. Draft file stays quarantined (unregistered).

## 2026-11-25 - skeletal zigzag branches (?v=59.18, owner report)
* Owner: straight multi-bond branches in skeletal are unreadable (implicit carbons need a kink at every atom). Fixed `fZigzagMol` branch continuation: first child turns +-60 degrees off the incoming direction (120-degree bond angles), deeper children alternate, triple bonds stay collinear, occupancy-checked with mirror-side fallback; first extra branch keeps historical +90 so the isopropyl fork opens to ~150 degrees.
* Regenerated 6 affected skeletals only (4 new multi-branch + 2 pack ethyls); 7 methyl-only skeletals regenerate byte-identical. Condensed/expanded/chains/formulas/3D untouched. Also fixes future draft skeletals (same live function). Verified: `node --check`, audit clean (closest non-bonded approach 0.86 A). Owner eyeballs #139/#140/#154.

## 2026-11-25 - sticky 3D highlight freshness guard (?v=59.19, owner report)
* With a selected component, switching molecules painted the previous molecule's atom indices onto the new 3D model: the sticky repaint runs synchronously while 3D analysis refreshes async (fetch, parse, calc), and nothing repainted once fresh. New `__muler3DAnalysisMol` key (reset in `fInitProps`, set after every successful parse): the seven classic 3D painters bail while stale, and a fetch-completion flush (`fMulerSticky3DFlush`) repaints from fresh globals - skipped in Present (scenario owns the paint via `fScenarioOn3DParsed`) and when nothing is selected. 2D path untouched (synchronous, already correct).
* Verified: `node --check`, `git diff --check`. No probes per working mode. Owner verifies live (sticky chain A-B, rapid A-B-A). AGENTS records the skeletal-branch rule as a data invariant.

## 2026-11-25 - echo fontscaling dance (?v=59.20, owner report)
* 3D numbering echoes (and pick-sequence echoes) baked the live zoom into their base size - tiny numbers after a large-zoom definition - while atom labels were fixed in v59.14 by building at zoom 100. Per the JSmol doc, echo scripts now wrap the definition (`set fontscaling OFF` first for an absolute size, `ON` after so it tracks zoom): `fShowNumber3D` (numbering, animated + sync paths) and the pick-sequence echo builder. Labels keep their zoom-100 patch (owner-tested: OFF/ON moves nothing there since labels set no size on toggle); PNG-export caption untouched (separate export-sizing decision).
* Verified: `node --check`, `git diff --check`. No probes per working mode. Owner verifies live (numbering size across zooms, pick echoes, moveto steps, PNG caption).
* Superseded the same day by v59.21: OFF freezes the echo size permanently, so the numbers stopped tracking zoom.

## 2026-11-25 - echo zoom-100 bake replaces the OFF/ON dance (?v=59.21, owner report)
* Owner: after v59.20 the numbers stay the same size when zooming out, while the labels scale - the OFF/ON dance reverted them to pre-fontscaling behaviour. Root cause confirmed by measurement in the live applet (`getProperty shapeInfo` boxes + the baked factor in `show state`): an echo defined with scaling ON at zoom 100 scales with the view (28 px -> 61 px between zoom 100 and 150), one defined with scaling OFF stays 28 px at every zoom; the stored bake factor is inverse to the definition zoom (0.0311 at 100, 0.0621 at 50), which is why the old low-zoom definitions looked tiny. `set fontscaling ON` afterwards never re-scales an already-defined echo.
* Fix: new `fMulerEchoZoomWrap(cmds)` - reads the live zoom, defines at `zoom 100` with scaling on, restores the camera in the same script (one repaint, no flash) - used by `fShowNumber3D` (numbering, animated + sync paths) and `fMulerSelectSeq3D` (pick numbers). Labels keep their existing zoom-100 patch; PNG-export caption untouched. v59.20's dance removed.
* Verified in the live applet: helper emits `zoom 100; set fontscaling TRUE; ...; zoom 30;`, the camera is left at the author's zoom, all numbering echoes carry the neutral 0.0311 factor, and screenshots at zoom 30/50/150 show the digits tracking the labels. `node --check`, `git diff --check` clean. Owner confirms correct. No probes per working mode.
* Also noted for later: `font echo <size> <face> <style> <factor>` accepts an explicit bake factor (verified it sticks), so the zoom dance could be replaced by an explicit neutral factor if the neutral value is measured per applet size.

## 2026-11-26 - branch triple bonds stay linear (?v=59.22, owner ruling: triples never bend)
* `fZigzagMol` forced only the bond entering a branch triple bond straight; the bond leaving it took the +-60 degree zigzag turn, so the alkyne bent at the far sp carbon (measured 180 / 120 degrees on `chain-CH2-C#C-CH3`). The chain walk already had `oPrev === 3 || prevTriple`; the branch queue now carries `pt` (incoming bond was triple) and the first-child rule is `kids === 0 && (bo(it.node, cand) === 3 || it.pt)`, so both sp carbons keep 180 degrees in a branch too and the sp3 neighbours keep their 120 degree kink.
* Verified: `node --check`, `git diff --check`; synthetic branch alkyne 180/180 (was 180/120), branch nitrile 180 (unchanged), chain alkyne 180/180 (unchanged); the six `fZigzagMol`-built alkane skeletals regenerate byte-identically and the 8 stored triple-bearing molecules already measure 180/180 in both forms. No probes per working mode; owner verifies a branched-alkyne draft.

## 2026-11-26 - engine test molecules + decline diagnostics (?v=59.23, owner request)
* Owner: the 18 fail-closed naming guards block the very molecules needed to extend the engine, so accept them as test cases and store where/why the code failed in the custom record. `fDeclineNaming()` now attaches `mulerDecline` (reason, call site parsed from the stack and normalized to `file:line`, full frame, timestamp, feature audit covering all 18 decline classes, compact state snapshot); `fMolDraftSandboxAnalyse` maps it to `{ ok: true, unsupported: true, decline }` (rings, unparseable drawings and unexpected throws still block); Submit/Accept run the test-molecule path: warning toast + status line, preview block with reason/guard/offending atoms or groups instead of name rows, no GR->EN transliteration, no oracle auto-verdicts, `grName: ""`, and an additive `naming` block in the record (`status/reason/callSite/frame/at/features[{code:element|group|group-off-chain|group-principal|group-substituent|multi-fg|halogen-type|nitro-multibond|bond-off-chain,...}]/snapshot{mainChain,branchCarbons,multiBondsCC,...}`). Test molecules bypass the 3D gate; normal molecules keep it. Name panel shows a note with a `<details>` diagnostics view for such entries; generated `MULERMOC_*_data.js` headers mark `Naming: UNSUPPORTED`. JSON export is available alongside the legacy JS save (`format: "mulermoc-molecule"`, `schemaVersion: 2`); new GR/EN keys cover the diagnostics and JSON export; CSS for the two blocks.
* Plan/feedback loop documented in `docs/new-molecules-upgrade-naming-algorithm.md` (schema reference, corpus workflow, suggested guard order: principal groups -> off-chain groups -> off-chain C=C/C#C -> multi-FG layout -> elements; open: menu test-molecule badge, corpus location).
* Verified: `node --check` all `js/*-59.js`, `git diff --check`, headless decline-trace check (reason/callSite/features/snapshot), JSON export shape, 3D-gate bypass, `fDetectMolType` no-throw on S/P/amine graphs; `probe-final` and `probe-scenario-quiz` green. Owner verifies the live Submit/Accept/export/select flow. Committed `460a5a2`.

## 2026-11-26 - molecule record v3 decisions (docs-only, no version bump)
* Owner review of the exported JSON: main chains and names are computed at runtime, so storing them risks a second source of truth. Agreed principle: **store what cannot be recomputed; recompute what the current engine defines.** Geometry (4 mol blocks), provenance, oracle inputs, human verdicts and decline diagnostics are data; chains, names, components, classification and SMILES are engine output.
* **Derived data still ships in the file (Option A, owner):** a `derived` block (`engine`, `chains` per rule era per representation, `names` variants, `classification`, `smiles`), machine-written and engine-stamped, so one molecule can be audited without the app. The loader never reads it; the validator regenerates and requires a zero diff; the build fails if `derived.engine` predates the core naming version.
* **No `teach.preferredChain` (owner).** Display order is already deterministic: `fRankChainPool` ranks the candidate pool and `fHorizontalEquivalentIndex` prefers the horizontal orientation. `derived.chains` therefore stores the ranked pool (`atoms/len/fg/fgCover/anchors/multi/dbl`), which is what `mainChainPoolIdx` and scenario `chainIdx` (v47) already index.
* **Quiz multi-chain is mostly already implemented, not pending.** `fMulerQuizComparePool` compares a selection against the whole `mainChainPool`/`mainChainPool3D` and `fMulerQuizRefresh` adopts the matched candidate (`mainChainPoolIdx` + `fApplyChainStep`), so a mirrored equivalent chain already scores exact. Remaining work is verification: confirm locant/group/bond targets and `compCarbonsCount` unlocking follow the adopted chain, and add a mirrored-selection probe case if absent. `quiz.parentRule` stays a forward provision until a second rule era exists.
* **`naming` stays per-molecule** with `naming.rule` defaulting to `school-pre2013`; per-variant diagnostics wait for a second rule era.
* **Shape is rule-agnostic:** rule eras are string ids (`school-pre2013`, `iupac-2013`), never booleans, so post-2013 adds a `chainSets` key and `variants` entries instead of a schema change. Post-2013 therefore does **not** block the freeze; prove the shape with one synthetic record whose 2013 chain differs from school.
* **Ethers decompose differently per style:** common = two alkyl arms each with its own parent chain; substitutive = parent chain + alkoxy substituent. The record stores them per style. `quiz.parentRule` is a forward provision on scenario steps (default `school-pre2013`, no quiz logic yet).
* **Measured sizes** (154 molecules): 3 x 2D molfiles 0.42 MB, 3D SDF on disk 0.36 MB (155 files) -> 0.78 MB with all four forms inline, ~5.1 MB raw / ~1.3 MB gzip at 1000. Built-in `nameExamples` store no structures (`MOL2D` text + `file3D` path), which is why the current built-in JSON export is nearly empty.
* **Batch order (owner):** v59.24 ether naming -> v59.25 di/bis prefixes -> v59.26 audit + v3 decisions -> schema files/export/validator -> quiz multi-chain -> post-2013 -> corpus + release generator. Ether work was the last shape-changing naming change.
* Docs updated: `docs/MOLECULE-DATA-ROADMAP.md` (v3 record section, M0 ether batch, M1/M2 rewritten, M2b quiz multi-chain, sizes, risks, next actions), `docs/README.md`, `AGENTS.md`, `docs/new-molecules-upgrade-naming-algorithm.md` (v2 export marked provisional). No code changed; no probes run.

## 2026-11-26 - common ether systematic group labels (?v=59.24, owner request)
* Owner: common ether naming must support the same Common/Systematic substituent variants as IUPAC ethers, and each branch must be treated as a parent chain. The old code built one common-only label (`fAlkylGroupName(..., "substituent")`), returned the whole fragment as the branch chain and force-hid the toggle in common mode.
* `fGetEtherCommonParts()` now returns, per arm: `label` (school stem, unchanged euphony), `labelSys` (GR systematic), `labelSysEN` (EN systematic), `parentChain` (the arm numbering order), `attachLocant` (O attachment on that chain) and `retained`. `hasSysVariant` is true only when an arm uses a retained name, so straight-chain ethers keep the old panel (no toggle). New helpers: `fGRSysLabel()` (molview, reads `GR_SYST_SUBST`) and `fEtherSysLabelEN()` (name-en, transliterate then `EN_SYST_SUBST`).
* Behaviour: `etherNamingMode` = frame (IUPAC substitutive vs common R–O–R' + αιθέρας), `substNamingMode` = label style. Common + sys renders `προπαν-2-υλο μεθυλαιθέρας` / `propan-2-yl methyl ether`; tert-butyl gives `2-μεθυλοπροπαν-2-υλο` / `2-methylpropan-2-yl`. Symmetric retained groups take parens (`δι(προπαν-2-υλο)`); straight-chain arms keep the school name, mirroring the existing substitute-slot convention. EN uses `di(...)` rather than `bis(...)` to match the app's existing P-16.3.4(a) analogue (didactic simplification; note for a future IUPAC pass).
* Box order and ids (`comp10/11/12`) deliberately stay positional (school order): re-sorting by the systematic label would remap quiz targets and stale captures. The toggle renders when `hasSysVariant`; iupac-mode behaviour is untouched.
* Verified: `node --check` molview/name-en; `git diff --check`; headless check across isopropyl_methyl (GR/EN → `προπαν-2-υλο`/`propan-2-yl`, attach 2, parent chain [4,2,5]), tert_butyl_isopropyl (both arms mapped), diethyl_ether and ethyl_methyl_ether (no toggle, unchanged boxes); `probe-branch-quiz` and `probe-final` green. Owner verifies the live look.

## 2026-11-26 - English di-/bis- multiplying prefixes (?v=59.25, owner request)
* Owner supplied P-29.1.1–P-29.1.3: basic `di/tri/tetra` multiply **simple** substituent groups; derived `bis/tris/tetrakis` multiply **compound** substituent groups (a parent substituent carrying its own substituents) and avoid ambiguity when a basic multiplier is already in the name. Consequences: `di(propan-2-yl)` and `di(butan-2-yl)` stay (simple, internal locant), `diisopropyl`/`di-tert-butyl` stay (retained names are simple), while `2-methylpropyl`/`2-methylpropan-2-yl`/`chloromethyl`/`dimethylamino` take `bis`. The same molecule therefore has different multipliers per label style: `di-tert-butyl ether` vs `bis(2-methylpropan-2-yl) ether`.
* New `fIsCompoundSubstEN()` (name-en) is the single classifier: leading locant, hetero-decorated stem, or a basic multiplier inside an amino/imino group. Applied in `fSystematicSubstSlot` (whole-word, parenthesized `di(...)`, and a new whole-string branch for hyphenated `di-tert-butyl`/`tri-sec-butyl`, which previously produced `di-2-methylpropan-2-yl` with no parens), the common-ether symmetric multiplier (`fGetEtherCommonParts` sets `labelSysEN` = `bis`/`di`), and `fENSubstSortKey` (P-14.5.1/2: simple groups ignore the multiplier, so `di(propan-2-yl)` sorts under p; compound groups keep `bis` and sort under b).
* Greek deliberately unchanged: `fGRSystOneStem`/`fSystematicGRSubstSlot` still render `δι/τρι/τετρα` + parens for both classes (owner decision, 2026-11-26). Greek boxes and joined names are byte-identical to v59.24; only `engineEN_sys` changes.
* Verified: `node --check` name-en/molview; classifier/`fSystematicSubstSlot`/`fENSubstSortKey` checks (diisopropyl, di-sec-butyl, di-tert-butyl, diisobutyl, `di(propan-2-yl)`, `di(2-methylpropyl)`, `di(2-methylpropan-2-yl)`, dichloromethyl, dimethyl, diethyl); end-to-end `fPopulateEngineENFromGreek` on the same slots; `probe-branch-quiz` and `probe-final` green. No stored-data migration (`engineEN_sys` is rebuilt at load). `?v=59.25`.

## 2026-11-26 - decline-audit semantics + frozen v3 decisions (?v=59.26, review follow-up)
* `fNamingFeatureAudit` `group-off-chain` was semantically wrong: it tested the group's heteroatom against `mainChainAtomsList` (carbons only), so every halogen/OH/nitro was reported "off the main chain" even when correctly attached. It now checks each group atom's **host carbon** (nested arrays from ester/nitro are flattened), reports `atoms` = host carbons and `heteroAtoms` = the group atoms, and emits nothing for on-chain groups. `group-principal` now sorts by the engine's P-41 `gFunctionalGroupsOrder` instead of object insertion order.
* New `MULER_CORE_VERSION` (`core-59`) + `fMulerCoreVersion()`; the stored decline block now writes `rule: "school-pre2013"` and `engine`, so a test molecule records which rules produced its trace.
* v3 decisions frozen (docs `SCHEMA-V3-PLAN.md` / `MOLECULE-DATA-ROADMAP.md`): human verdicts in `provenance.verdicts`; `formula` = menu structural label, Hill in `derived.molecularFormula`; `oracle` = PubChem/OpenClatura/identity inputs; `ethers` structural only (labels derived); `reference.chains` hand-verified baseline vs `derived.chains` engine snapshot (same-engine diff fails, version diff reports + bless); 1-based carbons-only for chains/ethers, any element for diagnostic arrays; Node structural validator + Playwright naming audit; menu-only precompute (names, classification, search string, MuSVG thumbnails), naming still runs on selection. No runtime naming result changes.
* Verified: `node --check` all `js/*-59.js`, `git diff --check`; headless audit cases — on-chain Cl emits no `group-off-chain`, branch Cl/ketone-O/nitro report host carbon 6 (with hetero atom 7), nitro+C=C emits `nitro-multibond`, `group-principal` returns amine with groups ordered as `halogen, amine`. No probes per working mode. Committed in `de11ad4`.

## 2026-11-26 - English C9 stem + mixed-script guard (?v=59.27, owner report)
* Owner's new molecule produced `4-butyl-2-methylnonνεα-7-yn-2-ol`. The Greek C9 stem is `εννεα` (`nameMainCompList1[8]`), but `EN_STEM_GR` mapped it with the two-letter key `εν`, so `fMapFrag` (global split/join) replaced only the first two letters and left `νεα`. The key is now the full `εννεα`; the map is slot-positional, so the `εν → en` infix map was never in the way.
* Hardened the joined EN builder: after the oracle-delegation attempt, if Greek remains it returns `null` instead of storing a mixed-script name. Drafts use the `__draft__` key with no oracle entry, which is why the leak was visible there; stored molecules keep the `systematicEN` delegation.
* Verified headlessly: `fGreekFragToEN("εννεα",5)` → `non`, C8/C10 unchanged, the reported slots assemble to `4-butyl-2-methylnon-7-yn-2-ol`, an untransliterable stem with no oracle → `null`, oracle delegation still returns the stored systematic name, decane unchanged. No stored molecule has a chain ≥ C9 (checked all 154), so the corpus is unaffected. `node --check` all `js/*-59.js`, `git diff --check`. No probes per working mode. Committed in `de11ad4`.

## 2026-11-26 - Greek C9 elision (?v=59.28, owner report)
* Owner: the engine produced `εννεαάνιο`; the correct Greek is `εννεάνιο`. `_joinEuphony()` (core) only inserted a connector between two consonants, so the vowel+vowel junction `εννεα + άν` concatenated verbatim. It now drops the stem-final alpha before a vowel-initial part, scoped to `εννεα` so other stems are untouched (`δεκατριάνιο`, `εννεαδιένιο` before a consonant).
* Output: `εννεάνιο`, `1-εννεένιο`, `1-εννείνιο`; `δεκάνιο`, `δεκατριάνιο`, `1,3-εννεαδιένιο` unchanged; the substituted C9 alkyne elides too. Greek only (English `nonane` was already correct); no stored molecule has a C9 chain, so the 154 are unaffected.
* Verified with a headless engine run (stubbed JSME applet, real `fAnalyseStructure → fDetectMolType → fCalcMainChain → fGuessName`) for nonane, decane, tridecane, non-1-ene, non-1-yne, nona-1,3-diene and the substituted C9 alkyne. `node --check` all `js/*-59.js`, `git diff --check`. No probes per working mode. Committed in `de11ad4`. Note: the joined alkyne form is `εννείνιο` (tonos on the iota); the missing diaeresis was fixed in v59.29.

## 2026-11-26 - Greek ε+ι diaeresis (?v=59.29, owner report)
* Owner rule: **ε+ι = εϊ**. The v59.28 elision left the yne iota bare (`εννειν`), which reads as the `ει` diphthong. The elision branch now adds the diaeresis when the join lands on the iota: `ϊ` unaccented, `ΐ` when the infix carries the tonos.
* Output: `εννεϊνόλη`, `1-εννεΐνιο`, and the substituted C9 alkyne `4-βουτυλο-2-μεθυλο-7-εννεϊν-2-όλη`; `εννεάνιο`, `1-εννεένιο`, `1,3-εννεαδιένιο`, `δεκάνιο`, `δεκατριάνιο` unchanged. Greek only; no stored C9 chain, so the corpus is unaffected.
* Verified with the same headless engine run (nonane, nonene, nonyne, nonadiene, decane, tridecane, substituted C9 alkyne): `εννεάνιο`, `1-εννεένιο`, `1-εννεΐνιο`, `1,3-εννεαδιένιο`, `4-βουτυλο-2-μεθυλο-7-εννεϊν-2-όλη`. `node --check` all `js/*-59.js`, `git diff --check`. No probes per working mode. Committed in `de11ad4`.

## 2026-11-26 - session close (v59.29 committed, tree clean)
* Committed `de11ad4` `v59.29: C9 naming fixes, decline audit, v3 schema decisions` (14 files) — one coherent commit covering v59.26–v59.29; no push. Tree clean.
* Next session: **schema v3 freeze** — `molecules/schema.json` + human notes, the hand-written `ethyl_isopropyl_ether` sample, the synthetic `iupac-2013` sample, the v3 export (`fMolRecordV3`), the v2→v3 normalizer with the explicit field map, and the Node structural validator (`tools/muler-harness/validate-molecule.js`). The Playwright `derived` audit follows. Then quiz multi-chain verification.
* Owner decisions still open: C9 alkene form (`εννεένιο` vs `εννεαένιο`); none blocks the schema freeze. Known gaps for a later chemistry batch: `EN_SUB_GR` has no nonyl entry, `fDescribeCarbonBranches` caps branches at C8, and the C9 diaeresis rule is scoped to `εννεα` only.
* Verification record for the batch: `node --check` all `js/*-59.js`, `git diff --check`, headless naming-engine run (nonane/nonene/nonyne/nonadiene/decane/tridecane/alkynol/substituted C9), EN C9 test; no probes per working mode; owner live-verified. Docs-only handoff edits after the commit are uncommitted by design.

## 2026-11-27 - chain solve auto-solves the locants (?v=59.30, owner request)
* Owner: when the main chain is solved (or set solved), the locants must also become solved — white and interactive. New `fMulerQuizSyncChainLocants()` walks `#nameAnalysis .nameCompBox`, keeps the capable locant modes (digit-led boxes + `compNumber1/2`, `compBondPos`, `compEndNumber`, `compSuffixLocants`, `compBranchLoc2`, `comp3loc*`) and marks them solved in the run-state map for the current molecule/step scope. It runs from `fMulerQuizMarkSolved("compCarbonsCount")` and at the top of `fMulerQuizPaintSolved()`, so a chain that is set solved (restored entry) syncs too.
* Result: after the chain solve the locants lose `.quizTodo`, gain `.freeComp` (white, classic click → highlight/explain, interactive) and leave the todo, so the step can complete on the chain. `fScenarioQuizRequiredModes` keeps the v58.33 rule (locants required while the chain is unsolved); `fMulerChainSolved()` also honours `fMulerQuizIsSolved("compCarbonsCount")` so a set-solved chain no longer redirects a locant click. Selection mode and Present; authoring stays settings-only.
* Verified: `probe-scenario-quiz` green; `node --check` all `js/*-59.js`, `git diff --check`. The probe uses ethane (no locant boxes), so the owner's live check is the acceptance: 2-methylpropane, chain+locants, solve the chain → locants white/solved and interactive. Committed in v59.32.

## 2026-11-27 - locant selection UX (?v=59.31, owner request)
* Owner rules: (1) clicking a locant number shows the chain numbering only, no atom/bond highlight; (2) clicking a solved (white) name component that carries a locant also shows the numbering and highlights the locant box (green companion outline) **if that locant is open**, keeping the component's classic atom/bond highlight; (3) solving a name component in selection/quiz shows numbering only when the chain/locants are open; authoring keeps the locant-only rule.
* Implementation: `fIsLocantMode()` guards `fHighlightFG`, `fHighlightFG3D`, `fHighlightMultiBonds`, `fHighlightMultiBonds3D` and `fPaintBranchHighlightAtoms` (numbering-only locant selection, authoring included). `fLocantModeForComponent()` maps the name boxes to their locant modes (`compSecondSub1/2→compNumber1/2`, `compBondType/2→compBondPos`, `compSuffix→compSuffixLocants`, branch piece→branch locant). `fMulerQuizApplyLocantCompanion()` runs after the `fExplainNameComp` switch: when the clicked component is solved and its locant is solved/open it sets `numberingFlag`, renders the numbering and adds `.locantCompanion` to the locant box; it clears on every new selection, skips locant clicks and the quiet explain scrape. CSS: green outline on `.nameCompBox.locantCompanion`.
* Result: locant click → numbers only; solved “μεθυλο” with open “2-” → numbers + atoms/bonds + outlined “2-”; solving a component with the chain unsolved → no numbering. **Free authoring** (selection tool off): selecting any name component with a locant shows the numbering + companion outline with no solved gate; deselecting clears both. `?v=59.31`.
* Verified: `probe-scenario-quiz` green (`{failures:[],warnings:[]}`, no page errors); `node --check` all `js/*-59.js`, `git diff --check`. The probe uses ethane (no locant boxes), so the owner's live check on 2-methylpropane is the acceptance. Committed in v59.32.

## 2026-11-27 - locant companion mapping + numbering colours (?v=59.32, owner report)
* Owner report on `CC/C(C(=O)O)=C(C#CC(C)(C)C(=O)O)/C(C)C` (2-αιθυλο-3-ισοπροπυλο-6,6-διμεθυλο-2-επτεν-4-ινοδιικό οξύ): clicking “-ιν-” outlined the “-2-” double-bond locant, “ισοπροπυλο” outlined nothing, and the numbering stayed plain light blue.
* Fix 1 (`fLocantModeForComponent`): `compBranchSub1` (the first piece of the split second-substituent slot) → `compNumber2`; `compBondType2` (second multiple-bond label, the “ιν” of an en-yn) → `compEndNumber`. `compBondType` keeps `compBondPos`.
* Fix 2 (numbering emphasis): `window.__mulerLocantCompanionMode` records the companion locant; `fLocantEmphasisIndices()` falls back to the companion box when the selected mode is not itself a locant, so the numbering uses the locant colours (dark `#193F8F` on the companion locant, light `#9ac1ed` on the rest, 3D echo included). The pre-switch hook in `fExplainNameComp` clears the companion, and `fMulerQuizClearNumberingDisplay()` removes rendered numbers when a companion is not allowed.
* Fix 3: a component whose locant box is absent for the molecule (e.g. “διοικό οξύ” with no suffix locant box) now clears the previous selection's numbers instead of leaving them on screen.
* Verified headlessly on the molecule above (served `?v=59.32`): “-ιν-” → `comp7` “-4-” + 4 dark, “ισοπροπυλο” → `comp2` “-3-” + 3, “διμεθυλο” → `comp3loc` “-6,6-” + 6, “-εν-” → `comp4` “-2-” + 2, “αιθυλο” → `comp0` “2-” + 2, “διοικό οξύ” → numbers cleared, locant click “2-” → numbers only (no companion), deselect → numbers gone. `probe-final` and `probe-scenario-quiz` green, `node --check` all `js/*-59.js`, `git diff --check`. Committed in v59.32.

## 2026-11-27 - companion survives selection mode + FG suffix locant (?v=59.32 follow-up)
* Owner report: (a) solving a name component in selection/quiz shows the numbering in 3D only; (b) deselecting a solved component in selection/quiz leaves the companion outline; (c) the functional-group suffix (last name component) does not link with its locant.
* (a) The reward path renders the numbering in `fExplainNameComp`, then the selection caller repaints the SVG and wipes the text overlays (JSmol echoes survive). `fMulerNumberAid()` (the tail of `fUpdateSVG`) now replays the companion numbering when `window.__mulerLocantCompanionMode` is set — same path that keeps the locant/bond number aid alive — so the 2D numbers persist across repaints.
* (b) `fExplainNameComp`'s selection-mode guard returned before the companion hook on a deselect (`mode "none"`, not solved). The guard now clears the companion before returning and, for `none`, also clears the rendered numbering; `fMulerQuizClearNumberingDisplay()` repaints the task-driven number aid afterwards when it is still eligible.
* (c) `fLocantModeForComponent("compSuffix")` no longer assumes `compSuffixLocants`. New `fSuffixCompanionMode()`: split locants box (`comp9loc`) wins; a suffix whose own text starts with a locant (“-2-όλη”, fused branched db+tb alcohol/ketone) returns the `compSuffix` sentinel (numbering + emphasis from its own digits, no outline); otherwise `fPrincipalFGChainLocants()` computes the senior FG's chain locants (seniority list, so a prefix amine never qualifies) and the first number box carrying them is the companion (`compBondPos` / `compEndNumber` / `compNumber1`). Acids, esters, aldehydes, cyanides and nitro have no suffix locant → no companion.
* Verified headlessly: 2-βουτανόλη → `comp4` “-2-” + 2; 2-πεντανόνη → “-2-” + 2; 2-μεθυλο-1,2-προπανοδιόλη → “-1,2-” + 1,2; the enynol → `comp9loc` “-2-” + 2; 3-αμινοβουτανικό οξύ and προπανοδιικό οξύ → no companion, numbers cleared; selection mode with the suffix solved → 2D numbers + companion, deselect → both gone; reward order (explain → paint → repaint → `fUpdateSVG`) keeps the numbers. `probe-final` and `probe-scenario-quiz` green, `node --check`, `git diff --check`. Committed in v59.32.

## 2026-11-27 - aligned chain/locant quiz tags (?v=59.33, owner request)
* Owner rule: in the drawer component list (`scQuizReqList`) the main chain and all locants must share the same state — deselecting the chain frees every locant too; they are one aligned block driven by the chain.
* Implementation: new `fScenarioQuizAlignChainLocants(list, comps, onlyEscalate)` is the single normalizer. `_toggleMode` treats the chain tag as the block switch — off removes `compCarbonsCount` plus every locant mode (capable or orphan) in one step; on adds the chain and every capable locant. Locant tags are mirrors: `_tagState` paints `selected = chainRequired`, and a click only toasts the new `quizLocantFollowsChain` string, never editing `quiz.modes`. The drawer render repairs a stored locant-only set by pulling the chain in (`onlyEscalate`, keeping chain-only sets untouched so the v58.33 runtime union still derives locants), and `fScenarioQuizRequiredModes` escalates locant-only sets at runtime so Present matches the drawer. The “keep at least one component” guard still blocks freeing a block that is the only required set.
* Verified: probe-scenario-quiz gained a section 14b on `pentanone_2` (chain toggle frees the locant, locant click is a no-op, re-enabling restores both, legacy locant-only set repaired) and the full suite is green (`{failures:[],warnings:[]}`, no page errors); headless drawer walk confirmed the same plus `startMode` cleanup when the block is freed (`quiz.mode` falls back to the remaining component). `node --check` all touched scripts, `git diff --check`. `?v=59.33`. Committed in v59.35.

## 2026-11-27 - bond-type companion only on unsaturations (?v=59.34, owner report)
* Owner report on `CC(C)C(=O)C(C)C` (2,4-διμεθυλο-3-πεντανόνη): clicking “-αν-” linked to “-3-”, but the saturated connector must never link to a locant.
* Cause: `fLocantModeForComponent` mapped `compBondType` → `compBondPos` and `compBondType2` → `compEndNumber` unconditionally. Those slots are shared: for “en”/“yn” they hold the multiple-bond position, in a saturated molecule they hold the principal FG locant.
* Fix: the mapping is now chemistry-gated — `compBondType` → `compBondPos` only when `multiBondsObj.CCd` or `CCt` has an entry; `compBondType2` → `compEndNumber` only on an en-yn (both unsaturations); otherwise `null` (no companion, numbering cleared by the existing hook). FG suffixes keep their locant via `fSuffixCompanionMode`.
* Verified headlessly (`?v=59.34`): 2,4-διμεθυλο-3-πεντανόνη — “-αν-” → no companion/numbers, “one” → `comp4` “-3-” + 3, “διμεθυλο” → `comp0` “2,4-”, locant click “3-” → numbers only; 2-πεντανόνη and 2-βουτανόλη — “-αν-” → none, suffix keeps “-2-”; 2-πεντεν-1-όλη — “en” → “-2-”, “ol” → “-1-”; 4-πεντιν-2-όνη — “yn” → “-4-”, “one” → “-2-”. `probe-final` and `probe-scenario-quiz` green, `node --check`, `git diff --check`. Committed in v59.35.

## 2026-11-27 - bond locant from the rendered name (?v=59.35, owner report)
* Owner report on `C#CCC(C)=O`: “-ιν-” is not linked to “4-”.
* Cause: the Greek layout renders the triple-bond locant in `compNumber1` (“4-” = comp0) with no `compBondPos`, while the English layout uses `compBondPos` — the fixed `compBondType → compBondPos` slot can’t serve both. (The earlier v59.34 gate only decided *whether* to link, not *which* box.)
* Fix: new `fBondLocantCompanion(mode)` (molview-59) resolves the companion by chemistry: gate on C=C/C≡C (saturated “-αν-” → null), take the relevant bond set (DB for the first label, TB for the second — only on an en-yn), compute its chain locants via `bondList` + `fMainChainLocant`, then match the rendered number box by its digits, preferring `compBondPos` > `compEndNumber` > `compNumber1` > `compNumber2` > branch locants. `fLocantModeForComponent` delegates both bond-type labels to it.
* Verified headlessly in GR and EN: 4-πεντιν-2-όνη “ιν” → “4-” (GR comp0 / EN comp4) + emphasis 4, “όνη” → “-2-”, locant click → numbers only; 3-πεντεν-1-ίνιο first label → “3-”, second → “-1-”; 2-μεθυλο-2-προπενικό οξύ → bond “-2-” (not the substituent “2-”); 2-πεντανόνη / 2,4-διμεθυλο-3-πεντανόνη “-αν-” → none; προπενικό οξύ (locant omitted) → none. Corpus sweep on the working tree: 51 C=C, 31 C≡C, 20 en-yn molecules all resolve to a rendered locant box. `probe-final` and `probe-scenario-quiz` green, `node --check`, `git diff --check`. `?v=59.35`. Committed in v59.35.

## 2026-11-28 - default scenario swap (?v=59.36, owner request)
* Owner added `scenarios/Το_όνομα_της_κύριας_ανθρακικής_αλυσίδας.scenario.json` (scenarioVersion 1, author Α.Θ., 9 steps: methane naming-component walkthrough, 1ο/2ο/3ο Συνθετικό, “Ανακάλυψε το όνομα…” on propionic acid, main-chain choice on propane / 2-methylpropanoic acid / 2-methylpropene, “Ανακάλυψε την κύρια ανθρακική αλυσίδα” on 2,2-dimethylpropane) and wants it as the boot default with the old one deleted.
* Change: `MuLERMoCScenario.defaultScenarioUrl` now points at the new file; the boot comment is updated. The preload path is unchanged (S1 = the file, S2 remains the empty card, `?scenario=` deep links skip it). `git rm scenarios/Αλκάνια-Αιθάνιο-τεστ.scenario.json`; no code or probe referenced the old file.
* Docs: README (default preload, stored-scenarios table/bullet, LEARN row, baseline), PROJECT-PLAN/-GR (default scenario + preload path), LAYERS-PLAN (baseline + active list), didactic plan (default preload paragraph), CHANGELOG v59.36 bullet; the stale alkene-scenario listings are corrected to the single stored scenario.
* Verified on the served page: S1 title “Το όνομα της κύριας ανθρακικής αλυσίδας”, author Α.Θ., 9 steps, S2 empty, `fScenarioValidate` warnings `[]`; `?present=1` enters step 1 and `fScenarioPresentBegin(s1, 2)` shows “2ο Συνθετικό” on butane. `node --check` all `js/*-59.js`, `git diff --check`. `?v=59.36`. Committed in v59.36.

## 2026-11-28 - Present pick mode only with a live quiz target (?v=59.37, owner request)
* Owner rule: in presentation quiz mode the selection feature must be active only when a quizTodo component is selected; selecting a solved component must not enable select mode.
* Cause: a Present quiz step set `MulerUserSelection.active = true` and `.selecting` for the whole step, and `fMulerSelectPresentBlocked()` unblocked whenever the step still had todos — so a solved-component classic view left the canvas pickable (crosshair, hover ring, 2D/3D picks).
* Change: `fMulerSelectPresentBlocked()` now blocks in Present unless a live `MulerQuizTarget` exists (or `__mulerStudentArming` lifts the gate for an arm sequence). The name-box click that creates a target runs with the arm lift (manual arms now use the same `__mulerStudentArming` mechanism as the `startMode` auto-arm), so todos still arm; practice targets still pick. New `fMulerPresentSyncPickChrome()` syncs the `.selecting` crosshair to the gate from the selection repaint, `fMulerQuizDisarm` and the quiz apply (the unconditional `.selecting` add at apply is gone). Idle prompt, solved views and target-less states are non-pickable; the 3D picking script goes to `set picking OFF`.
* Verified headlessly on a built gated step (pentanone_2): idle → blocked true / `.selecting` false / script OFF; todo arm → target set, `.selecting` true, script `picking atom`; solve → blocked true, `.selecting` false, script OFF; solved component click → `.selected` classic view with blocked true / no crosshair; legacy all-capable step practice arm (compSuffix) → target set + picks on; after Present exit authoring is unblocked. `node --check` all touched scripts, `git diff --check`. `?v=59.37`. Committed in v59.37.

## 2026-11-30 - condensed CHn labels on vertical bonds (?v=59.38, owner report)
* Owner rule: in the condensed / condensed-zigzag 2D reps, a CHn group on a vertical bond must have the carbon atom (its centre) on the bond axis at the bond edge — not the centre of the whole group.
* Cause: `fAddHydrogens2SVG()` grew each JSME `C` label into `CHn` and shifted the text 160 units left (backplate 120) to keep the whole group centred on the atom; a vertical bond therefore pointed between the C and its H.
* Fix: the function now collects the SVG bond lines and, for a CH₂/CH₃ label whose touching bonds are **all vertical** (`|x1−x2| < 1`), keeps the unshifted JSME text x (C glyph on the bond axis) and moves the backplate with it (`+40`, width 600). Horizontal/diagonal labels keep the centred look; mixed-bond branch CH atoms stay centred; heteroatom labels are JSME-native and untouched.
* Verified headlessly: 2,2-dimethylpropane / 2-methylpropane vertical CH₃ text x = atom − 90 (axis through C, backplate +40), horizontal CH₃ unchanged; propane fully unchanged; corpus sweep in condensed over all 154 molecules (150 vertical CHn labels) → 0 text overlaps, 0 foreign bond crossings through the moved backplates; condensed-zigzag spot checks align the same way. `probe-final`, `probe-compact-main`, `probe-coverage56` green, `node --check`, `git diff --check`. `?v=59.38`. Committed in v59.38.

## 2026-12-01 - skeletal-with-CHn labels keep the C on the atom (?v=59.39, owner request)
* Owner: "in skeletal with CHn the C should be centered on bond endpoint." The CHn toggle on a skeletal molecule switches `mode2D` to `condensedZigZag`; its bonds are diagonal, so the v59.38 all-vertical test never fired and every label kept the group-centred shift (`text x − 160`), leaving the C about a third of a bond left of the atom.
* Fix in `fAddHydrogens2SVG()`: new `keepC = (mode2D === "condensedZigZag") || terminal || verticalLabel`. In zigzag every CH₂/CH₃ label keeps the unshifted JSME text x; a **terminal carbon** does so in every 2D rep.
* Follow-up (same batch, owner): terminal carbons whose single neighbour is to the **right** now render **HₙC** (H first, C on the atom, Hₙ away from the bond) in both `condensed` and `condensedZigZag`, giving the textbook `H₃C–CH₃`. `fTerminalLabelInfo()` reads the original C box + bond lines, merges double/triple lines by far-endpoint clustering (160-unit tolerance) and returns `{terminal, dx}`. The flipped C tspan carries `dy="-70"` to cancel the numbered-H subscript baseline, and the backplate is fitted to the text (10-unit margin) instead of the old 600-wide plate, so the terminal bond reaches the C. Non-terminal condensed labels keep the group-centred look.
* Verified headlessly: flipped and non-flipped C centres 16.8 units from the atom (the terminal double bond of propene straddles the atom at 45.6), plain condensed non-terminal horizontal labels remain 153.2; propene H₃C–CH=CH₂, propyne H₃C–C≡CH, ethyl_4_heptane chain ends; a 14-molecule × 2-mode sweep found 0 foreign bond crossings through the fitted backplates. `probe-final`, `probe-compact-main`, `probe-coverage56` green, `node --check`, `git diff --check`. `?v=59.39`. Owner verifies the live look.

## 2026-12-05 - Present solved-component 3D green (?v=59.40, owner report)
* Owner report: in presentation mode/quiz the 3D substitute is not highlighted green when solved (2D is).
* Cause 1 (regression from v59.37): `fMulerSelectPushState()` treats `fMulerSelectPresentBlocked()` as “Present hides the selection” and erased the 3D atom colours on every repaint. After v59.37 the block is true whenever no live quiz target exists, i.e. on every solved/classic display, so the shared atom-colour channel lost the component green. It now erases only when there is actual 3D pick paint (`sel.atoms3D`/`bonds3D`) and no classic `.selected` display.
* Cause 2: the SDF load tail (`select all; color atoms none` + init-3 style) clears any paint issued before the model finishes loading (pre-solved step entry / revisit). New `fMulerPresentSolved3DFlush()` repaints the selected solved/classic component once the 3D analysis is fresh (no target, no arming; `__mulerQuizReward` lets `fExplainNameComp` through its selection guard), and the load script now ends with `javascript "fMulerAfter3DLoad()"` — a page callback that runs after the queued load+init clears and calls the Present flush, the authoring sticky flush and the scenario pending-highlight hook.
* Verified headlessly with a temporary Playwright probe (deleted): dimethyl-2,4-pentanone-3, `compSecondSub1` quiz step; solved display after a forced late `fLoadMol3D()` → last 3D colour script is the green `X79dc6d` set (`atomno=6,7`), and a classic solved-box click after the load is green again. `probe-scenario-quiz`, `probe-final`, `probe-compact-main` green, `node --check`, `git diff --check`. `?v=59.40`. Committed in v59.40.

## 2026-12-22 - schema v3 JSON layer (?v=59.41, owner request)
* Owner: step 3 of the data plan after the name baseline; JSON implementation is a fresh start (no stored v2 JSON), so no v2 -> v3 normalizer.
* Added `molecules/schema.json` (JSON Schema draft 2020-12, strict fields) and samples `molecules/samples/ethyl_isopropyl_ether.json` (structures, ether common/substitutive decomposition, reference chains, derived) and `molecules/samples/synthetic-rule-era.json` (synthetic `iupac-2013` derived chain [1,2,4] vs school [1,2,3], valid without a 2013 algorithm).
* `js/mulermoc-nom-molview-59.js`: new `fMolRecordHillFromMolText()` and `fMolRecordV3(rec)`; `fMolDraftJsonRecord` delegates to the v3 builder. The v2 flat payload is replaced outright; legacy `.js` custom save untouched. Bundle becomes `{format:"mulermoc-molecule-bundle", schemaVersion:3, engine, generatedAt, count, molecules}`. Fresh draft records carry no `mainChain_*`; when present (legacy) they map to `reference.chains.school-pre2013` and a one-element `derived.chains` pool. Custom `ethers` blocks are only carried when present (no fake decomposition); fresh draft ether export has no `ethers` block yet.
* Added `tools/muler-harness/validate-molecule.js` (pure Node, no npm dependency): strict field whitelists, file/bundle duplicate keys, V2000 parse + valence, carbon chain/simple-path checks, condensed=expanded, Hill formula from explicit atoms + implicit H against every readable representation, ether attachLocant/parentChain checks + no label text, reference vs derived (same engine = error; older derived engine = warning report), naming unsupported contract. `--bless` remains M4.
* Version: `?v=59.41` (14 HTML refs), `MULER_CORE_VERSION` v59.41; docs banners updated. Name baseline committed separately in `6d72268` (names only; chains removed by owner request).
* Verified: `node --check` molview + validator; `validate-molecule.js molecules/samples` -> 2 passed; headless v3 export (single `custom_export_1.json` + bundle) validates; breakage tests fail with clear errors (wrong formula, out-of-range chain atom, ether label key, future derived.engine, schemaVersion 2; older engine mismatch only warns); `git diff --check`. No naming/core probes needed (naming untouched).

## 2026-12-22 - JSON-only export + dev JSON sandbox (?v=59.42, owner request)
* Owner: remove the JS export now, build M3 next; JSON button should use the old JS export icon.
* Removed `#saveMolBtn`, `fMolDraftSaveAllCustom`, `fMolDraftDownloadBundle`, `fMolDraftDownloadSingle`, `fMolDraftFileSlug`, `fMolDraftCommentSafe` and their strings; boot loader for existing `MULERMOC_*.js` files unchanged. Export JSON uses `${svgSaveMol}` (`MuLERIcons.saveMolecule`). Accept toast now points to Export JSON.
* Added `js/mulermoc-nom-record-59.js` (`window.MulerRecord` + `module.exports`): shared parse/valence/Hill/`checkRecord`/`inspectPayload`; `validate-molecule.js` is now a thin Node CLI over it. Samples' Greek names/taxonomy fixed (earlier shell-generated sample text had `?` placeholders; now UTF-8 Greek).
* Added dev sandbox in `molview-59`: `#loadJsonBtn` (upload icon) → hidden file input → `fMolJsonSandboxFilePicked` accepts single record/bundle, validates via `MulerRecord.inspectPayload`, checks live/sandbox key collisions, stores in `window.MulerJsonSandbox`, runs `fMolDraftSandboxAnalyse` on the condensed mol (captures currentMolName, GR/EN sys variants, classification, Hill), restores the previous display, and renders a floating panel with errors/warnings, stored-vs-engine comparison, proposed/oracle names, decline diagnostics, Discard and Promote. Promote maps v3 → live custom record shape and marks it new so Export JSON writes it. CSS: `.jsonSandbox*` in `css/jsme-nick-59.css`.
* Fixed `fMolRecordV3` honoring a systematic name identical to school (`engineEN_sys` set by `fSelectMol`): sys entries are now emitted only when different.
* Version: `?v=59.42` (15 HTML refs incl. record script), `MULER_CORE_VERSION` v59.42; docs banners updated.
* Verified headlessly: no `#saveMolBtn`; export JSON button innerHTML has the `saveMolecule` viewBox (94 -4 800 800); load button has upload viewBox; sample load → panel open, ok, engine names `2-αιθοξυπροπάνιο` / `2-ethoxypropane`, Hill `C5H12O`, live selection restored to ethane; duplicate load rejected (sandbox collision), live-key sample rejected (live collision), invalid JSON shown; synthetic sample promotes → live/custom registry + new key, Export JSON downloads v3 validating under `validate-molecule.js`; no page errors; `node --check`, `git diff --check`. No naming/core logic change (probe suite unchanged).

## 2026-12-22 - M2b quiz multi-chain verification (+v59.44 title-bar follow-up)
* Owner manual Present pass (2026-12-22, all pass): mirrored/alternate chains on 2,2-dimethylpropane, 3-ethylpentane, 2-ethylbut-1-ene, 2-methylpropanoic acid; numbering/locants/group/bond targets follow the adopted chain; `compCarbonsCount` unlock after adoption; `quiz.parentRule` remains deferred.
* Added `probe-scenario-quiz.js` section 24 (v59.45 test label, no app version bump): dimethyl_2_2_propane reversed chain is exact; ethyl_3_pentane alternate equivalent chain is adopted (`mainChainPoolIdx` + `mainChainAtomsList`), `__mulerChainSolved` set, `compNumber1` locant solved/free, required `compSecondSub1` stays open and resolves to the unused arm, then solves. Probe green with all existing assertions.
* Roadmap M2b checkboxes + acceptance updated; harness README updated. Docs/probe only; tree also contains uncommitted v59.44 title-bar icon/CSS work committed separately (`e9a9f06`).

## 2026-12-22 - M4 Playwright naming audit + --bless (`audit-naming.js`, harness work)
* Added `tools/muler-harness/audit-naming.js`: loads each v3 record's 2D molfiles into a temp app key in the real browser page (`fLoadMol2D`), captures the engine's GR/EN names (school + systematic via `fPopulateEngineENFromGreek`), classification, Hill formula and the ranked 2D chain pools (condensed/expanded/skeletal; `mainChainPool` → `atoms/len/fg/fgCover/anchors/multi/dbl`), removes the temp key, and compares against stored `derived` + `reference.chains`.
* Rules: same-engine diff = failure; older/missing derived engine = report; reference mismatch compares 2D regenerated primary chains; threeD chain pool is preserved and compared to reference like the validator. `--bless` writes regenerated `derived` (keeping non-school rule pools/names such as synthetic `iupac-2013`), re-stamps 2D `reference.chains` and appends a `reference.history` entry (`at`, `action:"bless"`, `engine`, `fromEngine`, `changedReps`). `--report <file.json>` writes the JSON report; oracle/proposed name comparison is printed + included as `nameReview` (informational). Schema/shared validator accept `reference.history`.
* Samples blessed to v59.42 engine: ethyl_isopropyl_ether derived chain `anchors` corrected to 1 (reference unchanged); synthetic-rule-era school pool/baseline updated to actual engine primary `[1,2,5]` per 2D rep while `iupac-2013` `[1,2,4]` is preserved (still deliberately different).
* Verified: `audit-naming.js molecules/samples` -> 2 passed (report file writes); injected same-engine name mismatch -> FAIL exit 1; older engine -> REPORT exit 0 -> `--bless` -> PASS with reference history; missing derived -> REPORT -> `--bless` -> PASS + validator; unsupported naming record -> REPORT -> bless -> PASS/validator; oracle/proposed review lines appear on a temp copy; `node --check`, `git diff --check`, `validate-molecule.js molecules/samples` pass.

## 2026-12-22 - M5 dev per-file molecule loader (?v=59.46)
* Added `js/mulermoc-nom-loader-59.js` (loaded after data + record scripts): tries `/api/molecules` (harness `server.js` endpoint lists `molecules/builtin/**/*.json`; never `incoming/`), then `molecules/index.json`, else bundled mode. Validates each fetched v3 record with `MulerRecord.inspectPayload` (coreVersion from `window.MULER_CORE_VERSION`), converts v3 → live record (`fV3ToLive`: names/classification/oracle/provenance/naming, `structure2D_*`, `sdf3D`, `mainChain_*`/`mainChain3D` hydrated from `reference.chains` else `derived.chains[rep][0].atoms`), merges into `nameExamples`/`window.MOL2D` and builds `window.menuIndex` (`fV3ToMenuIndex`: names, formula, Hill, carbonCount, classification, aliases, normalized search, thumbRef). Loaded keys override same-key built-ins; bad files recorded in `MulerDevLoader.failed`/errors without blocking.
* Gate: `window.MulerDataReady` promise; `window.fWhenMulerDataReady`; `jsmeOnLoad` wrapper waits and calls `fJsmeOnLoadBody`; `fScenarioWhenReady` waits on the promise before deep links. `window.nameExamples` aliases the data object. Menu builder uses `fMenuMeta(key)` (`window.menuIndex` preferred, record fallback) for grouping sorting/carbonCount/formula.
* Verified headlessly (server restarted for new endpoint): no builtin files → `MulerDevLoader.mode = bundled`, 154 molecules, 154 menu rows, no errors; temporary `molecules/builtin/` with overridden ethyl sample + new synthetic-rule-era + malformed `bad.json` → mode files, 2 loaded, 1 failed with JSON error, 155 molecules/menu rows, `menuIndex` entries (names/formula/classification/search), v3 provenance author applied, `mainChain_*` = [1,2,5], `?mol=synthetic-rule-era` deep link selected + named `2,2-διμεθυλoπροπάνιο`, no page errors; temporary files removed. `probe-final`, `probe-scenario-quiz`, `probe-name-baseline` green (154 compared, 0 diffs); all `js/*-59.js` node --check; `git diff --check`.

## 2026-12-22 - M6 migrate the 154 built-ins to molecules/builtin/*.json (v59.46 working tree)
* Added `tools/muler-harness/migrate-builtins.js` (VM-loads `data_59.js`, reads `window.MOL2D` + `mols/nomeclature-moc2/*_3D.sdf`): wrote 154 v3 JSON files (`molecules/builtin/<key>.json`, ~1.44 MB) with condensed/expanded/skeletal molfiles, inline 3D SDF + `file` path, provenance status `verified`, oracle defaults, and `reference.chains` from stored `mainChain_*` (`source: "v59 data (hand-verified)"`; 144 records; 10 had no stored chains).
* Schema/record module: `representations.skeletal` is now optional (methane has no stored skeletal MOL; `mainChain_Skeletal` omitted); `parseMol` accepts 2 legacy 3D SDFs with a tagless counts line (`aminobutanoic_acid_3`, `pentyn_4_one_2`). Audit: 2D pool is rotated so the displayed horizontal chain is index 0; `derived.smiles` captured from the raw condensed molfile (`smiles()`); audit now compares smiles; `applyBless` history entries record `previous` chains.
* Ran pre-bless audit: 154 reports (missing derived), 21 reference chain diffs on 11 molecules (equivalent reversed/alternate chains: bromopropane_2, butene_2, dihydroxybutanedioic_acid_2_3, dimethyl_2_2_butane, dimethyl_2_2_propane, ethyl_3_dimethyl_4_5_hexadiene_1_4, isobutyl_isopropyl_ether, nitropropane_2, propanetriol, propanone, tert_butyl_isopropyl_ether, ...). `audit-naming.js molecules/builtin --bless` then filled derived and blessed 2D references (old chains kept in history.previous); after bless audit 154 passed; `validate-molecule.js molecules/builtin` 154 passed. Samples re-blessed (synthetic school primary back to displayed [1,2,3]; iupac-2013 [1,2,4] preserved).
* Parity headless: dev loader mode `files`, expected 154, loaded 154, failed 0, menu 154 rows, menuIndex 154; files-mode vs bundled (route-aborted `/api/molecules`) menu ids + formulas identical; `probe-name-baseline` 154 compared 0 diffs (with files loaded); `probe-final`, `probe-scenario-quiz` green; `node --check` all `js/*-59.js` + tools; `git diff --check`.
* Roadmap M6 ticked + acceptance, progress/immediate actions, AGENTS live tree/JSON loader invariant, CHANGELOG v59.46 bullet extended, harness README (migrate tool, audit rotation/smiles). Builtin files uncommitted (154 new JSON files + tool/doc updates).

## 2026-12-22 - inline-3D custom JSON fix + Firefox Arial 2D labels (v59.47–v59.48)
* Bug report: two custom v3 JSON files placed in `molecules/builtin/` loaded with the dev loader, but JSmol showed `unrecognized file format for .../mols/nomeclature-moc2/custom_3_4_dimethylnonane_3D.sdf`. Cause: `fInitData()` unconditionally set `file3D = "mols/nomeclature-moc2/<key>_3D.sdf"` for every `nameExamples` key, overriding custom records' inline `sdf3D` (their `threeD.mol` holds the full SDF text and no `file` path); `fLoadMol3D()` prefers `file3D` over inline. Fix: only set the legacy default path when both `file3D` and `sdf3D` are absent. `?v=59.47` (16 refs). Verified headlessly: both custom JSONs load files mode (`loaded: 156` incl. the two customs), `file3D: null`, inline SDF used, 3D analysis fresh (35 and 44 atoms), no page/console errors; migrated `ethyl_isopropyl_ether` + `methane` keep `file3D` paths and load.
* Bug report: 2D labels render Times New Roman in Firefox locally while Brave shows Arial. Cause: JSME SVG `<text>` carries `font-family="Helvetica"`; Windows Brave/Chrome alias Helvetica→Arial, Firefox falls back to serif. Fix: CSS override in `css/jsme-nick-59.css` for `#jsmeNomeclatureSVG text` and `tspan` → `Arial, Helvetica, sans-serif !important`. `?v=59.48` (16 refs). Verified computed style in headless Chrome: Arial stack on both text and tspan (attribute remains Helvetica).
* Docs sync: AGENTS invariants (inline 3D vs path; 2D fonts), CHANGELOG v59.47/v59.48 bullets + ?v=59.48, SESSION-NOTES pointer + this entry, roadmap status/README/harness banners to v59.48. Uncommitted tree still contains the full v59.44–v59.48 batch (loader, 154 builtin JSONs, migrate/audit tools, schema/samples, docs).
