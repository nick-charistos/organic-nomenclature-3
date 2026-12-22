#!/usr/bin/env node
// validate-molecule.js — pure-Node structural validator for schema-v3 molecule
// records (v59.41). No dependencies: shape, V2000 molfiles, valence, chain
// paths, Hill formula, ethers, naming decline, duplicate keys.
//
//   node tools/muler-harness/validate-molecule.js <file-or-folder> [...]
//
// A folder is scanned recursively for *.json (schema.json / index.json skipped).
// Exits 1 on any failure or warning-free? Warnings never fail; errors do.
"use strict";
const fs = require("fs");
const path = require("path");

const CORE_FILE = path.resolve(__dirname, "..", "..", "js", "mulermoc-nom-core-59.js");
function readCoreVersion() {
  try {
    const t = fs.readFileSync(CORE_FILE, "utf8");
    const m = /MULER_CORE_VERSION\s*=\s*"([^"]+)"/.exec(t);
    return m ? m[1] : null;
  } catch (e) { return null; }
}
const CORE_VERSION = readCoreVersion();
function verParts(v) {
  const m = /^v?(\d+)\.(\d+)(?:\.(\d+))?/.exec(String(v || ""));
  return m ? [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3] || "0", 10)] : null;
}
function verCmp(a, b) {
  const pa = verParts(a), pb = verParts(b);
  if (!pa || !pb) return null;
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1;
  return 0;
}

const REP_NAMES = ["condensed", "expanded", "skeletal", "threeD"];
const REP2D = ["condensed", "expanded", "skeletal"];
const RULE_RE = /^[a-z][a-z0-9-]*$/;
const VALENCE = { H: 1, B: 3, C: 4, N: 3, O: 2, F: 1, Cl: 1, Br: 1, I: 1, Si: 4, P: 3, S: 2 };

function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
function isStr(v) { return typeof v === "string"; }
function isInt(v) { return Number.isInteger(v); }
function isStrOrNull(v) { return v === null || typeof v === "string"; }

function parseMol(text) {
  const lines = String(text || "").split(/\r?\n/);
  let ci = -1;
  for (let i = 0; i < lines.length; i++) if (lines[i].indexOf("V2000") >= 0) { ci = i; break; }
  if (ci < 0) return { error: "missing V2000 counts line" };
  const nA = parseInt(lines[ci].substring(0, 3), 10);
  const nB = parseInt(lines[ci].substring(3, 6), 10);
  if (!(nA > 0) || !(nB >= 0)) return { error: "invalid atom/bond counts" };
  if (lines.length < ci + 1 + nA + nB) return { error: "truncated atom/bond block" };
  const atoms = [], bonds = [];
  for (let i = 0; i < nA; i++) {
    const L = lines[ci + 1 + i] || "";
    const el = (L.substring(31, 34) || "").trim();
    if (!el) return { error: "atom " + (i + 1) + " has no element" };
    const code = parseInt((L.substring(36, 39) || "").trim(), 10);
    let chg = 0;
    if (code === 1) chg = 3; else if (code === 2) chg = 2; else if (code === 3) chg = 1;
    else if (code === 5) chg = -1; else if (code === 6) chg = -2; else if (code === 7) chg = -3;
    atoms.push({ el, chg });
  }
  for (let j = 0; j < nB; j++) {
    const parts = String(lines[ci + 1 + nA + j] || "").trim().split(/\s+/);
    const a = parseInt(parts[0], 10), b = parseInt(parts[1], 10), o = parseInt(parts[2], 10);
    if (!isInt(a) || !isInt(b) || a < 1 || a > nA || b < 1 || b > nA) return { error: "bond " + (j + 1) + " has an invalid atom index" };
    if (!(o >= 1 && o <= 4)) return { error: "bond " + (j + 1) + " has an invalid order" };
    bonds.push([a, b, o === 4 ? 1 : o]);
  }
  // M CHG overrides the atom-block charge codes.
  for (let i = ci + 1 + nA + nB; i < lines.length; i++) {
    const mt = String(lines[i] || "").trim();
    if (/^M\s+END\b/.test(mt)) break;
    if (!/^M\s+CHG\b/.test(mt)) continue;
    const q = mt.split(/\s+/);
    const qn = parseInt(q[2], 10) || 0;
    for (let k = 0; k < qn; k++) {
      const ai = parseInt(q[3 + k * 2], 10), av = parseInt(q[4 + k * 2], 10);
      if (ai >= 1 && ai <= nA && isInt(av)) atoms[ai - 1].chg = av;
    }
    break;
  }
  return { atoms, bonds };
}

