// build-release.js: M7 release generator (closed static build).
// Reads molecules/builtin/*.json (v3), validates with the shared MulerRecord
// rules, runs the naming engine + JSME/MuSVG in headless Chrome and writes the
// closed static release files:
//   js/molecules-60.js      records in live shape (no derived block; file3D
//                           paths kept; inline SDF only when no file path)
//   js/menu-index-60.js     one precomputed menu entry per molecule
//   js/menu-thumbs-60.js    precomputed skeletal SVG thumbnails (lazy chunk)
//   molecules/index.json    manifest for static dev (M5 fallback)
//   mulermoc-nom-60.html    closed entry page (no dev loader / no fetch)
//
// Usage: node tools/muler-harness/build-release.js [--out-dir <repo root>]
// Needs the harness server on MULER_BASE (default http://localhost:8901) and a
// local Chrome (MULER_CHROME). Exit code 1 on any validation/engine error.
"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const crypto = require("crypto");
const { chromium } = require("playwright-core");
const ROOT = path.resolve(__dirname, "..", "..");
const RecordMod = require(path.join(ROOT, "js", "mulermoc-nom-record-59.js"));
const CHROME = process.env.MULER_CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = process.env.MULER_BASE || "http://localhost:8901";
const BUILTIN = path.join(ROOT, "molecules", "builtin");
const SRC_HTML = path.join(ROOT, "mulermoc-nom-59.html");
const OUT_HTML = path.join(ROOT, "mulermoc-nom-60.html");

function readCoreVersion() {
  const t = fs.readFileSync(path.join(ROOT, "js", "mulermoc-nom-core-59.js"), "utf8");
  const m = /MULER_CORE_VERSION\s*=\s*"([^"]+)"/.exec(t);
  if (!m) throw new Error("MULER_CORE_VERSION not found");
  return m[1];
}
function readAppVersion() {
  const t = fs.readFileSync(SRC_HTML, "utf8");
  const m = /\?v=(\d+\.\d+)/.exec(t);
  return m ? m[1] : "0";
}

// Greek -> Latin transliteration for the search string (roadmap: Greek->Latin
// transliteration appended so a Latin keyboard finds Greek names).
function grToLatin(s) {
  let t = String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  t = t.replace(/ου/g, "ou").replace(/αι/g, "ai").replace(/ει/g, "ei").replace(/οι/g, "oi")
    .replace(/αυ/g, "av").replace(/ευ/g, "ev").replace(/μπ/g, "b").replace(/ντ/g, "d")
    .replace(/γκ/g, "g").replace(/γγ/g, "ng").replace(/τσ/g, "ts").replace(/τζ/g, "tz");
  const map = {
    α: "a", β: "v", γ: "g", δ: "d", ε: "e", ζ: "z", η: "i", θ: "th", ι: "i", κ: "k", λ: "l",
    μ: "m", ν: "n", ξ: "x", ο: "o", π: "p", ρ: "r", σ: "s", ς: "s", τ: "t", υ: "y", φ: "f",
    χ: "ch", ψ: "ps", ω: "o", ά: "a", έ: "e", ή: "i", ί: "i", ό: "o", ύ: "y", ώ: "o", ϊ: "i", ϋ: "y", ΐ: "i", ΰ: "y",
  };
  let out = "";
  for (const ch of t) out += (map[ch] !== undefined ? map[ch] : ch);
  return out;
}
function normSearch(s) {
  let t = String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  t = t.replace(/ς/g, "σ").replace(/[^a-z0-9\u0370-\u03ff]+/g, " ").replace(/\s+/g, " ").trim();
  const lat = grToLatin(t).replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  return lat && lat !== t ? t + " " + lat : t;
}

function listRecords() {
  const files = fs.readdirSync(BUILTIN).filter((f) => /\.json$/i.test(f) && f !== "index.json" && f !== "schema.json").sort();
  return files.map((f) => {
    const full = path.join(BUILTIN, f);
    const key = f.replace(/\.json$/i, "");
    const rec = JSON.parse(fs.readFileSync(full, "utf8").replace(/^\uFEFF/, ""));
    return { file: f, key, rec };
  });
}

