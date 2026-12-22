#!/usr/bin/env node
// audit-naming.js — M4 Playwright naming audit for schema-v3 molecule records
// (v59.45). Regenerates the engine output (names, classification, Hill formula,
// 2D ranked chain pools) in the real browser app and compares it with the
// stored `derived` block and `reference.chains`.
//
//   node tools/muler-harness/audit-naming.js <file-or-folder> [...]
//   node tools/muler-harness/audit-naming.js <path> --report report.json
//   node tools/muler-harness/audit-naming.js <path> --bless
//
// Rules:
// - same-engine diff (stored derived.engine == core) = failure;
// - older/newer engine stamp or missing derived = report (run --bless);
// - reference.chains[rule][rep] compared with regenerated pool[0].atoms for the
//   2D reps (threeD is JSmol-dependent and not regenerated; its stored pool is
//   preserved and compared with reference like the validator);
// - --bless writes the regenerated `derived` and re-stamps `reference` (2D
//   reps) with a history entry.
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");
const recTools = require(path.resolve(__dirname, "..", "..", "js", "mulermoc-nom-record-59.js"));

const CHROME = process.env.MULER_CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = process.env.MULER_BASE || "http://localhost:8901";
const CORE_FILE = path.resolve(__dirname, "..", "..", "js", "mulermoc-nom-core-59.js");
function readCoreVersion() {
  try {
    const t = fs.readFileSync(CORE_FILE, "utf8");
    const m = /MULER_CORE_VERSION\s*=\s*"([^"]+)"/.exec(t);
    return m ? m[1] : null;
  } catch (e) { return null; }
}
const CORE_VERSION = readCoreVersion();

function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
function canonical(v) {
  if (Array.isArray(v)) return v.map(canonical);
  if (isObj(v)) {
    const o = {};
    for (const k of Object.keys(v).sort()) o[k] = canonical(v[k]);
    return o;
  }
  return v;
}
function deepEqual(a, b) { return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b)); }
function clone(v) { try { return v == null ? v : JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }
function today() { try { return new Date().toISOString().slice(0, 10); } catch (e) { return null; } }

function listJsonFiles(dir) {
  const out = [];
  (function walk(d) {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (ent.isFile() && /\.json$/i.test(ent.name) && ent.name !== "schema.json" && ent.name !== "index.json") out.push(p);
    }
  })(dir);
  return out.sort();
}