function valenceErrors(mol, label) {
  const errs = [];
  const sums = new Array(mol.atoms.length).fill(0);
  for (const b of mol.bonds) { sums[b[0] - 1] += b[2]; sums[b[1] - 1] += b[2]; }
  for (let i = 0; i < mol.atoms.length; i++) {
    const a = mol.atoms[i];
    let v = VALENCE[a.el];
    if (v == null) continue; // outside the simple table; formula check handles it
    const ch = a.chg || 0;
    if (a.el === "C" && ch !== 0) v = 4 - Math.abs(ch);
    else if (a.el === "N" && ch === 1) v = 4;
    else if (a.el === "O" && ch === -1) v = 1;
    else if (ch !== 0) continue;
    if (sums[i] > v) errs.push(label + ": atom " + (i + 1) + " (" + a.el + ") has bond-order sum " + sums[i] + " > valence " + v);
  }
  return errs;
}

function hillFromMol(mol) {
  const counts = {};
  const sums = new Array(mol.atoms.length).fill(0);
  for (const a of mol.atoms) counts[a.el] = (counts[a.el] || 0) + 1;
  for (const b of mol.bonds) { sums[b[0] - 1] += b[2]; sums[b[1] - 1] += b[2]; }
  for (let i = 0; i < mol.atoms.length; i++) {
    const a = mol.atoms[i];
    if (a.el === "H") continue;
    let v = VALENCE[a.el];
    if (v == null) return null;
    const ch = a.chg || 0;
    if (a.el === "C" && ch !== 0) v = 4 - Math.abs(ch);
    else if (a.el === "N" && ch === 1) v = 4;
    else if (a.el === "O" && ch === -1) v = 1;
    else if (ch !== 0) return null;
    const imp = v - sums[i];
    if (imp < 0) return null;
    if (imp > 0) counts.H = (counts.H || 0) + imp;
  }
  const parts = [];
  if (counts.C) {
    parts.push("C" + (counts.C > 1 ? counts.C : ""));
    if (counts.H) parts.push("H" + (counts.H > 1 ? counts.H : ""));
    delete counts.C; delete counts.H;
  }
  for (const el of Object.keys(counts).sort()) {
    const n = counts[el];
    if (n > 0) parts.push(el + (n > 1 ? n : ""));
  }
  return parts.length ? parts.join("") : null;
}

function bondSet(mol) {
  const s = new Set();
  for (const b of mol.bonds) { s.add(b[0] + "-" + b[1]); s.add(b[1] + "-" + b[0]); }
  return s;
}