function validateRecords(records, coreVersion) {
  const failed = [];
  for (const it of records) {
    let ins = null;
    try {
      ins = RecordMod.inspectPayload(it.rec, { label: it.file, coreVersion: coreVersion, expectedKey: it.key });
    } catch (e) { failed.push({ key: it.key, errors: ["validation threw: " + String((e && e.message) || e)] }); continue; }
    const errs = [];
    for (const e of (ins.errors || [])) errs.push(String(e));
    for (const r of (ins.records || [])) for (const e of (r.errors || [])) errs.push(String(e));
    if (errs.length) failed.push({ key: it.key, errors: errs });
  }
  return failed;
}

// ---- page-side record builder (runs in headless Chrome) -------------------
// Loads the record's 2D mols into a temp registry entry, runs the real engine
// (condensed), captures names/classification, renders the skeletal thumbnail
// with JSME/MuSVG, then removes the temp entry.
async function pageBuildRecord(arg) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const rec = arg.payload, key = arg.key, tmp = "__rel_" + key;
  const out = { key, errors: [] };
  try {
    out.live = window.MulerDevLoader && typeof window.MulerDevLoader.fV3ToLive === "function"
      ? window.MulerDevLoader.fV3ToLive(rec)
      : null;
    if (!out.live) out.errors.push("fV3ToLive unavailable");
    else if (out.live.file3D) out.live.sdf3D = null; // path-backed 3D stays lazy

    const reps = rec.representations || {};
    mainChainMode = "algorithmic";
    selectedMol = tmp;
    nameExamples[tmp] = {
      key: tmp,
      formula: rec.formula,
      structure2D_Condensed: reps.condensed ? reps.condensed.mol : null,
      structure2D_Expanded: reps.expanded ? reps.expanded.mol : null,
      structure2D_Skeletal: reps.skeletal ? reps.skeletal.mol : null,
    };
    window.MOL2D = window.MOL2D || {};
    window.MOL2D[tmp] = {
      condensed: reps.condensed ? reps.condensed.mol : null,
      expanded: reps.expanded ? reps.expanded.mol : null,
      skeletal: reps.skeletal ? reps.skeletal.mol : null,
    };

    mode2D = "condensed"; modeSuffix = "_2D_Condensed";
    fLoadMol2D();
    const names = { gr: String(currentMolName || ""), grSys: "", en: "", enSys: "" };
    try {
      if (typeof fGreekSysSlots === "function" && typeof fJoinGreekSysName === "function") {
        const slots = fGreekSysSlots();
        if (slots) { const gs = fJoinGreekSysName(slots); if (gs && gs !== names.gr) names.grSys = gs; }
      }
    } catch (e) {}
    try { if (typeof fPopulateEngineENFromGreek === "function") names.en = String(fPopulateEngineENFromGreek(tmp) || ""); } catch (e) {}
    try {
      if (typeof fPopulateEngineENFromGreek === "function") {
        const es = fPopulateEngineENFromGreek(tmp, "sys");
        if (es && es !== names.en) names.enSys = String(es);
      }
    } catch (e) {}
    let cls = null;
    try { cls = (typeof fGetMoleculeClassification === "function") ? fGetMoleculeClassification() : null; } catch (e) {}
    out.names = names;
    out.classification = cls;

    // Thumbnail from the stored skeletal MOL (same JSME/MuSVG path as the app).
    let thumb = null;
    if (reps.skeletal && reps.skeletal.mol) {
      mode2D = "skeletal"; modeSuffix = "_2D_Skeletal";
      fLoadMol2D();
      await sleep(650);
      try {
        const svg = document.querySelector("#jsmeNomeclatureSVG svg");
        const g = svg ? svg.querySelector("g") : null;
        if (g) {
          let k = 0.06666666666666667;
          const m = /scale\(([-\d.eE]+)\)/.exec(g.getAttribute("transform") || "");
          if (m) k = parseFloat(m[1]);
          const bg = g.querySelector("rect");
          if (bg && bg.parentNode) bg.parentNode.removeChild(bg);
          const bb = g.getBBox();
          if (bb && (bb.width > 0 || bb.height > 0)) {
            const padPx = 4;
            let vx = bb.x * k - padPx, vy = bb.y * k - padPx;
            let vw = bb.width * k + 2 * padPx, vh = bb.height * k + 2 * padPx;
            // single bonds / linear molecules: keep a sane minimum box (a
            // horizontal line has height 0; a vertical one width 0)
            if (vw < 16) { vx -= (16 - vw) / 2; vw = 16; }
            if (vh < 12) { vy -= (12 - vh) / 2; vh = 12; }
            // Constant display scale across molecules (viewBox units are at the
            // applet's shared scale k), capped to fit the menu row box. Avoids
            // per-molecule tight-viewBox normalization: small structures stay
            // compact and large ones are not over-shrunk relative to them.
            const THUMB_SCALE = 0.5, THUMB_MAX_W = 180, THUMB_MAX_H = 84;
            const sc = Math.min(THUMB_SCALE, THUMB_MAX_W / vw, THUMB_MAX_H / vh);
            const W = Math.max(1, Math.round(vw * sc));
            const H = Math.max(1, Math.round(vh * sc));
            const f = (n) => (Math.round(n * 100) / 100);
            // Transparent background: the menu row's hover/selected background
            // must show through (inner white label masks inside g stay).
            thumb = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + f(vx) + " " + f(vy) + " " + f(vw) + " " + f(vh) +
              '" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid meet">' +
              '<g transform="scale(' + k + ')">' + g.innerHTML + "</g></svg>";
          }
        }
      } catch (eThumb) { /* formula-only fallback */ }
    }
    out.thumb = thumb;
  } catch (e) {
    out.errors.push(String((e && e.message) || e));
  }
  try { delete nameExamples[tmp]; } catch (e) {}
  try { if (window.MOL2D) delete window.MOL2D[tmp]; } catch (e) {}
  // clear the applet so the next record starts clean
  try { if (typeof jsmeNomeclatureApplet !== "undefined" && jsmeNomeclatureApplet && typeof jsmeNomeclatureApplet.clear === "function") jsmeNomeclatureApplet.clear(); } catch (e) {}
  return out;
}

