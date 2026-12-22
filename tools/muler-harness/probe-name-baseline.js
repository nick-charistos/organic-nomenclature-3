// probe-name-baseline: record every built-in molecule's engine names and
// variants in name-baseline.json and report any later change.
//
//   node probe-name-baseline.js            compare against name-baseline.json
//   node probe-name-baseline.js --bless    rewrite the baseline from the live tree
//   node probe-name-baseline.js --verbose  print the full report
//
// Captured per molecule (v59.40 engine, Greek default):
//   gr            Greek substitutive name (currentMolName, school form)
//   grSys         Greek systematic subst variant, only when it differs
//   en            engineEN (school transliteration), null when untransliterable
//   enSys         engineEN_sys, only when it differs from en
//   grCommon      Greek common ether frame (αιθέρας), ethers only
//   grCommonSys   Greek common frame with systematic arm labels, ethers with retained arms
//   enCommon      English common ether frame, ethers only
//   enCommonSys   English common frame with systematic arm labels, when it differs
//
// Names only: main-chain selection is not recorded here (see the v3 record's
// reference.chains / derived.chains for that).
// The baseline records what the engine says today, not a verdict on it.
// Suspicious entries (empty, mixed script, missing variant) are listed as
// warnings; they never fail the comparison. --bless rewrites the file.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");
const CHROME = process.env.MULER_CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = process.env.MULER_BASE || "http://localhost:8901";
const BASELINE = path.join(__dirname, "name-baseline.json");
const BLESS = process.argv.includes("--bless");
const VERBOSE = process.argv.includes("--verbose");

function capture(key) {
  try {
    selectedMol = key;
    mode2D = "condensed";
    modeSuffix = "_2D_Condensed";
    fLoadMol2D();
    const ex = nameExamples[key];
    const rec = {
      gr: String(currentMolName || ""),
      en: null,
    };
    const grSys = (function () {
      try {
        var slots = (typeof fGreekSysSlots === "function") ? fGreekSysSlots() : null;
        if (!slots) return null;
        var joined = (typeof fJoinGreekSysName === "function") ? fJoinGreekSysName(slots) : null;
        return (joined && joined !== rec.gr) ? joined : null;
      } catch (e) { return null; }
    })();
    if (grSys) rec.grSys = grSys;

    try { fPopulateEngineENFromGreek(key); } catch (e) {}
    try { fPopulateEngineENFromGreek(key, "sys"); } catch (e) {}
    rec.en = (ex && ex.engineEN) ? String(ex.engineEN) : null;
    if (ex && ex.engineEN_sys && ex.engineEN_sys !== ex.engineEN) rec.enSys = String(ex.engineEN_sys);

    // Ethers: common frame (labels) in both styles and both languages.
    const cp = (function () {
      try { return (typeof fGetEtherCommonParts === "function") ? fGetEtherCommonParts() : null; } catch (e) { return null; }
    })();
    if (cp && cp.parts && cp.parts.length) {
      const gkV = ["α", "ε", "η", "ι", "ο", "υ", "ω", "ά", "έ", "ή", "ί", "ό", "ύ", "ώ"];
      const isCons = function (ch) {
        try { return /[\u0370-\u03ff\u1f00-\u1fff]/u.test(ch) && gkV.indexOf(ch) < 0; } catch (e) { return false; }
      };
      const joinGR = function (labels) {
        return labels.reduce(function (acc, part) {
          if (!part) return acc;
          if (acc === "") return part;
          const lastCh = acc[acc.length - 1], firstCh = part[0];
          if (isCons(lastCh) && isCons(firstCh)) {
            const connector = ((lastCh === "π" || lastCh === "τ" || lastCh === "ξ") && firstCh === "δ") ? "α" : "ο";
            return acc + connector + part;
          }
          return acc + part;
        }, "");
      };
      const buildGR = function (sys) {
        const labels = cp.parts.map(function (p) {
          if (p.kind === "ether") return p.label || "αιθέρας";
          if (sys && p.labelSys) return p.labelSys;
          return p.label;
        });
        return joinGR(labels);
      };
      const buildEN = function (sys) {
        const ws = cp.parts.map(function (p) {
          if (p.kind === "ether") return "ether";
          if (sys && p.labelSysEN) return p.labelSysEN;
          const lab = p.label || "";
          const w = /[\u0370-\u03ff\u1f00-\u1fff]/.test(lab) ? fMulerENCommonLabel(lab) : lab;
          return (w && !/[\u0370-\u03ff\u1f00-\u1fff]/.test(w)) ? w : null;
        });
        if (ws.some(function (w) { return !w; })) return null;
        let words = ws.slice(0, -1);
        if (words.length >= 2 && /^(di|tri|tetra)$/i.test(words[0])) words = [words[0] + words[1]].concat(words.slice(2));
        return words.join(" ") + " " + ws[ws.length - 1];
      };
      try {
        rec.grCommon = String(currentMolCommonName || "") || buildGR(false);
        if (cp.hasSysVariant) {
          const s = buildGR(true);
          if (s && s !== rec.grCommon) rec.grCommonSys = s;
        }
        const enC = buildEN(false);
        if (enC) rec.enCommon = enC;
        if (cp.hasSysVariant) {
          const enS = buildEN(true);
          if (enS && enS !== rec.enCommon) rec.enCommonSys = enS;
        }
      } catch (e) {}
    }

    return { rec: rec };
  } catch (e) {
    return { error: String((e && e.message) || e) };
  }
}