// Runs inside the page. Loads a temporary registry entry from the v3 record's
// 2D molfiles, runs the real engine for condensed/expanded/skeletal, captures
// the output and removes the temp entry.
function pageAuditRecord(arg) {
  var payload = arg.payload, tmpKey = arg.tmpKey;
  var out = { ok: false, names: null, classification: null, chains: {}, decline: null, modeLoaded: {} };
  try {
    try { mainChainMode = "algorithmic"; } catch (eM) {}
    selectedMol = tmpKey;
    var reps = payload.representations || {};
    var margins = {};
    nameExamples[tmpKey] = {
      key: tmpKey,
      formula: payload.formula,
      structure2D_Condensed: reps.condensed ? reps.condensed.mol : null,
      structure2D_Expanded: reps.expanded ? reps.expanded.mol : null,
      structure2D_Skeletal: reps.skeletal ? reps.skeletal.mol : null,
    };
    try {
      window.MOL2D = window.MOL2D || {};
      window.MOL2D[tmpKey] = {
        condensed: reps.condensed ? reps.condensed.mol : null,
        expanded: reps.expanded ? reps.expanded.mol : null,
        skeletal: reps.skeletal ? reps.skeletal.mol : null,
      };
    } catch (eMol) {}
    var modes = [["condensed", "_2D_Condensed"], ["expanded", "_2D_Expanded"]];
    if (reps.skeletal) modes.push(["skeletal", "_2D_Skeletal"]);
    for (var i = 0; i < modes.length; i++) {
      var m = modes[i][0], suf = modes[i][1];
      try { mode2D = m; modeSuffix = suf; } catch (eMode) {}
      try { fLoadMol2D(); } catch (eLoad) {}
      out.modeLoaded[m] = (typeof mode2D !== "undefined") ? mode2D : null;
      var pool = (typeof mainChainPool !== "undefined" && Array.isArray(mainChainPool)) ? mainChainPool : [];
      // schema contract: derived.chains[rep][0] is the displayed chain. The
      // engine's fHorizontalEquivalentIndex moves mainChainPoolIdx to the
      // displayed (horizontal) equivalent; rotate it to index 0 for the record.
      var poolIdx = (typeof mainChainPoolIdx === "number") ? mainChainPoolIdx : 0;
      if (poolIdx > 0 && poolIdx < pool.length) pool = pool.slice(poolIdx).concat(pool.slice(0, poolIdx));
      out.chains[m] = pool.map(function (p) {
        return {
          atoms: (p && Array.isArray(p.chain)) ? p.chain.slice() : [],
          len: (p && typeof p.len === "number") ? p.len : ((p && p.chain) ? p.chain.length : 0),
          fg: (p && p.fg != null) ? p.fg : null,
          fgCover: (p && typeof p.fgCover === "number") ? p.fgCover : 0,
          anchors: (p && typeof p.anchors === "number") ? p.anchors : 0,
          multi: (p && typeof p.multi === "number") ? p.multi : 0,
          dbl: (p && typeof p.dbl === "number") ? p.dbl : 0,
        };
      });
      if (m === "condensed") {
        try { out.classification = (typeof fGetMoleculeClassification === "function") ? fGetMoleculeClassification() : (nameExamples[tmpKey].classification || null); } catch (eCls) { out.classification = null; }
        if (payload.unsupported) {
          try { fGuessName(); } catch (eDecl) {
            if (eDecl && eDecl.mulerDecline) out.decline = { reason: eDecl.mulerDecline.reason || null, callSite: eDecl.mulerDecline.callSite || null, engine: eDecl.mulerDecline.engine || null };
          }
        } else {
          try {
            var nm = {};
            nm.gr = String((typeof currentMolName !== "undefined" ? currentMolName : "") || "");
            nm.grSys = null;
            try {
              if (typeof fGreekSysSlots === "function" && typeof fJoinGreekSysName === "function") {
                var slots = fGreekSysSlots();
                if (slots) { var gs = fJoinGreekSysName(slots); if (gs && gs !== nm.gr) nm.grSys = gs; }
              }
            } catch (eGS) {}
            nm.en = null;
            try { if (typeof fPopulateEngineENFromGreek === "function") nm.en = fPopulateEngineENFromGreek(tmpKey); } catch (eEN) {}
            nm.enSys = null;
            try {
              if (typeof fPopulateEngineENFromGreek === "function") {
                var es = fPopulateEngineENFromGreek(tmpKey, "sys");
                if (es && es !== nm.en) nm.enSys = es;
              }
            } catch (eENS) {}
            nm.delegated = !!nameExamples[tmpKey].engineDelegated;
            out.names = nm;
          } catch (eNames) { out.names = null; }
        }
        // Capture the drawn SMILES from the RAW condensed molfile (the
        // annotated [C] render adds brackets); do it last so the engine pass
        // above is untouched.
        try {
          if (reps.condensed && reps.condensed.mol && typeof jsmeNomeclatureApplet !== "undefined" && jsmeNomeclatureApplet) {
            jsmeNomeclatureApplet.readMolFile(reps.condensed.mol);
            if (typeof jsmeNomeclatureApplet.getSmiles === "function") out.smiles = jsmeNomeclatureApplet.getSmiles() || null;
            else if (typeof jsmeNomeclatureApplet.smiles === "function") out.smiles = jsmeNomeclatureApplet.smiles() || null;
          }
        } catch (eSm) { out.smiles = null; }
      }
    }
    out.ok = true;
  } catch (eAll) { out.error = String((eAll && eAll.message) || eAll); }
  try { delete nameExamples[tmpKey]; } catch (eDel) {}
  try { if (window.MOL2D && window.MOL2D[tmpKey]) delete window.MOL2D[tmpKey]; } catch (eDel2) {}
  return out;
}