function buildMenuEntry(it, res, coreVersion) {
  const rec = it.rec;
  const live = res.live || {};
  const d = rec.derived || {};
  const cls = res.classification || live.classification || d.classification || {};
  const pc = (rec.oracle && rec.oracle.pubchem) || {};
  const aliases = Array.isArray(rec.aliases) ? rec.aliases.slice() : [];
  const grS = res.names && res.names.gr || live.grName || "";
  const grSys = (res.names && res.names.grSys) || "";
  const enS = (res.names && res.names.en) || live.engineEN || "";
  const enSys = (res.names && res.names.enSys) || "";
  const pin = pc.systematic || pc.iupac || null;
  const hill = d.molecularFormula || null;
  const id = (rec.oracle && rec.oracle.identity) || {};
  const parts = [grS, grSys, enS, enSys, pin || "", rec.formula || "", hill || "", cls.seriesKey || "", cls.chemicalClass || "", cls.taxonomy || "", live.smiles || d.smiles || "", id.smiles || "", id.canonicalSmiles || ""];
  for (const a of aliases) parts.push(a);
  if (pc.cid != null) parts.push(String(pc.cid));
  return {
    key: it.key,
    engine: coreVersion,
    formula: rec.formula || "",
    molecularFormula: hill,
    carbonCount: (cls && cls.carbonCount != null) ? cls.carbonCount : null,
    names: {
      gr: { school: grS, systematic: grSys },
      en: { school: enS, systematic: enSys, pin: pin },
    },
    classification: cls,
    aliases: aliases,
    search: normSearch(parts.join(" ")),
    thumbRef: res.thumb ? it.key : null,
  };
}

function jsStr(s) { return JSON.stringify(s); }

function buildClosedHtml(srcHtml, dataVersion, appVersion) {
  let html = srcHtml;
  const dataRe = /<script src="js\/jsme-nick-nomeclature-moc2-data_59\.js\?v=[^"]*"><\/script>/;
  if (!dataRe.test(html)) throw new Error("data script tag not found in " + SRC_HTML);
  html = html.replace(dataRe,
    '<script src="js/molecules-60.js?v=' + dataVersion + '"></script>\n' +
    '<script src="js/menu-index-60.js?v=' + dataVersion + '"></script>');
  // drop the dev-only record validation + fetch loader
  html = html.replace(/[ \t]*<script src="js\/mulermoc-nom-record-59\.js\?v=[^"]*"><\/script>\r?\n?/, "");
  html = html.replace(/[ \t]*<script src="js\/mulermoc-nom-loader-59\.js\?v=[^"]*"><\/script>\r?\n?/, "");
  // lazy thumbnail chunk (menu display modes land in M9)
  const lazyThumbs = [
    "<script>",
    "  // M7 closed build: thumbnails are a lazy chunk (not part of boot).",
    "  window.addEventListener('load', function () {",
    "    var s = document.createElement('script');",
    "    s.src = 'js/menu-thumbs-60.js?v=" + dataVersion + "';",
    "    s.async = true;",
    "    document.body.appendChild(s);",
    "  });",
    "</script>",
    "",
  ].join("\n");
  if (!/<\/body>/.test(html)) throw new Error("no </body> in source html");
  html = html.replace(/<\/body>/, lazyThumbs + "\n</body>");
  return html;
}

