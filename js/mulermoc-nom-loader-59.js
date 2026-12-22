// MuLERMoC dev per-file data loader (v59.46, M5).
// - Loads per-molecule v3 JSON files from the dev server (/api/molecules) or a
//   generated molecules/index.json manifest; falls back to the bundled v59
//   data when neither exists/responds.
// - Validates each record with the shared MulerRecord rules, converts v3 -> the
//   live app record shape, merges into nameExamples / window.MOL2D and builds
//   window.menuIndex (precomputed menu metadata).
// - Exposes window.MulerDataReady; app boot waits on it. Bad files are reported
//   in window.MulerDevLoader.errors and never block the valid rest.
// The closed release ships generated synchronous data and does not include this
// fetch-based dev loader.
(function () {
  "use strict";
  var NE = (typeof nameExamples !== "undefined") ? nameExamples : (window.nameExamples || {});
  try { window.nameExamples = NE; } catch (eNE) {}
  window.menuIndex = window.menuIndex || {};
  var status = {
    mode: "bundled",
    files: 0,
    loaded: [],
    failed: [],
    errors: [],
  };
  window.MulerDevLoader = status;

  function clone(v) { try { return (v == null) ? v : JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }
  function normName(s) {
    try {
      var out = String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      return out.replace(/[ς]/g, "σ").replace(/[^a-z0-9\u0370-\u03ff]+/g, " ").replace(/\s+/g, " ").trim();
    } catch (e) {
      return String(s == null ? "" : s).toLowerCase().trim();
    }
  }

  function fPickDerivedName(rec, lang, style) {
    var arr = (rec.derived && Array.isArray(rec.derived.names)) ? rec.derived.names : [];
    for (var i = 0; i < arr.length; i++) {
      var n = arr[i] || {};
      if (n.lang !== lang) continue;
      if ((n.substStyle || "school") !== (style || "school")) continue;
      if ((n.rule || "school-pre2013") !== "school-pre2013") continue;
      if (n.etherStyle && n.etherStyle !== "iupac") continue;
      if (typeof n.text === "string" && n.text.length) return n.text;
    }
    return null;
  }

  // v3 record -> live app record shape (the same mapping the dev sandbox uses,
  // plus the loader/runtime contract chain hydration: mainChain_* /
  // mainChain3D from reference.chains (preferred) or derived.chains).
  function fV3ToLive(rec) {
    var p = rec.provenance || {}, o = rec.oracle || {}, id = o.identity || {}, pc = o.pubchem || {}, oc = o.openclatura || {};
    var reps = rec.representations || {}, t3 = reps.threeD || null;
    var derived = rec.derived || {};
    var unsupported = !!(rec.naming && rec.naming.status === "unsupported");
    var out = {
      key: rec.key,
      formula: rec.formula,
      smiles: id.smiles || derived.smiles || "",
      classification: (derived.classification && typeof derived.classification === "object") ? clone(derived.classification) : {},
      grName: unsupported ? "" : (fPickDerivedName(rec, "gr", "school") || ""),
      engineEN: fPickDerivedName(rec, "en", "school") || null,
      engineDelegated: false,
      nameCheck: clone(p.verdicts) || { gr: "unconfirmed", en: "unconfirmed", enAutoValidated: false, enAutoSource: null },
      slots: [],
      systematicEN: pc.systematic || null,
      iupacPubchem: pc.iupac || null,
      titlePubchem: pc.title || null,
      openclaturaEN: oc.name || null,
      openclaturaOpsin: oc.opsin || null,
      openclaturaDone: !!oc.done,
      pubchemCID: (pc.cid != null) ? pc.cid : null,
      canonicalSmiles: id.canonicalSmiles || null,
      sdf3D: t3 ? (t3.mol || null) : null,
      sdf3DSource: t3 ? (t3.source || null) : null,
      file3D: (t3 && t3.file) ? t3.file : null,
      author: p.author || "",
      proposedName: p.proposedName || "",
      authorNote: p.note || "",
      status: (p.status === "candidate" || p.status === "verified") ? p.status : "draft",
      history: Array.isArray(p.history) ? clone(p.history) : [],
    };
    var grSys = fPickDerivedName(rec, "gr", "sys");
    var enSys = fPickDerivedName(rec, "en", "sys");
    if (grSys) out.engineName_sys = grSys;
    if (enSys) out.engineEN_sys = enSys;
    if (reps.condensed && reps.condensed.mol) out.structure2D_Condensed = reps.condensed.mol;
    if (reps.expanded && reps.expanded.mol) out.structure2D_Expanded = reps.expanded.mol;
    if (reps.skeletal && reps.skeletal.mol) out.structure2D_Skeletal = reps.skeletal.mol;
    // Chain hydration: hand-verified reference first, derived pool fallback.
    var refChains = (rec.reference && rec.reference.chains && rec.reference.chains["school-pre2013"]) || null;
    var derChains = (rec.derived && rec.derived.chains && rec.derived.chains["school-pre2013"]) || null;
    var map = { condensed: "mainChain_Condensed", expanded: "mainChain_Expanded", skeletal: "mainChain_Skeletal", threeD: "mainChain3D" };
    for (var rep in map) {
      var c = null;
      if (refChains && Array.isArray(refChains[rep])) c = refChains[rep];
      else if (derChains && Array.isArray(derChains[rep]) && derChains[rep][0] && Array.isArray(derChains[rep][0].atoms)) c = derChains[rep][0].atoms;
      if (c && c.length) out[map[rep]] = c.slice();
    }
    if (rec.naming && typeof rec.naming === "object") out.naming = clone(rec.naming);
    return out;
  }

  function fV3ToMenuIndex(rec) {
    var d = rec.derived || {};
    var cls = (d.classification && typeof d.classification === "object") ? clone(d.classification) : {};
    var grS = fPickDerivedName(rec, "gr", "school") || "";
    var grSys = fPickDerivedName(rec, "gr", "sys") || "";
    var enS = fPickDerivedName(rec, "en", "school") || "";
    var enSys = fPickDerivedName(rec, "en", "sys") || "";
    var aliases = Array.isArray(rec.aliases) ? rec.aliases.slice() : [];
    var searchParts = [grS, grSys, enS, enSys, rec.formula || "", d.molecularFormula || "", cls.seriesKey || "", cls.chemicalClass || "", cls.taxonomy || "", d.smiles || ""];
    for (var i = 0; i < aliases.length; i++) searchParts.push(aliases[i]);
    if (rec.oracle && rec.oracle.identity) {
      if (rec.oracle.identity.smiles) searchParts.push(rec.oracle.identity.smiles);
      if (rec.oracle.identity.canonicalSmiles) searchParts.push(rec.oracle.identity.canonicalSmiles);
      if (rec.oracle.pubchem && rec.oracle.pubchem.cid != null) searchParts.push(String(rec.oracle.pubchem.cid));
    }
    var search = normName(searchParts.join(" "));
    return {
      key: rec.key,
      engine: d.engine || null,
      formula: rec.formula || "",
      molecularFormula: d.molecularFormula || null,
      carbonCount: (cls && cls.carbonCount != null) ? cls.carbonCount : null,
      names: {
        gr: { school: grS, systematic: grSys },
        en: { school: enS, systematic: enSys, pin: null },
      },
      classification: cls,
      aliases: aliases,
      search: search,
      thumbRef: rec.key,
    };
  }

  function fApplyRecord(rec) {
    var key = rec.key;
    if (!key) return false;
    NE[key] = fV3ToLive(rec);
    try {
      window.MOL2D = window.MOL2D || {};
      var reps = rec.representations || {};
      window.MOL2D[key] = {
        condensed: reps.condensed ? reps.condensed.mol : null,
        expanded: reps.expanded ? reps.expanded.mol : null,
        skeletal: reps.skeletal ? reps.skeletal.mol : null,
      };
    } catch (eMol) {}
    try { window.menuIndex[key] = fV3ToMenuIndex(rec); } catch (eMenu) {}
    return true;
  }
  window.MulerDevLoader.fV3ToLive = fV3ToLive;
  window.MulerDevLoader.fV3ToMenuIndex = fV3ToMenuIndex;

  function fFetchJson(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status + " " + url);
      return r.json();
    });
  }
  function fParseList(data) {
    if (Array.isArray(data)) return data.filter(function (x) { return typeof x === "string" && x; });
    if (data && Array.isArray(data.files)) return data.files.filter(function (x) { return typeof x === "string" && x; });
    throw new Error("invalid molecule list");
  }
  function fSafeRel(p) {
    try {
      if (!/\.json$/i.test(p)) return null;
      if (/^https?:/i.test(p) || p.indexOf("..") >= 0 || p.charAt(0) === "/") return null;
      return p;
    } catch (e) { return null; }
  }
  function fDiscover() {
    if (typeof fetch !== "function" || typeof location === "undefined" || !/^https?:$/.test(location.protocol)) {
      return Promise.reject(new Error("no http(s) dev fetch"));
    }
    return fFetchJson("/api/molecules").then(fParseList).catch(function (e1) {
      status.errors.push("/api/molecules: " + String((e1 && e1.message) || e1));
      return fFetchJson("molecules/index.json").then(fParseList);
    });
  }

  function fLoadFile(rel) {
    var safe = fSafeRel(rel);
    if (!safe) { status.failed.push({ file: rel, errors: ["unsafe or non-json path"] }); return Promise.resolve(); }
    return fetch(safe, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    }).then(function (txt) {
      var parsed = JSON.parse(String(txt || "").replace(/^\uFEFF/, ""));
      var files = [];
      if (parsed && parsed.format === "mulermoc-molecule-bundle") {
        status.errors.push(safe + ": bundle not expected in builtin/ (ignored)");
        return;
      }
      files.push({ rec: parsed, expectedKey: safe.split("/").pop().replace(/\.json$/i, "") });
      var tools = window.MulerRecord;
      var coreV = (typeof window.MULER_CORE_VERSION === "string") ? window.MULER_CORE_VERSION : null;
      var anyLoaded = false;
      for (var i = 0; i < files.length; i++) {
        var rec = files[i].rec;
        var errs = [];
        try {
          if (tools && typeof tools.inspectPayload === "function") {
            var ins = tools.inspectPayload(rec, { label: safe, coreVersion: coreV, expectedKey: files[i].expectedKey });
            if (ins.errors && ins.errors.length) errs = errs.concat(ins.errors);
            for (var ri = 0; ri < (ins.records || []).length; ri++) {
              for (var ei = 0; ei < ((ins.records[ri].errors) || []).length; ei++) errs.push(ins.records[ri].errors[ei]);
              for (var wi = 0; wi < ((ins.records[ri].warnings) || []).length; wi++) status.errors.push("warning " + safe + ": " + ins.records[ri].warnings[wi]);
            }
          } else {
            errs.push("MulerRecord validation module unavailable");
          }
        } catch (eV) { errs.push("validation failed: " + String((eV && eV.message) || eV)); }
        if (errs.length) {
          status.failed.push({ file: safe, key: (rec && rec.key) || null, errors: errs });
          continue;
        }
        if (fApplyRecord(rec)) { status.loaded.push(rec.key); anyLoaded = true; }
      }
      if (anyLoaded) status.files++;
    }).catch(function (err) {
      status.failed.push({ file: safe, errors: [String((err && err.message) || err)] });
    });
  }

  var p;
  if (typeof fetch === "function" && typeof location !== "undefined" && /^https?:$/.test(location.protocol)) {
    p = fDiscover().then(function (files) {
      var list = (files || []).map(fSafeRel).filter(Boolean);
      if (!list.length) { status.mode = "bundled"; return; }
      status.mode = "files";
      status.expected = list.length;
      return Promise.all(list.map(fLoadFile)).then(function () {
        if (!status.loaded.length) { status.mode = "bundled"; status.errors.push("no valid molecule files loaded; using bundled data"); }
        else { try { if (typeof fInitData === "function") fInitData(); } catch (eID) {} }
      });
    }).catch(function (err) {
      status.mode = "bundled";
      status.errors.push("discovery: " + String((err && err.message) || err));
    });
  } else {
    p = Promise.resolve();
  }
  window.MulerDataReady = p;
  window.fWhenMulerDataReady = function (cb) {
    try {
      if (window.MulerDataReady && typeof window.MulerDataReady.then === "function") {
        window.MulerDataReady.then(function () { try { cb(); } catch (e) {} }, function () { try { cb(); } catch (e2) {} });
        return;
      }
    } catch (e) {}
    try { cb(); } catch (e3) {}
  };
})();