function normalizeSchoolNames(list) {
  const arr = Array.isArray(list) ? list : [];
  return arr.filter((n) => n && typeof n === "object" && (n.rule || "school-pre2013") === "school-pre2013").map((n) => ({
    lang: n.lang || null,
    rule: "school-pre2013",
    substStyle: n.substStyle || "school",
    etherStyle: n.etherStyle || null,
    representation: n.representation || "condensed",
    chain: (typeof n.chain === "number") ? n.chain : 0,
    text: (typeof n.text === "string") ? n.text : "",
    delegated: !!n.delegated,
  })).sort((a, b) => ((a.lang || "") + ":" + (a.substStyle || "") + ":" + (a.etherStyle || "")).localeCompare((b.lang || "") + ":" + (b.substStyle || "") + ":" + (b.etherStyle || "")));
}

function buildGeneratedNames(rec, pageRes) {
  if (!pageRes || !pageRes.names || !pageRes.ok) return [];
  const nm = pageRes.names;
  const isEther = !!(pageRes.classification && pageRes.classification.chemicalClass === "ethers");
  const out = [];
  const add = (lang, text, style, delegated) => {
    if (!text) return;
    const e = { lang: lang, rule: "school-pre2013", substStyle: style, representation: "condensed", chain: 0, text: String(text) };
    if (isEther) e.etherStyle = "iupac";
    if (delegated) e.delegated = true;
    out.push(e);
  };
  add("gr", nm.gr, "school", false);
  if (nm.grSys && nm.grSys !== nm.gr) add("gr", nm.grSys, "sys", false);
  add("en", nm.en, "school", !!nm.delegated);
  if (nm.enSys && nm.enSys !== nm.en) add("en", nm.enSys, "sys", false);
  return out;
}

function normName(s) {
  try {
    return String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  } catch (e) { return String(s == null ? "" : s).toLowerCase().trim(); }
}

function buildNameReview(rec, pageRes) {
  const out = {};
  const p = (isObj(rec.provenance) ? rec.provenance : {});
  const o = (isObj(rec.oracle) ? rec.oracle : {});
  const names = normalizeSchoolNames(buildGeneratedNames(rec, pageRes));
  const pick = (lang, style) => { const e = names.find((n) => n.lang === lang && n.substStyle === style); return e ? e.text : ""; };
  const gr = pick("gr", "school"), grSys = pick("gr", "sys"), en = pick("en", "school"), enSys = pick("en", "sys");
  if (p.proposedName) out.proposed = { value: p.proposedName, matchesGr: normName(p.proposedName) === normName(gr) };
  const oracle = [];
  const add = (field, val) => { if (typeof val === "string" && val.trim()) oracle.push({ field, value: val, matchesEn: normName(val) === normName(en), matchesEnSys: !!enSys && normName(val) === normName(enSys), matchesGr: normName(val) === normName(gr) }); };
  if (isObj(o.pubchem)) { add("pubchem.iupac", o.pubchem.iupac); add("pubchem.systematic", o.pubchem.systematic); add("pubchem.title", o.pubchem.title); }
  if (isObj(o.openclatura)) add("openclatura.name", o.openclatura.name);
  if (oracle.length) out.oracle = oracle;
  return Object.keys(out).length ? out : null;
}