function checkCarbonChain(mol, atoms, label, errs) {
  if (!Array.isArray(atoms) || !atoms.length) { errs.push(label + ": chain is empty"); return false; }
  const n = mol.atoms.length;
  const bs = bondSet(mol);
  const seen = new Set();
  for (let i = 0; i < atoms.length; i++) {
    const a = atoms[i];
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
  let n = 0;
  for (const k of Object.keys(obj)) {
    n++;
    if (REP_NAMES.indexOf(k) < 0) { errs.push(label + ": unknown representation key '" + k + "'"); continue; }
    if (!reps[k] || reps[k].error) errs.push(label + ": representation '" + k + "' is not present");
  }
  if (!n) errs.push(label + ": empty representation map");
  return n > 0;
}

function noLabelText(obj, trail, errs) {
  if (!obj || typeof obj !== "object") return;
  if (Array.isArray(obj)) { for (let i = 0; i < obj.length; i++) noLabelText(obj[i], trail + "[" + i + "]", errs); return; }
  for (const k of Object.keys(obj)) {
    if (/^(label|labelSys|labelSysEN|labelGR|labelEN|text|name)$/i.test(k)) errs.push(trail + "." + k + ": ether descriptors must not store label text");
    noLabelText(obj[k], trail + "." + k, errs);
  }
}

function checkAttachLocants(parentChain, attachLocant, label, errs) {
  if (!isObj(attachLocant)) { errs.push(label + ": attachLocant must be an object"); return; }
  for (const rep of Object.keys(attachLocant)) {
    if (REP_NAMES.indexOf(rep) < 0) { errs.push(label + ".attachLocant: unknown representation '" + rep + "'"); continue; }
    const loc = attachLocant[rep];
    if (loc === null) continue;
    if (!isInt(loc) || loc < 1) { errs.push(label + ".attachLocant." + rep + ": must be a positive integer or null"); continue; }
    const pc = parentChain && parentChain[rep];
    if (!Array.isArray(pc) || !pc.length) { errs.push(label + ".attachLocant." + rep + ": no parentChain for this representation"); continue; }
    if (loc > pc.length) errs.push(label + ".attachLocant." + rep + ": locant " + loc + " is outside parentChain length " + pc.length);
  }
}

function checkRecord(rec, expectedKey, sourceLabel) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);
  if (!isObj(rec)) { err(sourceLabel + ": record is not an object"); return { errors, warnings }; }
  const allowedTop = ["format", "schemaVersion", "key", "formula", "inchiKey", "aliases", "representations", "reference", "ethers", "provenance", "oracle", "naming", "derived"];
  for (const k of Object.keys(rec)) if (allowedTop.indexOf(k) < 0) err(sourceLabel + ": unknown top-level field '" + k + "'");
  if (rec.format !== "mulermoc-molecule") err(sourceLabel + ": format must be 'mulermoc-molecule'");
  if (rec.schemaVersion !== 3) err(sourceLabel + ": schemaVersion must be 3");
  if (!isStr(rec.key) || !/^[A-Za-z0-9_.-]+$/.test(rec.key)) err(sourceLabel + ": key must match ^[A-Za-z0-9_.-]+$");
  if (expectedKey && rec.key !== expectedKey) err(sourceLabel + ": key '" + rec.key + "' does not match expected '" + expectedKey + "'");
  if (!isStr(rec.formula) || !rec.formula.trim()) err(sourceLabel + ": formula (menu label) must be a non-empty string");
  if (rec.inchiKey !== undefined && !isStrOrNull(rec.inchiKey)) err(sourceLabel + ": inchiKey must be string or null");
  if (rec.aliases !== undefined && (!Array.isArray(rec.aliases) || rec.aliases.some((a) => !isStr(a)))) err(sourceLabel + ": aliases must be an array of strings");

  // representations
  const reps = {};
  if (!isObj(rec.representations)) err(sourceLabel + ": representations must be an object");
  else {
    for (const k of Object.keys(rec.representations)) if (REP_NAMES.indexOf(k) < 0) err(sourceLabel + ": unknown representation '" + k + "'");
    for (const r of REP2D) if (!rec.representations[r]) err(sourceLabel + ": missing representation '" + r + "'");
    for (const r of REP_NAMES) {
      const b = rec.representations[r];
      if (!b) continue;
      const lab = r + " representation";
      if (!isObj(b)) { err(sourceLabel + ": " + lab + " must be an object"); continue; }
      const wantFmt = r === "threeD" ? "sdf" : "mol";
      for (const k of Object.keys(b)) if (["format", "mdl", "mol", "source", "file"].indexOf(k) < 0) err(sourceLabel + ": " + lab + " has unknown field '" + k + "'");
      if (b.format !== wantFmt) err(sourceLabel + ": " + lab + " format must be '" + wantFmt + "'");
      if (b.mdl !== "V2000") err(sourceLabel + ": " + lab + " mdl must be 'V2000'");
      if (!isStr(b.mol) || !b.mol.trim()) err(sourceLabel + ": " + lab + " mol text is empty");
      if (!isStr(b.source) || !b.source.trim()) err(sourceLabel + ": " + lab + " source must be a non-empty string");
      if (r === "threeD" && b.file !== undefined && !isStrOrNull(b.file)) err(sourceLabel + ": threeD file must be string or null");
      if (isStr(b.mol) && b.mol.trim()) {
        const m = parseMol(b.mol);
        reps[r] = m;
        if (m.error) err(sourceLabel + ": " + lab + ": " + m.error);
        else {
          for (const ve of valenceErrors(m, sourceLabel + " " + lab)) err(ve);
          reps[r].bonded = bondSet(m);
        }
      }
    }
  }

  // helper for nested atoms/chains
  const checkChainField = (atoms, rep, label) => {
    const m = reps[rep];
    if (!m || m.error) return;
    checkCarbonChain(m, atoms, sourceLabel + " " + label, errors);
  };

  // reference
  if (rec.reference !== undefined) {
    const ref = rec.reference;
    if (!isObj(ref)) err(sourceLabel + ": reference must be an object");
    else {
      for (const k of Object.keys(ref)) if (["source", "verifiedAt", "chains"].indexOf(k) < 0) err(sourceLabel + ": reference has unknown field '" + k + "'");
      if (ref.source !== undefined && !isStr(ref.source)) err(sourceLabel + ": reference.source must be a string");
      if (ref.verifiedAt !== undefined && !isStrOrNull(ref.verifiedAt)) err(sourceLabel + ": reference.verifiedAt must be string or null");
      if (!isObj(ref.chains)) err(sourceLabel + ": reference.chains must be an object");
      else {
        for (const rule of Object.keys(ref.chains)) {
          if (!RULE_RE.test(rule)) err(sourceLabel + ": reference rule id '" + rule + "' is invalid");
          const byRep = ref.chains[rule];
          if (!isObj(byRep)) { err(sourceLabel + ": reference.chains." + rule + " must be an object"); continue; }
          for (const rep of Object.keys(byRep)) {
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
    const p = rec.provenance;
    for (const k of Object.keys(p)) if (["author", "proposedName", "note", "status", "verdicts", "history"].indexOf(k) < 0) err(sourceLabel + ": provenance has unknown field '" + k + "'");
    for (const k of ["author", "proposedName", "note"]) if (!isStr(p[k])) err(sourceLabel + ": provenance." + k + " must be a string");
    if (["draft", "candidate", "verified"].indexOf(p.status) < 0) err(sourceLabel + ": provenance.status must be draft|candidate|verified");
    if (!Array.isArray(p.history)) err(sourceLabel + ": provenance.history must be an array");
    if (!isObj(p.verdicts)) err(sourceLabel + ": provenance.verdicts must be an object");
    else {
      const v = p.verdicts;
      for (const k of Object.keys(v)) if (["gr", "en", "enAutoValidated", "enAutoSource"].indexOf(k) < 0) err(sourceLabel + ": provenance.verdicts has unknown field '" + k + "'");
      if (["unconfirmed", "correct", "wrong"].indexOf(v.gr) < 0) err(sourceLabel + ": provenance.verdicts.gr invalid");
      if (["unconfirmed", "correct", "wrong"].indexOf(v.en) < 0) err(sourceLabel + ": provenance.verdicts.en invalid");
      if (typeof v.enAutoValidated !== "boolean") err(sourceLabel + ": provenance.verdicts.enAutoValidated must be boolean");
      if ([null, "openclatura", "openclatura-sys", "pubchem", "pubchem-sys"].indexOf(v.enAutoSource) < 0) err(sourceLabel + ": provenance.verdicts.enAutoSource invalid");
    }
  }

  // oracle
  if (!isObj(rec.oracle)) err(sourceLabel + ": oracle must be an object");
  else {
    const o = rec.oracle;
    for (const k of Object.keys(o)) if (["pubchem", "openclatura", "identity"].indexOf(k) < 0) err(sourceLabel + ": oracle has unknown field '" + k + "'");
    if (!isObj(o.pubchem)) err(sourceLabel + ": oracle.pubchem must be an object");
    else {
      const pc = o.pubchem;
      for (const k of Object.keys(pc)) if (["cid", "iupac", "title", "systematic"].indexOf(k) < 0) err(sourceLabel + ": oracle.pubchem has unknown field '" + k + "'");
      if (!(pc.cid === null || (isInt(pc.cid) && pc.cid >= 1))) err(sourceLabel + ": oracle.pubchem.cid must be a positive integer or null");
      for (const k of ["iupac", "title", "systematic"]) if (!isStrOrNull(pc[k])) err(sourceLabel + ": oracle.pubchem." + k + " must be string or null");
    }
    if (!isObj(o.openclatura)) err(sourceLabel + ": oracle.openclatura must be an object");
    else {
      const oc = o.openclatura;
      for (const k of Object.keys(oc)) if (["name", "opsin", "done"].indexOf(k) < 0) err(sourceLabel + ": oracle.openclatura has unknown field '" + k + "'");
      if (!isStrOrNull(oc.name)) err(sourceLabel + ": oracle.openclatura.name must be string or null");
      if (!isStrOrNull(oc.opsin)) err(sourceLabel + ": oracle.openclatura.opsin must be string or null");
      if (typeof oc.done !== "boolean") err(sourceLabel + ": oracle.openclatura.done must be boolean");
    }
    if (!isObj(o.identity)) err(sourceLabel + ": oracle.identity must be an object");
    else {
      const id = o.identity;
      for (const k of Object.keys(id)) if (["smiles", "canonicalSmiles"].indexOf(k) < 0) err(sourceLabel + ": oracle.identity has unknown field '" + k + "'");
      if (!isStrOrNull(id.smiles)) err(sourceLabel + ": oracle.identity.smiles must be string or null");
      if (!isStrOrNull(id.canonicalSmiles)) err(sourceLabel + ": oracle.identity.canonicalSmiles must be string or null");
    }
  }

  // naming (decline diagnostics)
  let namingUnsupported = false;
  if (rec.naming !== undefined) {
    const nm = rec.naming;
    if (!isObj(nm)) err(sourceLabel + ": naming must be an object");
    else {
      namingUnsupported = nm.status === "unsupported";
      for (const k of Object.keys(nm)) if (["status", "rule", "engine", "reason", "callSite", "frame", "at", "features", "snapshot"].indexOf(k) < 0) err(sourceLabel + ": naming has unknown field '" + k + "'");
      if (nm.status !== "unsupported") err(sourceLabel + ": naming.status must be 'unsupported'");
      if (!isStr(nm.rule) || !RULE_RE.test(nm.rule)) err(sourceLabel + ": naming.rule must be a rule id");
      if (!isStr(nm.engine) || !nm.engine) err(sourceLabel + ": naming.engine must be a non-empty string");
      if (!isStr(nm.reason) || !nm.reason.trim()) err(sourceLabel + ": naming.reason must be a non-empty string");
      for (const k of ["callSite", "frame", "at"]) if (nm[k] !== undefined && !isStrOrNull(nm[k])) err(sourceLabel + ": naming." + k + " must be string or null");
      if (nm.features !== undefined && !Array.isArray(nm.features)) err(sourceLabel + ": naming.features must be an array");
      if (nm.snapshot !== undefined && !(nm.snapshot === null || isObj(nm.snapshot))) err(sourceLabel + ": naming.snapshot must be object or null");
    }
  }

  // derived
  let derivedChains = null;
  if (rec.derived !== undefined) {
    const d = rec.derived;
    if (!isObj(d)) err(sourceLabel + ": derived must be an object");
    else {
      for (const k of Object.keys(d)) if (["engine", "molecularFormula", "chains", "names", "ethers", "classification", "smiles"].indexOf(k) < 0) err(sourceLabel + ": derived has unknown field '" + k + "'");
      if (!isStr(d.engine) || !d.engine) err(sourceLabel + ": derived.engine must be a non-empty string");
      else {
        const cmp = CORE_VERSION ? verCmp(d.engine, CORE_VERSION) : null;
        if (cmp === 1) err(sourceLabel + ": derived.engine " + d.engine + " is newer than core " + CORE_VERSION);
      }
      // molecular formula check against molfiles
      if (d.molecularFormula !== undefined && !isStrOrNull(d.molecularFormula)) err(sourceLabel + ": derived.molecularFormula must be string or null");
      const formulaReps = ["expanded", "threeD", "condensed", "skeletal"];
      const computed = [];
      for (const r of formulaReps) {
        if (!reps[r] || reps[r].error) continue;
        const f = hillFromMol(reps[r]);
        if (f) computed.push({ r, f });
      }
      if (!computed.length) warn(sourceLabel + ": derived.molecularFormula not verifiable (no countable molfile)");
      else if (isStr(d.molecularFormula)) {
        for (const c of computed) if (c.f !== d.molecularFormula) err(sourceLabel + ": derived.molecularFormula " + d.molecularFormula + " does not match " + c.r + " molfile formula " + c.f);
      } else if (d.molecularFormula === null || d.molecularFormula === undefined) {
        err(sourceLabel + ": derived.molecularFormula is missing/null but computable as " + computed[0].f);
      }
      // chains
      derivedChains = (isObj(d.chains)) ? d.chains : null;
      if (d.chains !== undefined && !isObj(d.chains)) err(sourceLabel + ": derived.chains must be an object");
      if (derivedChains) {
        for (const rule of Object.keys(derivedChains)) {
          if (!RULE_RE.test(rule)) err(sourceLabel + ": derived.chains rule id '" + rule + "' is invalid");
          const byRep = derivedChains[rule];
          if (!isObj(byRep)) { err(sourceLabel + ": derived.chains." + rule + " must be an object"); continue; }
          for (const rep of Object.keys(byRep)) {
            if (REP_NAMES.indexOf(rep) < 0) { err(sourceLabel + ": derived.chains." + rule + ": unknown representation '" + rep + "'"); continue; }
            const pool = byRep[rep];
            if (!Array.isArray(pool) || !pool.length) { err(sourceLabel + ": derived.chains." + rule + "." + rep + " must be a non-empty array"); continue; }
            pool.forEach((cs, ci) => {
              const lab = "derived.chains." + rule + "." + rep + "[" + ci + "]";
              if (!isObj(cs)) { err(sourceLabel + ": " + lab + " must be an object"); return; }
              for (const k of Object.keys(cs)) if (["atoms", "len", "fg", "fgCover", "anchors", "multi", "dbl"].indexOf(k) < 0) err(sourceLabel + ": " + lab + " has unknown field '" + k + "'");
              if (!reps[rep] || reps[rep].error) { err(sourceLabel + ": " + lab + ": representation missing or unreadable"); return; }
              if (checkCarbonChain(reps[rep], cs.atoms, sourceLabel + " " + lab + ".atoms", errors)) {
                if (cs.len !== cs.atoms.length) err(sourceLabel + ": " + lab + ".len must equal atoms.length");
              }
              if (!isStrOrNull(cs.fg)) err(sourceLabel + ": " + lab + ".fg must be string or null");
              for (const k of ["fgCover", "anchors", "multi", "dbl"]) if (!isInt(cs[k]) || cs[k] < 0) err(sourceLabel + ": " + lab + "." + k + " must be a non-negative integer");
            });
          }
          if (byRep.condensed && byRep.expanded && byRep.condensed[0] && byRep.expanded[0] &&
              JSON.stringify(byRep.condensed[0].atoms) !== JSON.stringify(byRep.expanded[0].atoms)) {
            err(sourceLabel + ": derived.chains." + rule + ": condensed chain must equal expanded chain");
          }
        }
        // reference comparison: same-engine diff is a failure, engine change is a report
        if (isObj(rec.reference) && isObj(rec.reference.chains)) {
          for (const rule of Object.keys(rec.reference.chains)) {
            const rc = rec.reference.chains[rule], dc = derivedChains[rule];
            if (!isObj(rc) || !isObj(dc)) continue;
            for (const rep of Object.keys(rc)) {
              const refAtoms = rc[rep];
              const pool = dc[rep];
              if (!Array.isArray(refAtoms) || !Array.isArray(pool) || !pool[0] || !pool[0].atoms) continue;
              if (JSON.stringify(refAtoms) !== JSON.stringify(pool[0].atoms)) {
                const msg = sourceLabel + ": reference.chains." + rule + "." + rep + " " + JSON.stringify(refAtoms) +
                  " differs from derived.chains[" + rule + "][" + rep + "][0].atoms " + JSON.stringify(pool[0].atoms);
                const cmp = verCmp(d.engine, CORE_VERSION);
                if (cmp === 0) err(msg + " (same engine: failure)");
                else warn(msg + " (engine " + d.engine + " vs core " + CORE_VERSION + ": report only; --bless re-stamps)");
              }
            }
          }
        }
      }
      // names
      if (d.names !== undefined && !Array.isArray(d.names)) err(sourceLabel + ": derived.names must be an array");
      if (Array.isArray(d.names)) {
        d.names.forEach((n, i) => {
          const lab = "derived.names[" + i + "]";
          if (!isObj(n)) { err(sourceLabel + ": " + lab + " must be an object"); return; }
          for (const k of Object.keys(n)) if (["lang", "rule", "substStyle", "etherStyle", "representation", "chain", "text", "delegated"].indexOf(k) < 0) err(sourceLabel + ": " + lab + " has unknown field '" + k + "'");
          if (["gr", "en"].indexOf(n.lang) < 0) err(sourceLabel + ": " + lab + ".lang must be gr|en");
          if (!isStr(n.rule) || !RULE_RE.test(n.rule)) err(sourceLabel + ": " + lab + ".rule must be a rule id");
          if (!isStr(n.text)) err(sourceLabel + ": " + lab + ".text must be a string");
          if (n.substStyle !== undefined && ["school", "sys"].indexOf(n.substStyle) < 0) err(sourceLabel + ": " + lab + ".substStyle invalid");
          if (n.etherStyle !== undefined && ["iupac", "common"].indexOf(n.etherStyle) < 0) err(sourceLabel + ": " + lab + ".etherStyle invalid");
          if (n.representation !== undefined && REP_NAMES.indexOf(n.representation) < 0) err(sourceLabel + ": " + lab + ".representation invalid");
          if (n.chain !== undefined && (!isInt(n.chain) || n.chain < 0)) err(sourceLabel + ": " + lab + ".chain must be a non-negative integer");
          if (n.delegated !== undefined && typeof n.delegated !== "boolean") err(sourceLabel + ": " + lab + ".delegated must be boolean");
          if (namingUnsupported && n.lang === "gr" && isStr(n.text) && n.text.trim()) err(sourceLabel + ": naming.status unsupported must not carry a Greek name (" + lab + ")");
        });
      }
      if (d.ethers !== undefined && !isObj(d.ethers)) err(sourceLabel + ": derived.ethers must be an object");
      if (d.classification !== undefined && !isObj(d.classification)) err(sourceLabel + ": derived.classification must be an object");
      if (d.smiles !== undefined && !isStrOrNull(d.smiles)) err(sourceLabel + ": derived.smiles must be string or null");
    }
  }

  // ethers (structure only, no label text)
  if (rec.ethers !== undefined) {
    const et = rec.ethers;
    if (!isObj(et)) err(sourceLabel + ": ethers must be an object");
    else {
      noLabelText(et, "ethers", errors);
      for (const k of Object.keys(et)) if (["common", "substitutive"].indexOf(k) < 0) err(sourceLabel + ": ethers has unknown field '" + k + "'");
      if (!Object.keys(et).length) err(sourceLabel + ": ethers must have common and/or substitutive");
      if (et.common !== undefined) {
        const c = et.common;
        if (!isObj(c)) err(sourceLabel + ": ethers.common must be an object");
        else {
          for (const k of Object.keys(c)) if (["symmetric", "groups"].indexOf(k) < 0) err(sourceLabel + ": ethers.common has unknown field '" + k + "'");
          if (typeof c.symmetric !== "boolean") err(sourceLabel + ": ethers.common.symmetric must be boolean");
          if (!Array.isArray(c.groups) || !c.groups.length) err(sourceLabel + ": ethers.common.groups must be a non-empty array");
          else c.groups.forEach((g, gi) => {
            const lab = "ethers.common.groups[" + gi + "]";
            if (!isObj(g)) { err(sourceLabel + ": " + lab + " must be an object"); return; }
            for (const k of Object.keys(g)) if (["role", "atoms", "parentChain", "attachLocant", "substituents"].indexOf(k) < 0) err(sourceLabel + ": " + lab + " has unknown field '" + k + "'");
            if (["parent", "alkoxy"].indexOf(g.role) < 0) err(sourceLabel + ": " + lab + ".role must be parent|alkoxy");
            for (const f of ["atoms", "parentChain"]) {
              if (!checkRepKeys(g[f], reps, sourceLabel + " " + lab + "." + f, errors)) continue;
              for (const rep of Object.keys(g[f])) {
                const m = reps[rep];
                if (!m || m.error) continue;
                if (f === "atoms") {
                  for (const a of g[f][rep]) if (!isInt(a) || a < 1 || a > m.atoms.length || m.atoms[a - 1].el !== "C") err(sourceLabel + ": " + lab + "." + f + "." + rep + ": atom " + a + " is not a carbon");
                } else checkCarbonChain(m, g[f][rep], sourceLabel + " " + lab + "." + f + "." + rep, errors);
              }
            }
            checkAttachLocants(g.parentChain, g.attachLocant, sourceLabel + " " + lab, errors);
            if (!Array.isArray(g.substituents)) err(sourceLabel + ": " + lab + ".substituents must be an array");
          });
        }
      }
      if (et.substitutive !== undefined) {
        const s = et.substitutive;
        if (!isObj(s)) err(sourceLabel + ": ethers.substitutive must be an object");
        else {
          for (const k of Object.keys(s)) if (["parent", "alkoxy"].indexOf(k) < 0) err(sourceLabel + ": ethers.substitutive has unknown field '" + k + "'");
          const par = s.parent, alk = s.alkoxy;
          if (!isObj(par)) err(sourceLabel + ": ethers.substitutive.parent must be an object");
          else {
            for (const k of Object.keys(par)) if (["rule", "chain"].indexOf(k) < 0) err(sourceLabel + ": ethers.substitutive.parent has unknown field '" + k + "'");
            if (!isStr(par.rule) || !RULE_RE.test(par.rule)) err(sourceLabel + ": ethers.substitutive.parent.rule must be a rule id");
            if (!isInt(par.chain) || par.chain < 0) err(sourceLabel + ": ethers.substitutive.parent.chain must be a non-negative integer");
            else if (derivedChains && isObj(derivedChains[par.rule]) && isObj(rec.derived)) {
              const pools = derivedChains[par.rule];
              for (const rep of Object.keys(pools)) {
                if (Array.isArray(pools[rep]) && par.chain >= pools[rep].length) err(sourceLabel + ": ethers.substitutive.parent.chain " + par.chain + " is out of range for " + par.rule + "." + rep);
              }
            }
          }
          if (!isObj(alk)) err(sourceLabel + ": ethers.substitutive.alkoxy must be an object");
          else {
            for (const k of Object.keys(alk)) if (["parentChain", "attachLocant"].indexOf(k) < 0) err(sourceLabel + ": ethers.substitutive.alkoxy has unknown field '" + k + "'");
            if (!checkRepKeys(alk.parentChain, reps, sourceLabel + " ethers.substitutive.alkoxy.parentChain", errors)) { /* reported */ }
            else {
              for (const rep of Object.keys(alk.parentChain)) {
                const m = reps[rep];
                if (m && !m.error) checkCarbonChain(m, alk.parentChain[rep], sourceLabel + " ethers.substitutive.alkoxy.parentChain." + rep, errors);
              }
            }
            checkAttachLocants(alk.parentChain, alk.attachLocant, sourceLabel + " ethers.substitutive.alkoxy", errors);
          }
        }
      }
    }
  }

  return { errors, warnings };
}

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

function validateFile(filePath, relLabel, seenKeys, results) {
  let raw;
  try { raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, ""); }
  catch (e) { results.push({ file: relLabel, ok: false, errors: ["cannot read file: " + e.message], warnings: [] }); return; }
  let parsed;
  try { parsed = JSON.parse(raw); }
  catch (e) { results.push({ file: relLabel, ok: false, errors: ["invalid JSON: " + e.message], warnings: [] }); return; }
  if (isObj(parsed) && parsed.format === "mulermoc-molecule-bundle") {
    const errors = [], warnings = [];
    if (parsed.schemaVersion !== 3) errors.push("bundle schemaVersion must be 3");
    if (!isStr(parsed.engine) || !parsed.engine) errors.push("bundle engine must be a non-empty string");
    if (!isStr(parsed.generatedAt) || !parsed.generatedAt) errors.push("bundle generatedAt must be a non-empty string");
    const mols = parsed.molecules;
    if (!isObj(mols)) errors.push("bundle molecules must be an object");
    else {
      if (parsed.count !== Object.keys(mols).length) errors.push("bundle count " + parsed.count + " != molecules length " + Object.keys(mols).length);
      for (const k of Object.keys(mols)) {
        if (seenKeys.has(k)) errors.push("duplicate molecule key '" + k + "' (already seen in " + seenKeys.get(k) + ")");
        else seenKeys.set(k, relLabel);
        const r = checkRecord(mols[k], k, relLabel + "#" + k);
        for (const e of r.errors) errors.push(e);
        for (const w of r.warnings) warnings.push(w);
      }
    }
    results.push({ file: relLabel, ok: errors.length === 0, errors, warnings, records: isObj(mols) ? Object.keys(mols).length : 0 });
    return;
  }
  const stem = path.basename(filePath).replace(/\.json$/i, "");
  const r = checkRecord(parsed, stem, path.basename(filePath));
  if (isObj(parsed) && isStr(parsed.key)) {
    if (seenKeys.has(parsed.key)) r.errors.push("duplicate molecule key '" + parsed.key + "' (already seen in " + seenKeys.get(parsed.key) + ")");
    else seenKeys.set(parsed.key, relLabel);
  }
  results.push({ file: relLabel, ok: r.errors.length === 0, errors: r.errors, warnings: r.warnings });
}

function main() {
  const args = process.argv.slice(2);
  if (!args.length) {
    console.error("usage: node validate-molecule.js <file-or-folder> [...]");
    process.exit(2);
  }
  const results = [];
  const seenKeys = new Map();
  for (const a of args) {
    const abs = path.resolve(a);
    let st;
    try { st = fs.statSync(abs); } catch (e) { results.push({ file: a, ok: false, errors: ["path not found"], warnings: [] }); continue; }
    if (st.isDirectory()) {
      for (const f of listJsonFiles(abs)) validateFile(f, path.relative(process.cwd(), f) || f, seenKeys, results);
    } else validateFile(abs, path.relative(process.cwd(), abs) || a, seenKeys, results);
  }
  let pass = 0, fail = 0, warnings = 0;
  for (const r of results) {
    if (r.ok) { pass++; console.log("PASS " + r.file + (r.records ? " (" + r.records + " molecules)" : "")); }
    else { fail++; console.log("FAIL " + r.file); }
    for (const e of r.errors) console.log("  error: " + e);
    for (const w of r.warnings) { warnings++; console.log("  warning: " + w); }
  }
  console.log("\n" + pass + " passed, " + fail + " failed" + (warnings ? ", " + warnings + " warning(s)" : "") + (CORE_VERSION ? " (core " + CORE_VERSION + ")" : ""));
  if (fail) process.exitCode = 1;
}
main();