function suspicious(key, r) {
  const out = [];
  const grk = /[\u0370-\u03ff\u1f00-\u1fff]/;
  const bad = /(undefined|null|NaN)/;
  if (!r.gr) out.push("empty Greek name");
  else {
    if (!grk.test(r.gr)) out.push("Greek name has no Greek letters");
    if (bad.test(r.gr)) out.push("Greek name has placeholder text");
    if (/\s{2,}|^\s|\s$/.test(r.gr)) out.push("Greek name has stray spaces");
  }
  if (r.en == null) out.push("no engine English name");
  else {
    if (grk.test(r.en)) out.push("English name has Greek letters");
    if (bad.test(r.en)) out.push("English name has placeholder text");
    if (!r.en.trim()) out.push("empty English name");
  }
  for (const v of ["grSys", "enSys", "grCommon", "grCommonSys", "enCommon", "enCommonSys"]) {
    if (r[v] == null) continue;
    if (!String(r[v]).trim() || bad.test(r[v])) out.push(v + " has placeholder/empty text");
    if ((v === "enSys" || v === "enCommon" || v === "enCommonSys") && grk.test(r[v])) out.push(v + " has Greek letters");
    if (/-\s|\s-|^\s|\s$/.test(String(r[v]))) out.push(v + " has stray hyphen/space (" + r[v] + ")");
  }
  const isEther = /αιθ[έε]ρ/.test(r.grCommon || "") || !!r.enCommon;
  if (isEther && !r.grCommon) out.push("ether without common name");
  if (!isEther && (r.grCommon || r.enCommon)) out.push("non-ether with common frame");
  return out;
}

(async () => {
  const launchOpts = {};
  try { if (fs.existsSync(CHROME)) launchOpts.executablePath = CHROME; } catch (e) {}
  const b = await chromium.launch(launchOpts);
  const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e.message).slice(0, 200)));
  await p.goto(BASE + "/mulermoc-nom-59.html?lang=gr&mol=ethane", { waitUntil: "load", timeout: 60000 });
  await p.waitForFunction(() => {
    try { return typeof fLoadMol2D === "function" && typeof nameExamples === "object" && !!document.querySelector("#jsmeNomeclatureSVG svg"); }
    catch (e) { return false; }
  }, { timeout: 30000 });
  await p.waitForTimeout(800);

  const keys = await p.evaluate(() => Object.keys(nameExamples).sort());
  const core = await p.evaluate(() => (typeof MULER_CORE_VERSION === "string" ? MULER_CORE_VERSION : (typeof fMulerCoreVersion === "function" ? fMulerCoreVersion() : "?")));
  const molecules = {};
  const warnings = [];
  const failures = [];
  for (const key of keys) {
    const res = await p.evaluate(capture, key);
    if (res.error) { failures.push(key + ": " + res.error); continue; }
    molecules[key] = res.rec;
    const w = suspicious(key, res.rec);
    if (w.length) warnings.push(key + ": " + w.join("; "));
  }
  await b.close();

  const payload = { format: "mulermoc-name-baseline", version: 1, core, count: Object.keys(molecules).length, molecules };

  if (failures.length) {
    console.log(JSON.stringify({ committed: false, core, captured: payload.count, failures, errs }, null, 1));
    process.exitCode = 1;
    return;
  }

  if (BLESS) {
    fs.writeFileSync(BASELINE, JSON.stringify(payload, null, 1) + "\n", "utf8");
    console.log(JSON.stringify({
      blessed: path.basename(BASELINE), core, count: payload.count,
      bytes: fs.statSync(BASELINE).size,
      warnings: warnings.length, warningList: warnings, pageErrors: errs,
    }, null, 1));
    return;
  }

  if (!fs.existsSync(BASELINE)) {
    console.log(JSON.stringify({ error: "no name-baseline.json — run with --bless first", core, count: payload.count }, null, 1));
    process.exitCode = 1;
    return;
  }
  const old = JSON.parse(fs.readFileSync(BASELINE, "utf8").replace(/^\uFEFF/, ""));
  const oldMol = (old && old.molecules) || {};
  const diffs = [];
  const allKeys = Array.from(new Set(Object.keys(oldMol).concat(Object.keys(molecules)))).sort();
  for (const key of allKeys) {
    if (!(key in molecules)) { diffs.push({ key, change: "removed" }); continue; }
    if (!(key in oldMol)) { diffs.push({ key, change: "added" }); continue; }
    const a = oldMol[key], c = molecules[key];
    const fields = Array.from(new Set(Object.keys(a).concat(Object.keys(c)))).sort();
    for (const f of fields) {
      const av = JSON.stringify(a[f] === undefined ? null : a[f]);
      const cv = JSON.stringify(c[f] === undefined ? null : c[f]);
      if (av !== cv) diffs.push({ key, field: f, from: a[f] === undefined ? null : a[f], to: c[f] === undefined ? null : c[f] });
    }
  }
  const report = {
    compared: allKeys.length,
    baselineCore: old.core || null, currentCore: core,
    baselineCount: Object.keys(oldMol).length, currentCount: payload.count,
    diffs: diffs.length,
    diffList: VERBOSE ? diffs : diffs.slice(0, 60),
    warnings: warnings.length,
    warningList: VERBOSE ? warnings : warnings.slice(0, 40),
    pageErrors: errs,
  };
  console.log(JSON.stringify(report, null, 1));
  if (errs.length || diffs.length) process.exitCode = 1;
})().catch((e) => { console.error("FAIL " + ((e && e.stack) || e)); process.exit(1); });