function buildRegeneratedDerived(rec, pageRes) {
  const old = (isObj(rec.derived)) ? rec.derived : null;
  const oldChains = (old && isObj(old.chains)) ? old.chains : {};
  const generatedNames = buildGeneratedNames(rec, pageRes);
  const regen = {};
  regen.engine = CORE_VERSION;
  let formula = null;
  try {
    const mol = (rec.representations && rec.representations.expanded && rec.representations.expanded.mol) ||
      (rec.representations && rec.representations.condensed && rec.representations.condensed.mol) || null;
    if (mol) { const parsed = recTools.parseMol(mol); if (parsed && !parsed.error) formula = recTools.hillFromMol(parsed); }
  } catch (eF) { formula = null; }
  regen.molecularFormula = formula !== null ? formula : (old && old.molecularFormula !== undefined ? old.molecularFormula : null);
  const school = {};
  if (pageRes && pageRes.chains) {
    if (pageRes.chains.condensed) school.condensed = pageRes.chains.condensed;
    if (pageRes.chains.expanded) school.expanded = pageRes.chains.expanded;
    if (pageRes.chains.skeletal) school.skeletal = pageRes.chains.skeletal;
  }
  if (oldChains["school-pre2013"] && oldChains["school-pre2013"].threeD) school.threeD = oldChains["school-pre2013"].threeD;
  const newChains = { "school-pre2013": school };
  for (const rule of Object.keys(oldChains)) if (rule !== "school-pre2013") newChains[rule] = oldChains[rule];
  regen.chains = newChains;
  const names = generatedNames.slice();
  if (old && Array.isArray(old.names)) {
    for (const n of old.names) if (n && typeof n === "object" && n.rule && n.rule !== "school-pre2013") names.push(n);
  }
  regen.names = names;
  regen.classification = (pageRes && pageRes.classification) ? pageRes.classification : ((old && old.classification) || {});
  const oldSmiles = (old && old.smiles !== undefined) ? old.smiles : null;
  const oracleSmiles = (rec.oracle && rec.oracle.identity && rec.oracle.identity.smiles != null) ? rec.oracle.identity.smiles : null;
  regen.smiles = (pageRes && pageRes.smiles) ? pageRes.smiles : (oldSmiles !== null ? oldSmiles : oracleSmiles);
  if (old && old.ethers !== undefined) regen.ethers = old.ethers;
  return regen;
}

function auditRecord(rec, pageRes) {
  const diffs = [];
  const notes = [];
  const old = (isObj(rec.derived)) ? rec.derived : null;
  const oldEngine = old ? old.engine : null;
  const sameEngine = !!(old && oldEngine === CORE_VERSION);
  if (!old) {
    diffs.push({ kind: "missing", field: "derived", stored: null, regenerated: "(regenerated)" });
    notes.push("derived block missing (run --bless to write regenerated derived)");
  } else {
    if (oldEngine !== CORE_VERSION) {
      diffs.push({ kind: "engine", field: "engine", stored: oldEngine, regenerated: CORE_VERSION });
      notes.push("engine changed " + oldEngine + " -> " + CORE_VERSION + " (report; run --bless to re-stamp)");
    }
    const regen = buildRegeneratedDerived(rec, pageRes);
    if (!deepEqual(old.molecularFormula, regen.molecularFormula)) diffs.push({ kind: "derived", field: "molecularFormula", stored: old.molecularFormula, regenerated: regen.molecularFormula });
    if (!deepEqual(old.smiles, regen.smiles)) diffs.push({ kind: "derived", field: "smiles", stored: old.smiles, regenerated: regen.smiles });
    if (!deepEqual(old.classification, regen.classification)) diffs.push({ kind: "derived", field: "classification", stored: old.classification, regenerated: regen.classification });
    const oldSchoolNames = normalizeSchoolNames(old.names);
    const newSchoolNames = normalizeSchoolNames(regen.names);
    if (!deepEqual(oldSchoolNames, newSchoolNames)) diffs.push({ kind: "derived", field: "names", stored: oldSchoolNames, regenerated: newSchoolNames });
    const oldSchoolChains = (old.chains && isObj(old.chains["school-pre2013"])) ? old.chains["school-pre2013"] : {};
    for (const rep of ["condensed", "expanded", "skeletal"]) {
      if (!regen.chains["school-pre2013"] || !regen.chains["school-pre2013"][rep]) continue;
      if (!deepEqual(oldSchoolChains[rep], regen.chains["school-pre2013"][rep])) {
        diffs.push({ kind: "derived", field: "chains.school-pre2013." + rep, stored: oldSchoolChains[rep] || null, regenerated: regen.chains["school-pre2013"][rep] });
      }
    }
    if (oldSchoolChains.threeD !== undefined) notes.push("threeD chain pool preserved (JSmol-dependent, not regenerated)");
  }
  // reference comparison (2D regenerated + preserved threeD)
  const ref = (isObj(rec.reference) && isObj(rec.reference.chains)) ? rec.reference.chains : null;
  const refSchool = (ref && isObj(ref["school-pre2013"])) ? ref["school-pre2013"] : null;
  const regenChainsSchool = (rec.derived && rec.derived.chains && rec.derived.chains["school-pre2013"]) || null;
  const regenForCompare = buildRegeneratedDerived(rec, pageRes);
  const newSchool = regenForCompare.chains["school-pre2013"] || {};
  if (refSchool) {
    for (const rep of ["condensed", "expanded", "skeletal"]) {
      if (!refSchool[rep] || !newSchool[rep] || !newSchool[rep][0]) continue;
      const regenAtoms = newSchool[rep][0].atoms;
      if (!deepEqual(refSchool[rep], regenAtoms)) {
        diffs.push({ kind: "reference", field: "reference.chains.school-pre2013." + rep, stored: refSchool[rep], regenerated: regenAtoms });
      }
    }
    if (refSchool.threeD && old && old.chains && old.chains["school-pre2013"] && old.chains["school-pre2013"].threeD && old.chains["school-pre2013"].threeD[0]) {
      const old3 = old.chains["school-pre2013"].threeD[0].atoms;
      if (!deepEqual(refSchool.threeD, old3)) diffs.push({ kind: "reference", field: "reference.chains.school-pre2013.threeD (stored derived, not regenerated)", stored: refSchool.threeD, regenerated: old3 });
    }
  }
  if (old && oldEngine !== CORE_VERSION) {
    // engine version changed: all diffs are reports, never failures
    return { status: "report", sameEngine: false, oldEngine: oldEngine, diffs: diffs, notes: notes };
  }
  if (!old) return { status: "report", sameEngine: false, oldEngine: null, diffs: diffs, notes: notes };
  const failDiff = diffs.some((d) => d.kind === "derived" || d.kind === "reference");
  return { status: failDiff ? "fail" : "pass", sameEngine: sameEngine, oldEngine: oldEngine, diffs: diffs, notes: notes };
}