function sizeLine(label, text, fileRel) {
  const raw = Buffer.byteLength(text, "utf8");
  const gz = zlib.gzipSync(Buffer.from(text, "utf8")).length;
  return "  " + label.padEnd(22) + (fileRel || "").padEnd(34) + String(Math.round(raw / 1024)).padStart(6) + " KB raw" + String(Math.round(gz / 1024)).padStart(6) + " KB gz";
}

(async () => {
  const coreVersion = readCoreVersion();
  const appVersion = readAppVersion();
  // --check: fail a release build when generated outputs are missing or were
  // stamped by an older naming core (roadmap M7: stale bundle/index guard).
  if (process.argv.includes("--check")) {
    const targets = [
      ["js/molecules-60.js", "records bundle"],
      ["js/menu-index-60.js", "menu index"],
      ["js/menu-thumbs-60.js", "menu thumbs"],
    ];
    const stale = [];
    for (const [rel, label] of targets) {
      const full = path.join(ROOT, rel);
      if (!fs.existsSync(full)) { stale.push(rel + " missing"); continue; }
      const head = fs.readFileSync(full, "utf8").slice(0, 2000);
      const m = /MULER_RELEASE(?:_THUMBS)?\s*=\s*(\{[^}]*\})/.exec(head);
      let eng = null;
      try { eng = m ? JSON.parse(m[1]).engine : null; } catch (e) { eng = null; }
      if (!eng) stale.push(rel + " has no release stamp");
      else if (eng !== coreVersion) stale.push(rel + " stamped " + eng + " (core is " + coreVersion + ")");
    }
    const htmlPath = path.join(ROOT, "mulermoc-nom-60.html");
    if (!fs.existsSync(htmlPath)) stale.push("mulermoc-nom-60.html missing");
    else if (coreVersion && !fs.readFileSync(htmlPath, "utf8").includes("js/molecules-60.js")) stale.push("mulermoc-nom-60.html does not reference the generated bundle");
    if (stale.length) { console.error("RELEASE CHECK FAILED (core " + coreVersion + "):\n  " + stale.join("\n  ")); process.exit(1); }
    console.log("release check OK (core " + coreVersion + ")");
    return;
  }
  const records = listRecords();
  if (!records.length) { console.error("no records in " + BUILTIN); process.exit(1); }
  const bad = validateRecords(records, coreVersion);
  if (bad.length) {
    console.error("VALIDATION FAILED (" + bad.length + " record(s)):");
    for (const b of bad) console.error("  " + b.key + ": " + b.errors.join("; ").slice(0, 300));
    process.exit(1);
  }
  console.log("Validated " + records.length + " records (engine " + coreVersion + ")");

  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const pageErrors = [];
  page.on("pageerror", (e) => pageErrors.push(String((e && e.message) || e)));
  await page.goto(BASE + "/mulermoc-nom-59.html?lang=gr&t=build-release", { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction(() => {
    try { return typeof fLoadMol2D === "function" && !!window.MulerDataReady && !!window.MulerDevLoader && window.MulerDevLoader.mode === "files"; }
    catch (e) { return false; }
  }, { timeout: 60000 });
  await page.waitForTimeout(1500);

  const results = [];
  const failures = [];
  let n = 0;
  for (const it of records) {
    n++;
    let res = null;
    try {
      res = await page.evaluate(pageBuildRecord, { key: it.key, payload: it.rec });
    } catch (e) {
      failures.push({ key: it.key, errors: [String((e && e.message) || e)] });
      continue;
    }
    if (!res || (res.errors && res.errors.length) || !res.live) {
      failures.push({ key: it.key, errors: (res && res.errors) || ["no result"] });
      continue;
    }
    results.push({ it, res });
    if (n % 20 === 0) console.log("  rendered " + n + "/" + records.length);
  }
  await browser.close();
  if (failures.length) {
    console.error("BUILD FAILED (" + failures.length + " record(s)):");
    for (const f of failures) console.error("  " + f.key + ": " + f.errors.join("; ").slice(0, 300));
    process.exit(1);
  }
  if (pageErrors.length) console.error("page errors during build: " + pageErrors.slice(0, 5).join(" | "));

  // ---- outputs ------------------------------------------------------------
  const keys = results.map((r) => r.it.key);
  const hashInput = JSON.stringify(results.map((r) => [r.it.key, r.it.rec.formula, r.it.rec.derived && r.it.rec.derived.engine, r.res.live && r.res.live.smiles, r.res.names])) + "|" + coreVersion;
  const dataVersion = "60-" + coreVersion.replace(/^v/, "") + "-" + crypto.createHash("sha1").update(hashInput).digest("hex").slice(0, 8);
  const generatedAt = new Date().toISOString();
  const stamp = { format: "mulermoc-release", schemaVersion: 3, dataVersion: dataVersion, engine: coreVersion, generatedAt: generatedAt, count: results.length };

  let mol = "// Generated by tools/muler-harness/build-release.js (M7). Do not edit by hand.\n";
  mol += "window.MULER_RELEASE = " + JSON.stringify(stamp) + ";\n";
  mol += "window.MOL2D = window.MOL2D || {};\n";
  for (const { it } of results) {
    const reps = it.rec.representations || {};
    const v = {
      condensed: reps.condensed ? reps.condensed.mol : null,
      expanded: reps.expanded ? reps.expanded.mol : null,
      skeletal: reps.skeletal ? reps.skeletal.mol : null,
    };
    mol += "window.MOL2D[" + jsStr(it.key) + "] = " + JSON.stringify(v) + ";\n";
  }
  mol += "window.nameExamples = " + JSON.stringify(Object.fromEntries(results.map((r) => [r.it.key, r.res.live]))) + ";\n";

  const menuEntries = {};
  for (const r of results) menuEntries[r.it.key] = buildMenuEntry(r.it, r.res, coreVersion);
  const menuJs = "// Generated by tools/muler-harness/build-release.js (M7). Do not edit by hand.\n" +
    "window.MULER_RELEASE = " + JSON.stringify(stamp) + ";\n" +
    "window.menuIndex = " + JSON.stringify(menuEntries) + ";\n";

  const thumbs = {};
  for (const r of results) if (r.res.thumb) thumbs[r.it.key] = r.res.thumb;
  const thumbsJs = "// Generated by tools/muler-harness/build-release.js (M7). Lazy chunk. Do not edit by hand.\n" +
    "window.MULER_RELEASE_THUMBS = " + JSON.stringify(stamp) + ";\n" +
    "window.MenuThumbs60 = " + JSON.stringify(thumbs) + ";\n";

  const index = {
    format: "mulermoc-molecule-index",
    schemaVersion: 3,
    engine: coreVersion,
    dataVersion: dataVersion,
    generatedAt: generatedAt,
    count: results.length,
    files: results.map((r) => "molecules/builtin/" + r.it.file),
  };
  const indexJson = JSON.stringify(index, null, 1) + "\n";

  const html = buildClosedHtml(fs.readFileSync(SRC_HTML, "utf8"), dataVersion, appVersion);

  fs.writeFileSync(path.join(ROOT, "js", "molecules-60.js"), mol, "utf8");
  fs.writeFileSync(path.join(ROOT, "js", "menu-index-60.js"), menuJs, "utf8");
  fs.writeFileSync(path.join(ROOT, "js", "menu-thumbs-60.js"), thumbsJs, "utf8");
  fs.writeFileSync(path.join(ROOT, "molecules", "index.json"), indexJson, "utf8");
  fs.writeFileSync(OUT_HTML, html, "utf8");

  console.log("Release " + dataVersion + " (" + results.length + " molecules, engine " + coreVersion + ")");
  console.log(sizeLine("records bundle", mol, "js/molecules-60.js"));
  console.log(sizeLine("menu index", menuJs, "js/menu-index-60.js"));
  console.log(sizeLine("menu thumbs", thumbsJs, "js/menu-thumbs-60.js"));
  console.log(sizeLine("static manifest", indexJson, "molecules/index.json"));
  console.log(sizeLine("closed page", html, "mulermoc-nom-60.html"));
  console.log("thumbnails: " + Object.keys(thumbs).length + "/" + results.length + " (formula-only: " + (results.length - Object.keys(thumbs).length) + ")");
})().catch((e) => { console.error("BUILD ERROR: " + String((e && e.stack) || e)); process.exit(1); });
