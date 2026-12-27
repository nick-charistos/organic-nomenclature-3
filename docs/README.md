# Docs index

Current tree is **v59** (`mulermoc-nom-59.html`, `?v=59.51`). This page separates
current guidance from historical records.

## Current / source of truth

- [CHANGELOG.md](CHANGELOG.md) — versioned change record.
- [SESSION-NOTES.md](SESSION-NOTES.md) — cross-machine resume pointer and recent
  working notes.
- [didactic-scenario-plan.md](didactic-scenario-plan.md) — scenario schema,
  authoring flow, Present/Practice layers.
- [learning-activities-Plan.md](learning-activities-Plan.md) — scenario quiz
  contract and activity families.
- [LAYERS-PLAN.md](LAYERS-PLAN.md) — LEARN → EXPLORE-lite → PRACTICE → PLAY
  contracts and research logging.
- [MOLECULE-DATA-ROADMAP.md](MOLECULE-DATA-ROADMAP.md) — dual-mode molecule
  data plan: per-file JSON in development, generated bundle + menu index for
  the closed ~1000-molecule release. Frozen record shape is **v3** (all four mol
  blocks, `provenance`, `oracle`, `naming.rule`, engine-stamped `derived`
  block); v59.41 shipped `molecules/schema.json`, the v3 export
  (`fMolRecordV3`) and the Node validator; the old v2 export is retired, and
  v59.42 removed the legacy JS export and added the dev JSON sandbox
  (shared `js/mulermoc-nom-record-59.js` rules); v59.46 adds the dev per-file
  loader (`/api/molecules` / `molecules/index.json`, `MulerDataReady`,
  `menuIndex`, bundled fallback); v59.46 also migrated the 154 built-ins to
  `molecules/builtin/*.json`, v59.47 fixes inline-3D custom JSON loading and
  v59.48 forces Arial on 2D SVG labels in Firefox. **M7** (v60 pre-release) adds
  `tools/muler-harness/build-release.js` and the generated closed static build
  (`mulermoc-nom-60.html` + `js/*-60.js`, `molecules/index.json`); v59.49 adds
  the menu display modes (formula/name/skeletal), in-place search and
  closed-build dev-UI hiding (M9); v59.50 changes the Greek C9 alkene to
  `εννεαένιο` (`MULER_CORE_VERSION` v59.50, release `60-59.50-e3f5da1c`);
  v59.51 adds circled 2D locant/pick badges (`MULER_NUMBER_BASE_FONT`), the
  3D SVG numbering overlay (locants + picks) with high-res PNG export
  compositing, and the light-blue 1px-border menu row selection style.
- [SCHEMA-V3-PLAN.md](SCHEMA-V3-PLAN.md) — the v3 record contract (decisions
  locked in v59.26; M1+M2 implemented in v59.41): schema files, v3 export,
  validator checks, samples and open questions (no v2 normalizer).
- [TEAM-COLLABORATION-PLAN.md](TEAM-COLLABORATION-PLAN.md) — roadmap,
  proposals, structured opinions, decision register and GitHub workflow for
  the supervisor/student/colleague team.
- [REVIEW-V58.md](REVIEW-V58.md), [REVIEW-SCENARIO-QUIZ-58.md](REVIEW-SCENARIO-QUIZ-58.md)
  — accepted quiz/scenario decisions.
- [PROJECT-PLAN.md](PROJECT-PLAN.md) — product/research plan (English canonical).
- [PROJECT-PLAN-GR.md](PROJECT-PLAN-GR.md) — Greek stakeholder version.
- [RESEARCH-PLAN.md](RESEARCH-PLAN.md) — research design, RQs and theory.
- [NAMING-FLOWCHART.md](NAMING-FLOWCHART.md),
  [NAMING-FLOWCHART-DETAILED.md](NAMING-FLOWCHART-DETAILED.md) — current naming
  algorithm walkthroughs.
- [new-molecules-upgrade-naming-algorithm.md](new-molecules-upgrade-naming-algorithm.md)
  — engine test molecules: the v59.23 accept-and-diagnose contract, the
  `naming` record schema, the test-corpus workflow and the guard upgrade order.
- [CHEM-LIBRARIES.md](CHEM-LIBRARIES.md) — chemistry/cheminformatics library
  survey.
- [JSMOL-3D-NUMBERING-OVERLAY.md](JSMOL-3D-NUMBERING-OVERLAY.md) — reference
  notes (idea capture, not adopted) on Yiannis' Molecular GPS JSmol 3D
  atom-numbering approach (SVG overlay driven by `{*}.sx.all`/`{*}.sy.all`),
  for a possible later MuLERMoCs stage.
- [TEACHER-GUIDE-EN.md](TEACHER-GUIDE-EN.md) — English-mode teacher guide.

Root project instructions live in [`../AGENTS.md`](../AGENTS.md); the product
baseline is [`../README.md`](../README.md).

## Archive (historical only)

Superseded plans, handoffs, reviews, thesis notes and import procedures are in
[archive/](archive/README.md). They document how the project got here; do not
use them as current guidance.