function applyBless(rec, pageRes, audit) {
  const regen = buildRegeneratedDerived(rec, pageRes);
  let changed = false;
  if (!deepEqual(rec.derived, regen)) { rec.derived = regen; changed = true; }
  // reference: update school-pre2013 2D reps + history entry
  const dateToday = today();
  const oldRef = isObj(rec.reference) ? clone(rec.reference) : null;
  const ref = oldRef || { source: "audit-naming --bless", verifiedAt: dateToday, chains: {} };
  if (!isObj(ref.chains)) ref.chains = {};
  if (!isObj(ref.chains["school-pre2013"])) ref.chains["school-pre2013"] = {};
  const schoolRef = ref.chains["school-pre2013"];
  const newSchool = (regen.chains && regen.chains["school-pre2013"]) || {};
  const changedReps = [];
  const previous = {};
  for (const rep of ["condensed", "expanded", "skeletal"]) {
    const atoms = (newSchool[rep] && newSchool[rep][0]) ? newSchool[rep][0].atoms : null;
    if (!atoms) continue;
    if (!deepEqual(schoolRef[rep], atoms)) { previous[rep] = schoolRef[rep]; schoolRef[rep] = atoms.slice(); changedReps.push(rep); }
  }
  const hist = Array.isArray(ref.history) ? ref.history.slice() : [];
  const entry = { at: new Date().toISOString(), action: "bless", engine: CORE_VERSION, fromEngine: audit && audit.oldEngine ? audit.oldEngine : null, changedReps: changedReps, previous: previous };
  hist.push(entry);
  ref.history = hist;
  if (dateToday) ref.verifiedAt = dateToday;
  if (!deepEqual(rec.reference, ref)) { rec.reference = ref; changed = true; }
  return { changed, changedReps, entry };
}

