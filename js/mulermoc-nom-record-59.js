// MuLERMoC record tools — shared browser/Node structural checks for schema v3
// (v59.42). Used by tools/muler-harness/validate-molecule.js and by the dev
// JSON sandbox in molview-59. No dependencies; pure functions only.
//
// API:
//   MulerRecord.parseMol(text)             -> {atoms,bonds} | {error}
//   MulerRecord.hillFromMol(mol)           -> Hill formula | null
//   MulerRecord.valenceErrors(mol, label)  -> [strings]
//   MulerRecord.checkRecord(rec, expectedKey, label, coreVersion)
//                                          -> {errors:[], warnings:[]}
//   MulerRecord.inspectPayload(parsed, {label, expectedKey, coreVersion})
//                                          -> {kind, errors, warnings, records:[{key, record, errors, warnings}]}
(function () {
  "use strict";
  var REP_NAMES = ["condensed", "expanded", "skeletal", "threeD"];
  var REP2D = ["condensed", "expanded", "skeletal"];
  var RULE_RE = /^[a-z][a-z0-9-]*$/;
  var VALENCE = { H: 1, B: 3, C: 4, N: 3, O: 2, F: 1, Cl: 1, Br: 1, I: 1, Si: 4, P: 3, S: 2 };

  function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
  function isStr(v) { return typeof v === "string"; }
  function isInt(v) { return Number.isInteger(v); }
  function isStrOrNull(v) { return v === null || typeof v === "string"; }
  function verParts(v) {
    var m = /^v?(\d+)\.(\d+)(?:\.(\d+))?/.exec(String(v || ""));
    return m ? [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3] || "0", 10)] : null;
  }
  function verCmp(a, b) {
    var pa = verParts(a), pb = verParts(b);
    if (!pa || !pb) return null;
    for (var i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1;
    return 0;
  }

  function parseMol(text) {
    var lines = String(text || "").split(/\r?\n/);
    var ci = -1;
    for (var i = 0; i < lines.length; i++) if (lines[i].indexOf("V2000") >= 0) { ci = i; break; }
    // Some legacy 3D SDFs (2 built-ins) have a bare counts line without the
    // V2000 tag at line 3; accept that when the atom/bond counts parse.
    if (ci < 0 && lines.length > 4 && /^\s*\d+\s+\d+/.test(lines[3])) ci = 3;
    if (ci < 0) return { error: "missing V2000 counts line" };
    var nA = parseInt(lines[ci].substring(0, 3), 10);
    var nB = parseInt(lines[ci].substring(3, 6), 10);
    if (!(nA > 0) || !(nB >= 0)) return { error: "invalid atom/bond counts" };
    if (lines.length < ci + 1 + nA + nB) return { error: "truncated atom/bond block" };
    var atoms = [], bonds = [];
    for (var a = 0; a < nA; a++) {
      var L = lines[ci + 1 + a] || "";
      var el = (L.substring(31, 34) || "").trim();
      if (!el) return { error: "atom " + (a + 1) + " has no element" };
      var code = parseInt((L.substring(36, 39) || "").trim(), 10);
      var chg = 0;
      if (code === 1) chg = 3; else if (code === 2) chg = 2; else if (code === 3) chg = 1;
      else if (code === 5) chg = -1; else if (code === 6) chg = -2; else if (code === 7) chg = -3;
      atoms.push({ el: el, chg: chg });
    }
    for (var j = 0; j < nB; j++) {
      var parts = String(lines[ci + 1 + nA + j] || "").trim().split(/\s+/);
      var aa = parseInt(parts[0], 10), bb = parseInt(parts[1], 10), o = parseInt(parts[2], 10);
      if (!isInt(aa) || !isInt(bb) || aa < 1 || aa > nA || bb < 1 || bb > nA) return { error: "bond " + (j + 1) + " has an invalid atom index" };
      if (!(o >= 1 && o <= 4)) return { error: "bond " + (j + 1) + " has an invalid order" };
      bonds.push([aa, bb, o === 4 ? 1 : o]);
    }
    // M CHG overrides the atom-block charge codes.
    for (var mi = ci + 1 + nA + nB; mi < lines.length; mi++) {
      var mt = String(lines[mi] || "").trim();
      if (/^M\s+END\b/.test(mt)) break;
      if (!/^M\s+CHG\b/.test(mt)) continue;
      var q = mt.split(/\s+/);
      var qn = parseInt(q[2], 10) || 0;
      for (var k = 0; k < qn; k++) {
        var ai = parseInt(q[3 + k * 2], 10), av = parseInt(q[4 + k * 2], 10);
        if (ai >= 1 && ai <= nA && isInt(av)) atoms[ai - 1].chg = av;
      }
      break;
    }
    return { atoms: atoms, bonds: bonds };
  }

  function valenceErrors(mol, label) {
    var errs = [];
    var sums = new Array(mol.atoms.length).fill(0);
    for (var i = 0; i < mol.bonds.length; i++) { sums[mol.bonds[i][0] - 1] += mol.bonds[i][2]; sums[mol.bonds[i][1] - 1] += mol.bonds[i][2]; }
    for (var ai = 0; ai < mol.atoms.length; ai++) {
      var a = mol.atoms[ai];
      var v = VALENCE[a.el];
      if (v == null) continue;
      var ch = a.chg || 0;
      if (a.el === "C" && ch !== 0) v = 4 - Math.abs(ch);
      else if (a.el === "N" && ch === 1) v = 4;
      else if (a.el === "O" && ch === -1) v = 1;
      else if (ch !== 0) continue;
      if (sums[ai] > v) errs.push(label + ": atom " + (ai + 1) + " (" + a.el + ") has bond-order sum " + sums[ai] + " > valence " + v);
    }
    return errs;
  }

  function hillFromMol(mol) {
    var counts = {};
    var sums = new Array(mol.atoms.length).fill(0);
    for (var i = 0; i < mol.atoms.length; i++) counts[mol.atoms[i].el] = (counts[mol.atoms[i].el] || 0) + 1;
    for (var j = 0; j < mol.bonds.length; j++) { sums[mol.bonds[j][0] - 1] += mol.bonds[j][2]; sums[mol.bonds[j][1] - 1] += mol.bonds[j][2]; }
    for (var ai = 0; ai < mol.atoms.length; ai++) {
      var a = mol.atoms[ai];
      if (a.el === "H") continue;
      var v = VALENCE[a.el];
      if (v == null) return null;
      var ch = a.chg || 0;
      if (a.el === "C" && ch !== 0) v = 4 - Math.abs(ch);
      else if (a.el === "N" && ch === 1) v = 4;
      else if (a.el === "O" && ch === -1) v = 1;
      else if (ch !== 0) return null;
      var imp = v - sums[ai];
      if (imp < 0) return null;
      if (imp > 0) counts.H = (counts.H || 0) + imp;
    }
    var parts = [];
    if (counts.C) {
      parts.push("C" + (counts.C > 1 ? counts.C : ""));
      if (counts.H) parts.push("H" + (counts.H > 1 ? counts.H : ""));
      delete counts.C; delete counts.H;
    }
    var rest = Object.keys(counts).sort();
    for (var r = 0; r < rest.length; r++) {
      var n = counts[rest[r]];
      if (n > 0) parts.push(rest[r] + (n > 1 ? n : ""));
    }
    return parts.length ? parts.join("") : null;
  }

  function bondSet(mol) {
    var s = new Set();
    for (var i = 0; i < mol.bonds.length; i++) { s.add(mol.bonds[i][0] + "-" + mol.bonds[i][1]); s.add(mol.bonds[i][1] + "-" + mol.bonds[i][0]); }
    return s;
  }

  function checkCarbonChain(mol, atoms, label, errs) {
    if (!Array.isArray(atoms) || !atoms.length) { errs.push(label + ": chain is empty"); return false; }
    var n = mol.atoms.length;
    var bs = bondSet(mol);
    var seen = new Set();
    for (var i = 0; i < atoms.length; i++) {
      var a = atoms[i];
      if (!isInt(a) || a < 1 || a > n) { errs.push(label + ": atom " + a + " is out of range"); return false; }
      if (mol.atoms[a - 1].el !== "C") { errs.push(label + ": atom " + a + " is " + mol.atoms[a - 1].el + ", not carbon"); return false; }
      if (seen.has(a)) { errs.push(label + ": atom " + a + " repeats in the chain"); return false; }
      seen.add(a);
      if (i > 0 && !bs.has(atoms[i - 1] + "-" + a)) { errs.push(label + ": atoms " + atoms[i - 1] + " and " + a + " are not bonded"); return false; }
    }
    return true;
  }

  function checkRepKeys(obj, reps, label, errs) {
    if (!isObj(obj)) { errs.push(label + ": expected an object"); return false; }
    var n = 0;
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      n++;
      if (REP_NAMES.indexOf(k) < 0) { errs.push(label + ": unknown representation key '" + k + "'"); continue; }
      if (!reps[k] || reps[k].error) errs.push(label + ": representation '" + k + "' is not present");
    }
    if (!n) errs.push(label + ": empty representation map");
    return n > 0;
  }

  function noLabelText(obj, trail, errs) {
    if (!obj || typeof obj !== "object") return;
    if (Array.isArray(obj)) { for (var i = 0; i < obj.length; i++) noLabelText(obj[i], trail + "[" + i + "]", errs); return; }
    var keys = Object.keys(obj);
    for (var k = 0; k < keys.length; k++) {
      var key = keys[k];
      if (/^(label|labelSys|labelSysEN|labelGR|labelEN|text|name)$/i.test(key)) errs.push(trail + "." + key + ": ether descriptors must not store label text");
      noLabelText(obj[key], trail + "." + key, errs);
    }
  }

  function checkAttachLocants(parentChain, attachLocant, label, errs) {
    if (!isObj(attachLocant)) { errs.push(label + ": attachLocant must be an object"); return; }
    var keys = Object.keys(attachLocant);
    for (var i = 0; i < keys.length; i++) {
      var rep = keys[i];
      if (REP_NAMES.indexOf(rep) < 0) { errs.push(label + ".attachLocant: unknown representation '" + rep + "'"); continue; }
      var loc = attachLocant[rep];
      if (loc === null) continue;
      if (!isInt(loc) || loc < 1) { errs.push(label + ".attachLocant." + rep + ": must be a positive integer or null"); continue; }
      var pc = parentChain && parentChain[rep];
      if (!Array.isArray(pc) || !pc.length) { errs.push(label + ".attachLocant." + rep + ": no parentChain for this representation"); continue; }
      if (loc > pc.length) errs.push(label + ".attachLocant." + rep + ": locant " + loc + " is outside parentChain length " + pc.length);
    }
  }

  function checkRecord(rec, expectedKey, sourceLabel, coreVersion) {
    var errors = [];
    var warnings = [];
    var err = function (m) { errors.push(m); };
    var warn = function (m) { warnings.push(m); };
    if (!isObj(rec)) { err(sourceLabel + ": record is not an object"); return { errors: errors, warnings: warnings }; }
    var allowedTop = ["format", "schemaVersion", "key", "formula", "inchiKey", "aliases", "representations", "reference", "ethers", "provenance", "oracle", "naming", "derived"];
    var i, keys, k;
    keys = Object.keys(rec);
    for (i = 0; i < keys.length; i++) if (allowedTop.indexOf(keys[i]) < 0) err(sourceLabel + ": unknown top-level field '" + keys[i] + "'");
    if (rec.format !== "mulermoc-molecule") err(sourceLabel + ": format must be 'mulermoc-molecule'");
    if (rec.schemaVersion !== 3) err(sourceLabel + ": schemaVersion must be 3");
    if (!isStr(rec.key) || !/^[A-Za-z0-9_.-]+$/.test(rec.key)) err(sourceLabel + ": key must match ^[A-Za-z0-9_.-]+$");
    if (expectedKey && rec.key !== expectedKey) err(sourceLabel + ": key '" + rec.key + "' does not match expected '" + expectedKey + "'");
    if (!isStr(rec.formula) || !rec.formula.trim()) err(sourceLabel + ": formula (menu label) must be a non-empty string");
    if (rec.inchiKey !== undefined && !isStrOrNull(rec.inchiKey)) err(sourceLabel + ": inchiKey must be string or null");
    if (rec.aliases !== undefined && (!Array.isArray(rec.aliases) || rec.aliases.some(function (a) { return !isStr(a); }))) err(sourceLabel + ": aliases must be an array of strings");

    // representations
    var reps = {};
    if (!isObj(rec.representations)) err(sourceLabel + ": representations must be an object");
    else {
      keys = Object.keys(rec.representations);
      for (i = 0; i < keys.length; i++) if (REP_NAMES.indexOf(keys[i]) < 0) err(sourceLabel + ": unknown representation '" + keys[i] + "'");
      // condensed + expanded are required; skeletal may be absent (methane).
      if (!rec.representations.condensed) err(sourceLabel + ": missing representation 'condensed'");
      if (!rec.representations.expanded) err(sourceLabel + ": missing representation 'expanded'");
      for (var ri = 0; ri < REP_NAMES.length; ri++) {
        var r = REP_NAMES[ri];
        var b = rec.representations[r];
        if (!b) continue;
        var lab = r + " representation";
        if (!isObj(b)) { err(sourceLabel + ": " + lab + " must be an object"); continue; }
        var wantFmt = r === "threeD" ? "sdf" : "mol";
        keys = Object.keys(b);
        for (i = 0; i < keys.length; i++) if (["format", "mdl", "mol", "source", "file"].indexOf(keys[i]) < 0) err(sourceLabel + ": " + lab + " has unknown field '" + keys[i] + "'");
        if (b.format !== wantFmt) err(sourceLabel + ": " + lab + " format must be '" + wantFmt + "'");
        if (b.mdl !== "V2000") err(sourceLabel + ": " + lab + " mdl must be 'V2000'");
        if (!isStr(b.mol) || !b.mol.trim()) err(sourceLabel + ": " + lab + " mol text is empty");
        if (!isStr(b.source) || !b.source.trim()) err(sourceLabel + ": " + lab + " source must be a non-empty string");
        if (r === "threeD" && b.file !== undefined && !isStrOrNull(b.file)) err(sourceLabel + ": threeD file must be string or null");
        if (isStr(b.mol) && b.mol.trim()) {
          var m = parseMol(b.mol);
          reps[r] = m;
          if (m.error) err(sourceLabel + ": " + lab + ": " + m.error);
          else {
            var ves = valenceErrors(m, sourceLabel + " " + lab);
            for (i = 0; i < ves.length; i++) err(ves[i]);
            reps[r].bonded = bondSet(m);
          }
        }
      }
    }

    var checkChainField = function (atoms, rep, label) {
      var m = reps[rep];
      if (!m || m.error) return;
      checkCarbonChain(m, atoms, sourceLabel + " " + label, errors);
    };

    // reference
    if (rec.reference !== undefined) {
      var ref = rec.reference;
      if (!isObj(ref)) err(sourceLabel + ": reference must be an object");
      else {
        keys = Object.keys(ref);
        for (i = 0; i < keys.length; i++) if (["source", "verifiedAt", "history", "chains"].indexOf(keys[i]) < 0) err(sourceLabel + ": reference has unknown field '" + keys[i] + "'");
        if (ref.source !== undefined && !isStr(ref.source)) err(sourceLabel + ": reference.source must be a string");
        if (ref.verifiedAt !== undefined && !isStrOrNull(ref.verifiedAt)) err(sourceLabel + ": reference.verifiedAt must be string or null");
        if (ref.history !== undefined) {
          if (!Array.isArray(ref.history)) err(sourceLabel + ": reference.history must be an array");
          else for (i = 0; i < ref.history.length; i++) if (!isObj(ref.history[i])) err(sourceLabel + ": reference.history[" + i + "] must be an object");
        }
        if (!isObj(ref.chains)) err(sourceLabel + ": reference.chains must be an object");
        else {
          var rrules = Object.keys(ref.chains);
          for (var rr = 0; rr < rrules.length; rr++) {
            var rule = rrules[rr];
            if (!RULE_RE.test(rule)) err(sourceLabel + ": reference rule id '" + rule + "' is invalid");
            var byRep = ref.chains[rule];
            if (!isObj(byRep)) { err(sourceLabel + ": reference.chains." + rule + " must be an object"); continue; }
            var rreps = Object.keys(byRep);
            for (var rp = 0; rp < rreps.length; rp++) {
              var rep = rreps[rp];
              if (REP_NAMES.indexOf(rep) < 0) { err(sourceLabel + ": reference.chains." + rule + ": unknown representation '" + rep + "'"); continue; }
              if (!reps[rep] || reps[rep].error) { err(sourceLabel + ": reference.chains." + rule + "." + rep + ": representation missing or unreadable"); continue; }
              checkChainField(byRep[rep], rep, "reference.chains." + rule + "." + rep);
            }
            if (byRep.condensed && byRep.expanded && JSON.stringify(byRep.condensed) !== JSON.stringify(byRep.expanded)) {
              err(sourceLabel + ": reference.chains." + rule + ": condensed chain must equal expanded chain");
            }
          }
        }
      }
    }

    // provenance
    if (!isObj(rec.provenance)) err(sourceLabel + ": provenance must be an object");
    else {
      var p = rec.provenance;
      keys = Object.keys(p);
      for (i = 0; i < keys.length; i++) if (["author", "proposedName", "note", "status", "verdicts", "history"].indexOf(keys[i]) < 0) err(sourceLabel + ": provenance has unknown field '" + keys[i] + "'");
      var pstr = ["author", "proposedName", "note"];
      for (i = 0; i < pstr.length; i++) if (!isStr(p[pstr[i]])) err(sourceLabel + ": provenance." + pstr[i] + " must be a string");
      if (["draft", "candidate", "verified"].indexOf(p.status) < 0) err(sourceLabel + ": provenance.status must be draft|candidate|verified");
      if (!Array.isArray(p.history)) err(sourceLabel + ": provenance.history must be an array");
      if (!isObj(p.verdicts)) err(sourceLabel + ": provenance.verdicts must be an object");
      else {
        var v = p.verdicts;
        keys = Object.keys(v);
        for (i = 0; i < keys.length; i++) if (["gr", "en", "enAutoValidated", "enAutoSource"].indexOf(keys[i]) < 0) err(sourceLabel + ": provenance.verdicts has unknown field '" + keys[i] + "'");
        if (["unconfirmed", "correct", "wrong"].indexOf(v.gr) < 0) err(sourceLabel + ": provenance.verdicts.gr invalid");
        if (["unconfirmed", "correct", "wrong"].indexOf(v.en) < 0) err(sourceLabel + ": provenance.verdicts.en invalid");
        if (typeof v.enAutoValidated !== "boolean") err(sourceLabel + ": provenance.verdicts.enAutoValidated must be boolean");
        if ([null, "openclatura", "openclatura-sys", "pubchem", "pubchem-sys"].indexOf(v.enAutoSource) < 0) err(sourceLabel + ": provenance.verdicts.enAutoSource invalid");
      }
    }

    // oracle
    if (!isObj(rec.oracle)) err(sourceLabel + ": oracle must be an object");
    else {
      var o = rec.oracle;
      keys = Object.keys(o);
      for (i = 0; i < keys.length; i++) if (["pubchem", "openclatura", "identity"].indexOf(keys[i]) < 0) err(sourceLabel + ": oracle has unknown field '" + keys[i] + "'");
      if (!isObj(o.pubchem)) err(sourceLabel + ": oracle.pubchem must be an object");
      else {
        var pc = o.pubchem;
        keys = Object.keys(pc);
        for (i = 0; i < keys.length; i++) if (["cid", "iupac", "title", "systematic"].indexOf(keys[i]) < 0) err(sourceLabel + ": oracle.pubchem has unknown field '" + keys[i] + "'");
        if (!(pc.cid === null || (isInt(pc.cid) && pc.cid >= 1))) err(sourceLabel + ": oracle.pubchem.cid must be a positive integer or null");
        var pks = ["iupac", "title", "systematic"];
        for (i = 0; i < pks.length; i++) if (!isStrOrNull(pc[pks[i]])) err(sourceLabel + ": oracle.pubchem." + pks[i] + " must be string or null");
      }
      if (!isObj(o.openclatura)) err(sourceLabel + ": oracle.openclatura must be an object");
      else {
        var oc = o.openclatura;
        keys = Object.keys(oc);
        for (i = 0; i < keys.length; i++) if (["name", "opsin", "done"].indexOf(keys[i]) < 0) err(sourceLabel + ": oracle.openclatura has unknown field '" + keys[i] + "'");
        if (!isStrOrNull(oc.name)) err(sourceLabel + ": oracle.openclatura.name must be string or null");
        if (!isStrOrNull(oc.opsin)) err(sourceLabel + ": oracle.openclatura.opsin must be string or null");
        if (typeof oc.done !== "boolean") err(sourceLabel + ": oracle.openclatura.done must be boolean");
      }
      if (!isObj(o.identity)) err(sourceLabel + ": oracle.identity must be an object");
      else {
        var id = o.identity;
        keys = Object.keys(id);
        for (i = 0; i < keys.length; i++) if (["smiles", "canonicalSmiles"].indexOf(keys[i]) < 0) err(sourceLabel + ": oracle.identity has unknown field '" + keys[i] + "'");
        if (!isStrOrNull(id.smiles)) err(sourceLabel + ": oracle.identity.smiles must be string or null");
        if (!isStrOrNull(id.canonicalSmiles)) err(sourceLabel + ": oracle.identity.canonicalSmiles must be string or null");
      }
    }

    // naming (decline diagnostics)
    var namingUnsupported = false;
    if (rec.naming !== undefined) {
      var nm = rec.naming;
      if (!isObj(nm)) err(sourceLabel + ": naming must be an object");
      else {
        namingUnsupported = nm.status === "unsupported";
        keys = Object.keys(nm);
        for (i = 0; i < keys.length; i++) if (["status", "rule", "engine", "reason", "callSite", "frame", "at", "features", "snapshot"].indexOf(keys[i]) < 0) err(sourceLabel + ": naming has unknown field '" + keys[i] + "'");
        if (nm.status !== "unsupported") err(sourceLabel + ": naming.status must be 'unsupported'");
        if (!isStr(nm.rule) || !RULE_RE.test(nm.rule)) err(sourceLabel + ": naming.rule must be a rule id");
        if (!isStr(nm.engine) || !nm.engine) err(sourceLabel + ": naming.engine must be a non-empty string");
        if (!isStr(nm.reason) || !nm.reason.trim()) err(sourceLabel + ": naming.reason must be a non-empty string");
        var nks = ["callSite", "frame", "at"];
        for (i = 0; i < nks.length; i++) if (nm[nks[i]] !== undefined && !isStrOrNull(nm[nks[i]])) err(sourceLabel + ": naming." + nks[i] + " must be string or null");
        if (nm.features !== undefined && !Array.isArray(nm.features)) err(sourceLabel + ": naming.features must be an array");
        if (nm.snapshot !== undefined && !(nm.snapshot === null || isObj(nm.snapshot))) err(sourceLabel + ": naming.snapshot must be object or null");
      }
    }

    // derived
    var derivedChains = null;
    if (rec.derived !== undefined) {
      var d = rec.derived;
      if (!isObj(d)) err(sourceLabel + ": derived must be an object");
      else {
        keys = Object.keys(d);
        for (i = 0; i < keys.length; i++) if (["engine", "molecularFormula", "chains", "names", "ethers", "classification", "smiles"].indexOf(keys[i]) < 0) err(sourceLabel + ": derived has unknown field '" + keys[i] + "'");
        if (!isStr(d.engine) || !d.engine) err(sourceLabel + ": derived.engine must be a non-empty string");
        else {
          var cmp = coreVersion ? verCmp(d.engine, coreVersion) : null;
          if (cmp === 1) err(sourceLabel + ": derived.engine " + d.engine + " is newer than core " + coreVersion);
        }
        if (d.molecularFormula !== undefined && !isStrOrNull(d.molecularFormula)) err(sourceLabel + ": derived.molecularFormula must be string or null");
        var formulaReps = ["expanded", "threeD", "condensed", "skeletal"];
        var computed = [];
        for (i = 0; i < formulaReps.length; i++) {
          var fr = formulaReps[i];
          if (!reps[fr] || reps[fr].error) continue;
          var f = hillFromMol(reps[fr]);
          if (f) computed.push({ r: fr, f: f });
        }
        if (!computed.length) warn(sourceLabel + ": derived.molecularFormula not verifiable (no countable molfile)");
        else if (isStr(d.molecularFormula)) {
          for (i = 0; i < computed.length; i++) if (computed[i].f !== d.molecularFormula) err(sourceLabel + ": derived.molecularFormula " + d.molecularFormula + " does not match " + computed[i].r + " molfile formula " + computed[i].f);
        } else if (d.molecularFormula === null || d.molecularFormula === undefined) {
          err(sourceLabel + ": derived.molecularFormula is missing/null but computable as " + computed[0].f);
        }
        derivedChains = isObj(d.chains) ? d.chains : null;
        if (d.chains !== undefined && !isObj(d.chains)) err(sourceLabel + ": derived.chains must be an object");
        if (derivedChains) {
          var druels = Object.keys(derivedChains);
          for (var dr = 0; dr < druels.length; dr++) {
            var drule = druels[dr];
            if (!RULE_RE.test(drule)) err(sourceLabel + ": derived.chains rule id '" + drule + "' is invalid");
            var dbyRep = derivedChains[drule];
            if (!isObj(dbyRep)) { err(sourceLabel + ": derived.chains." + drule + " must be an object"); continue; }
            var dreps = Object.keys(dbyRep);
            for (var dp = 0; dp < dreps.length; dp++) {
              var drep = dreps[dp];
              if (REP_NAMES.indexOf(drep) < 0) { err(sourceLabel + ": derived.chains." + drule + ": unknown representation '" + drep + "'"); continue; }
              var pool = dbyRep[drep];
              if (!Array.isArray(pool) || !pool.length) { err(sourceLabel + ": derived.chains." + drule + "." + drep + " must be a non-empty array"); continue; }
              for (var ci = 0; ci < pool.length; ci++) {
                (function (cs, cidx) {
                  var lab = "derived.chains." + drule + "." + drep + "[" + cidx + "]";
                  if (!isObj(cs)) { err(sourceLabel + ": " + lab + " must be an object"); return; }
                  var cks = Object.keys(cs);
                  for (var ci2 = 0; ci2 < cks.length; ci2++) if (["atoms", "len", "fg", "fgCover", "anchors", "multi", "dbl"].indexOf(cks[ci2]) < 0) err(sourceLabel + ": " + lab + " has unknown field '" + cks[ci2] + "'");
                  if (!reps[drep] || reps[drep].error) { err(sourceLabel + ": " + lab + ": representation missing or unreadable"); return; }
                  if (checkCarbonChain(reps[drep], cs.atoms, sourceLabel + " " + lab + ".atoms", errors)) {
                    if (cs.len !== cs.atoms.length) err(sourceLabel + ": " + lab + ".len must equal atoms.length");
                  }
                  if (!isStrOrNull(cs.fg)) err(sourceLabel + ": " + lab + ".fg must be string or null");
                  var nk = ["fgCover", "anchors", "multi", "dbl"];
                  for (var nn = 0; nn < nk.length; nn++) if (!isInt(cs[nk[nn]]) || cs[nk[nn]] < 0) err(sourceLabel + ": " + lab + "." + nk[nn] + " must be a non-negative integer");
                })(pool[ci], ci);
              }
            }
            if (dbyRep.condensed && dbyRep.expanded && dbyRep.condensed[0] && dbyRep.expanded[0] &&
                JSON.stringify(dbyRep.condensed[0].atoms) !== JSON.stringify(dbyRep.expanded[0].atoms)) {
              err(sourceLabel + ": derived.chains." + drule + ": condensed chain must equal expanded chain");
            }
          }
          // reference comparison: same-engine diff is a failure, engine change is a report
          if (isObj(rec.reference) && isObj(rec.reference.chains)) {
            var rrules2 = Object.keys(rec.reference.chains);
            for (var rr2 = 0; rr2 < rrules2.length; rr2++) {
              var rule2 = rrules2[rr2];
              var rc = rec.reference.chains[rule2], dc = derivedChains[rule2];
              if (!isObj(rc) || !isObj(dc)) continue;
              var rreps2 = Object.keys(rc);
              for (var rp2 = 0; rp2 < rreps2.length; rp2++) {
                var rep2 = rreps2[rp2];
                var refAtoms = rc[rep2];
                var pool2 = dc[rep2];
                if (!Array.isArray(refAtoms) || !Array.isArray(pool2) || !pool2[0] || !pool2[0].atoms) continue;
                if (JSON.stringify(refAtoms) !== JSON.stringify(pool2[0].atoms)) {
                  var msg = sourceLabel + ": reference.chains." + rule2 + "." + rep2 + " " + JSON.stringify(refAtoms) +
                    " differs from derived.chains[" + rule2 + "][" + rep2 + "][0].atoms " + JSON.stringify(pool2[0].atoms);
                  var cmp2 = verCmp(d.engine, coreVersion);
                  if (cmp2 === 0) err(msg + " (same engine: failure)");
                  else warn(msg + " (engine " + d.engine + " vs core " + coreVersion + ": report only; --bless re-stamps)");
                }
              }
            }
          }
        }
        if (d.names !== undefined && !Array.isArray(d.names)) err(sourceLabel + ": derived.names must be an array");
        if (Array.isArray(d.names)) {
          for (var ni = 0; ni < d.names.length; ni++) {
            var n = d.names[ni];
            var nlab = "derived.names[" + ni + "]";
            if (!isObj(n)) { err(sourceLabel + ": " + nlab + " must be an object"); continue; }
            var nkeys = Object.keys(n);
            for (i = 0; i < nkeys.length; i++) if (["lang", "rule", "substStyle", "etherStyle", "representation", "chain", "text", "delegated"].indexOf(nkeys[i]) < 0) err(sourceLabel + ": " + nlab + " has unknown field '" + nkeys[i] + "'");
            if (["gr", "en"].indexOf(n.lang) < 0) err(sourceLabel + ": " + nlab + ".lang must be gr|en");
            if (!isStr(n.rule) || !RULE_RE.test(n.rule)) err(sourceLabel + ": " + nlab + ".rule must be a rule id");
            if (!isStr(n.text)) err(sourceLabel + ": " + nlab + ".text must be a string");
            if (n.substStyle !== undefined && ["school", "sys"].indexOf(n.substStyle) < 0) err(sourceLabel + ": " + nlab + ".substStyle invalid");
            if (n.etherStyle !== undefined && ["iupac", "common"].indexOf(n.etherStyle) < 0) err(sourceLabel + ": " + nlab + ".etherStyle invalid");
            if (n.representation !== undefined && REP_NAMES.indexOf(n.representation) < 0) err(sourceLabel + ": " + nlab + ".representation invalid");
            if (n.chain !== undefined && (!isInt(n.chain) || n.chain < 0)) err(sourceLabel + ": " + nlab + ".chain must be a non-negative integer");
            if (n.delegated !== undefined && typeof n.delegated !== "boolean") err(sourceLabel + ": " + nlab + ".delegated must be boolean");
            if (namingUnsupported && n.lang === "gr" && isStr(n.text) && n.text.trim()) err(sourceLabel + ": naming.status unsupported must not carry a Greek name (" + nlab + ")");
          }
        }
        if (d.ethers !== undefined && !isObj(d.ethers)) err(sourceLabel + ": derived.ethers must be an object");
        if (d.classification !== undefined && !isObj(d.classification)) err(sourceLabel + ": derived.classification must be an object");
        if (d.smiles !== undefined && !isStrOrNull(d.smiles)) err(sourceLabel + ": derived.smiles must be string or null");
      }
    }

    // ethers (structure only, no label text)
    if (rec.ethers !== undefined) {
      var et = rec.ethers;
      if (!isObj(et)) err(sourceLabel + ": ethers must be an object");
      else {
        noLabelText(et, "ethers", errors);
        keys = Object.keys(et);
        for (i = 0; i < keys.length; i++) if (["common", "substitutive"].indexOf(keys[i]) < 0) err(sourceLabel + ": ethers has unknown field '" + keys[i] + "'");
        if (!keys.length) err(sourceLabel + ": ethers must have common and/or substitutive");
        if (et.common !== undefined) {
          var c = et.common;
          if (!isObj(c)) err(sourceLabel + ": ethers.common must be an object");
          else {
            keys = Object.keys(c);
            for (i = 0; i < keys.length; i++) if (["symmetric", "groups"].indexOf(keys[i]) < 0) err(sourceLabel + ": ethers.common has unknown field '" + keys[i] + "'");
            if (typeof c.symmetric !== "boolean") err(sourceLabel + ": ethers.common.symmetric must be boolean");
            if (!Array.isArray(c.groups) || !c.groups.length) err(sourceLabel + ": ethers.common.groups must be a non-empty array");
            else {
              for (var gi = 0; gi < c.groups.length; gi++) {
                (function (g, gidx) {
                  var glab = "ethers.common.groups[" + gidx + "]";
                  if (!isObj(g)) { err(sourceLabel + ": " + glab + " must be an object"); return; }
                  var gks = Object.keys(g);
                  for (var gk = 0; gk < gks.length; gk++) if (["role", "atoms", "parentChain", "attachLocant", "substituents"].indexOf(gks[gk]) < 0) err(sourceLabel + ": " + glab + " has unknown field '" + gks[gk] + "'");
                  if (["parent", "alkoxy"].indexOf(g.role) < 0) err(sourceLabel + ": " + glab + ".role must be parent|alkoxy");
                  var ffs = ["atoms", "parentChain"];
                  for (var fi = 0; fi < ffs.length; fi++) {
                    var fld = ffs[fi];
                    if (!checkRepKeys(g[fld], reps, sourceLabel + " " + glab + "." + fld, errors)) continue;
                    for (var mr = 0; mr < REP_NAMES.length; mr++) {
                      var mrep = REP_NAMES[mr];
                      if (!Object.prototype.hasOwnProperty.call(g[fld], mrep)) continue;
                      var mm = reps[mrep];
                      if (!mm || mm.error) continue;
                      if (fld === "atoms") {
                        var al = g[fld][mrep];
                        if (!Array.isArray(al)) { err(sourceLabel + ": " + glab + "." + fld + "." + mrep + ": expected an array"); continue; }
                        for (var ai2 = 0; ai2 < al.length; ai2++) if (!isInt(al[ai2]) || al[ai2] < 1 || al[ai2] > mm.atoms.length || mm.atoms[al[ai2] - 1].el !== "C") err(sourceLabel + ": " + glab + "." + fld + "." + mrep + ": atom " + al[ai2] + " is not a carbon");
                      } else checkCarbonChain(mm, g[fld][mrep], sourceLabel + " " + glab + "." + fld + "." + mrep, errors);
                    }
                  }
                  checkAttachLocants(g.parentChain, g.attachLocant, sourceLabel + " " + glab, errors);
                  if (!Array.isArray(g.substituents)) err(sourceLabel + ": " + glab + ".substituents must be an array");
                })(c.groups[gi], gi);
              }
            }
          }
        }
        if (et.substitutive !== undefined) {
          var s = et.substitutive;
          if (!isObj(s)) err(sourceLabel + ": ethers.substitutive must be an object");
          else {
            keys = Object.keys(s);
            for (i = 0; i < keys.length; i++) if (["parent", "alkoxy"].indexOf(keys[i]) < 0) err(sourceLabel + ": ethers.substitutive has unknown field '" + keys[i] + "'");
            var par = s.parent, alk = s.alkoxy;
            if (!isObj(par)) err(sourceLabel + ": ethers.substitutive.parent must be an object");
            else {
              keys = Object.keys(par);
              for (i = 0; i < keys.length; i++) if (["rule", "chain"].indexOf(keys[i]) < 0) err(sourceLabel + ": ethers.substitutive.parent has unknown field '" + keys[i] + "'");
              if (!isStr(par.rule) || !RULE_RE.test(par.rule)) err(sourceLabel + ": ethers.substitutive.parent.rule must be a rule id");
              if (!isInt(par.chain) || par.chain < 0) err(sourceLabel + ": ethers.substitutive.parent.chain must be a non-negative integer");
              else if (derivedChains && isObj(derivedChains[par.rule])) {
                var pools = derivedChains[par.rule];
                var pkeys = Object.keys(pools);
                for (var pk = 0; pk < pkeys.length; pk++) {
                  var pkm = pkeys[pk];
                  if (Array.isArray(pools[pkm]) && par.chain >= pools[pkm].length) err(sourceLabel + ": ethers.substitutive.parent.chain " + par.chain + " is out of range for " + par.rule + "." + pkm);
                }
              }
            }
            if (!isObj(alk)) err(sourceLabel + ": ethers.substitutive.alkoxy must be an object");
            else {
              keys = Object.keys(alk);
              for (i = 0; i < keys.length; i++) if (["parentChain", "attachLocant"].indexOf(keys[i]) < 0) err(sourceLabel + ": ethers.substitutive.alkoxy has unknown field '" + keys[i] + "'");
              if (checkRepKeys(alk.parentChain, reps, sourceLabel + " ethers.substitutive.alkoxy.parentChain", errors)) {
                for (var ak = 0; ak < REP_NAMES.length; ak++) {
                  var arep = REP_NAMES[ak];
                  if (!Object.prototype.hasOwnProperty.call(alk.parentChain, arep)) continue;
                  var am = reps[arep];
                  if (am && !am.error) checkCarbonChain(am, alk.parentChain[arep], sourceLabel + " ethers.substitutive.alkoxy.parentChain." + arep, errors);
                }
              }
              checkAttachLocants(alk.parentChain, alk.attachLocant, sourceLabel + " ethers.substitutive.alkoxy", errors);
            }
          }
        }
      }
    }

    return { errors: errors, warnings: warnings };
  }

  // Validate a parsed JSON payload (single record or bundle). Returns per-record
  // results plus top-level bundle errors so callers (CLI, sandbox UI) can show
  // them independently.
  function inspectPayload(parsed, opts) {
    opts = opts || {};
    var label = opts.label || "";
    var cv = opts.coreVersion || null;
    var errors = [], warnings = [], records = [];
    var kind = "molecule";
    if (isObj(parsed) && parsed.format === "mulermoc-molecule-bundle") {
      kind = "bundle";
      var allowed = ["format", "schemaVersion", "engine", "generatedAt", "count", "molecules"];
      var keys = Object.keys(parsed);
      for (var i = 0; i < keys.length; i++) if (allowed.indexOf(keys[i]) < 0) errors.push(label + ": bundle has unknown field '" + keys[i] + "'");
      if (parsed.schemaVersion !== 3) errors.push(label + ": bundle schemaVersion must be 3");
      if (!isStr(parsed.engine) || !parsed.engine) errors.push(label + ": bundle engine must be a non-empty string");
      if (!isStr(parsed.generatedAt) || !parsed.generatedAt) errors.push(label + ": bundle generatedAt must be a non-empty string");
      var mols = parsed.molecules;
      if (!isObj(mols)) errors.push(label + ": bundle molecules must be an object");
      else {
        var mkeys = Object.keys(mols);
        if (parsed.count !== mkeys.length) errors.push(label + ": bundle count " + parsed.count + " != molecules length " + mkeys.length);
        for (var mi = 0; mi < mkeys.length; mi++) {
          var mk = mkeys[mi];
          var r = checkRecord(mols[mk], mk, (label ? label + "#" : "") + mk, cv);
          records.push({ key: mk, record: mols[mk], errors: r.errors, warnings: r.warnings });
        }
      }
    } else {
      var label2 = label || ((isObj(parsed) && isStr(parsed.key)) ? parsed.key : "record");
      var r2 = checkRecord(parsed, opts.expectedKey || null, label2, cv);
      records.push({ key: (isObj(parsed) && isStr(parsed.key)) ? parsed.key : null, record: parsed, errors: r2.errors, warnings: r2.warnings });
    }
    return { kind: kind, errors: errors, warnings: warnings, records: records };
  }

  var api = {
    parseMol: parseMol,
    hillFromMol: hillFromMol,
    valenceErrors: valenceErrors,
    checkRecord: checkRecord,
    inspectPayload: inspectPayload,
  };
  if (typeof window !== "undefined") window.MulerRecord = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