function printResult(r) {
  const prefix = (r.status === "pass" && r.blessed && r.blessed.changed) ? "BLESSED" : r.status.toUpperCase();
  const line = prefix + " " + r.key + " [" + r.label + "]";
  console.log(line);
  for (const n of (r.notes || [])) console.log("  note: " + n);
  for (const d of (r.diffs || [])) {
    const stored = (typeof d.stored === "string") ? d.stored : JSON.stringify(d.stored);
    const regen = (typeof d.regenerated === "string") ? d.regenerated : JSON.stringify(d.regenerated);
    console.log("  " + d.kind + " " + d.field + ": stored " + String(stored).slice(0, 160) + " | regenerated " + String(regen).slice(0, 160));
  }
  if (r.nameReview) {
    if (r.nameReview.proposed) console.log("  name-review proposed: " + (r.nameReview.proposed.matchesGr ? "matches" : "differs") + " (" + r.nameReview.proposed.value + ")");
    for (const o of (r.nameReview.oracle || [])) {
      const m = o.matchesEn ? "matches EN" : (o.matchesEnSys ? "matches EN-sys" : (o.matchesGr ? "matches GR" : "differs"));
      console.log("  name-review " + o.field + ": " + m + " (" + o.value + ")");
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  let bless = false, reportPath = null;
  const paths = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--bless") bless = true;
    else if (args[i] === "--report") { reportPath = args[++i] || null; }
    else if (args[i].indexOf("--report=") === 0) reportPath = args[i].slice(9);
    else paths.push(args[i]);
  }
  if (!paths.length) {
    console.error("usage: node audit-naming.js <file-or-folder> [...] [--bless] [--report file.json]");
    process.exit(2);
  }
  const docs = [];
  for (const a of paths) {
    const abs = path.resolve(a);
    let st;
    try { st = fs.statSync(abs); } catch (e) { docs.push({ file: a, error: "path not found" }); continue; }
    const files = st.isDirectory() ? listJsonFiles(abs) : [abs];
    for (const f of files) {
      const label = path.relative(process.cwd(), f) || f;
      let parsed;
      try { parsed = JSON.parse(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")); }
      catch (e) { docs.push({ file: label, error: "invalid JSON: " + e.message }); continue; }
      docs.push({ file: label, abs: f, data: parsed, isBundle: !!(isObj(parsed) && parsed.format === "mulermoc-molecule-bundle") });
    }
  }

  const launchOpts = {};
  try { if (fs.existsSync(CHROME)) launchOpts.executablePath = CHROME; } catch (e) {}
  let b;
  try { b = await chromium.launch(launchOpts); }
  catch (e) { console.error("FAIL cannot launch browser: " + ((e && e.message) || e)); process.exit(1); }
  const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
  const pageErrors = [];
  p.on("pageerror", (e) => pageErrors.push(String(e.message).slice(0, 200)));
  try {
    await p.goto(BASE + "/mulermoc-nom-59.html?lang=gr&mol=ethane", { waitUntil: "load", timeout: 60000 });
    await p.waitForFunction(() => {
      try { return typeof fLoadMol2D === "function" && typeof nameExamples === "object" && !!document.querySelector("#jsmeNomeclatureSVG svg") && typeof jsmeNomeclatureApplet !== "undefined" && !!jsmeNomeclatureApplet; }
      catch (e) { return false; }
    }, { timeout: 30000 });
    await p.waitForTimeout(900);
  } catch (e) {
    console.error("FAIL page ready timeout: " + ((e && e.message) || e));
    try { await b.close(); } catch (e2) {}
    process.exit(1);
  }

  const results = [];
  const tmpKey = "__audit_tmp__";
  for (const doc of docs) {
    if (doc.error) { results.push({ file: doc.file, label: doc.file, key: "-", status: "fail", diffs: [{ kind: "file", field: "file", stored: null, regenerated: doc.error }], notes: [] }); continue; }
    const entries = doc.isBundle
      ? Object.keys(doc.data.molecules || {}).map((k) => ({ key: k, rec: doc.data.molecules[k], label: doc.file + "#" + k }))
      : [{ key: (isObj(doc.data) && doc.data.key) || path.basename(doc.file).replace(/\.json$/i, ""), rec: doc.data, label: doc.file }];
    let docChanged = false;
    for (const ent of entries) {
      const rec = ent.rec;
      if (!isObj(rec) || rec.schemaVersion !== 3) {
        results.push({ file: doc.file, label: ent.label, key: ent.key, status: "fail", diffs: [{ kind: "file", field: "schemaVersion", stored: isObj(rec) ? rec.schemaVersion : null, regenerated: 3 }], notes: [] });
        continue;
      }
      const payload = {
        formula: rec.formula,
        representations: rec.representations,
        unsupported: !!(rec.naming && rec.naming.status === "unsupported"),
      };
      let pageRes = null;
      try { pageRes = await p.evaluate(pageAuditRecord, { payload: payload, tmpKey: tmpKey }); }
      catch (e) { pageRes = { ok: false, error: String((e && e.message) || e) }; }
      if (!pageRes || !pageRes.ok) {
        results.push({ file: doc.file, label: ent.label, key: ent.key, status: "fail", diffs: [{ kind: "engine", field: "engine run", stored: null, regenerated: (pageRes && pageRes.error) || "failed" }], notes: [] });
        continue;
      }
      const audit = auditRecord(rec, pageRes);
      if (pageRes.decline && rec.naming && rec.naming.reason && pageRes.decline.reason && pageRes.decline.reason !== rec.naming.reason) {
        audit.diffs.push({ kind: "derived", field: "naming.reason", stored: rec.naming.reason, regenerated: pageRes.decline.reason });
        if (audit.status === "pass") audit.status = "fail";
      }
      let blessInfo = null;
      if (bless && audit.status !== "pass") {
        try {
          blessInfo = applyBless(rec, pageRes, audit);
          if (blessInfo.changed) docChanged = true;
        } catch (eB) { audit.diffs.push({ kind: "file", field: "bless", stored: null, regenerated: String((eB && eB.message) || eB) }); audit.status = "fail"; }
        if (audit.diffs.some((d) => d.kind === "file")) audit.status = "fail";
        else if (blessInfo) audit.status = "pass";
      }
      results.push({ file: doc.file, label: ent.label, key: ent.key, status: audit.status, sameEngine: audit.sameEngine, oldEngine: audit.oldEngine, diffs: audit.diffs, notes: audit.notes, nameReview: buildNameReview(rec, pageRes), blessed: blessInfo });
    }
    if (bless && docChanged) {
      try {
        fs.writeFileSync(doc.abs, JSON.stringify(doc.data, null, 2) + "\n", "utf8");
      } catch (eW) {
        results.push({ file: doc.file, label: doc.file, key: "-", status: "fail", diffs: [{ kind: "file", field: "write", stored: null, regenerated: String((eW && eW.message) || eW) }], notes: [] });
      }
    }
  }
  await b.close();
  for (const r of results) printResult(r);
  let pass = 0, report = 0, fail = 0;
  for (const r of results) { if (r.status === "pass") pass++; else if (r.status === "report") report++; else fail++; }
  console.log("\n" + pass + " passed, " + report + " report(s), " + fail + " failed" + (CORE_VERSION ? " (core " + CORE_VERSION + ")" : "") + (bless ? " [--bless]" : ""));
  if (pageErrors.length) console.log("PAGEERRORS:" + JSON.stringify(pageErrors));
  if (reportPath) {
    try {
      fs.writeFileSync(path.resolve(reportPath), JSON.stringify({ engine: CORE_VERSION, generatedAt: new Date().toISOString(), bless: bless, pass: pass, report: report, fail: fail, pageErrors: pageErrors, results: results }, null, 1) + "\n", "utf8");
      console.log("report: " + reportPath);
    } catch (eR) { console.log("FAIL report write: " + ((eR && eR.message) || eR)); fail++; }
  }
  if (fail || pageErrors.length) process.exitCode = 1;
}
main().catch((e) => { console.error("FAIL " + ((e && e.stack) || e)); process.exit(1); });
