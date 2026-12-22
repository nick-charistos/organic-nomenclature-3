#!/usr/bin/env node
// migrate-builtins.js — M6 one-time conversion of the 154 bundled v59 built-ins
// (js/jsme-nick-nomeclature-moc2-data_59.js + window.MOL2D + mols SDFs) into
// schema-v3 per-molecule files under molecules/builtin/.
//
//   node tools/muler-harness/migrate-builtins.js [--out molecules/builtin]
//
// Writes base records (structures, inline 3D SDF, hand-verified reference
// chains from the stored mainChain_* data, provenance/oracle defaults). The
// derived block is filled by `audit-naming.js <out> --bless` afterwards; this
// script does not overwrite existing files unless --force is passed.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..", "..");
const DATA_FILE = path.join(ROOT, "js", "jsme-nick-nomeclature-moc2-data_59.js");
const SDF_DIR = path.join(ROOT, "mols", "nomeclature-moc2");
let outDir = path.join(ROOT, "molecules", "builtin");
let force = false;
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--force") force = true;
  else if (process.argv[i] === "--out") outDir = path.resolve(process.argv[++i] || outDir);
}

function readLegacy() {
  const code = fs.readFileSync(DATA_FILE, "utf8");
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(code + "\nglobalThis.__ne = nameExamples; globalThis.__mol = window.MOL2D;", ctx);
  return { ne: ctx.__ne, mol: ctx.__mol };
}

function main() {
  const { ne, mol } = readLegacy();
  const keys = Object.keys(ne);
  fs.mkdirSync(outDir, { recursive: true });
  let written = 0, skipped = 0;
  const missing = [];
  for (const key of keys) {
    const entry = ne[key] || {};
    const m = (mol && mol[key]) || {};
    const fileOut = path.join(outDir, key + ".json");
    if (fs.existsSync(fileOut) && !force) { skipped++; continue; }
    if (!m.condensed || !m.expanded) { missing.push(key + " (2D)"); continue; }
    const sdfFile = path.join(SDF_DIR, key + "_3D.sdf");
    if (!fs.existsSync(sdfFile)) { missing.push(key + " (3D)"); continue; }
    const sdf = fs.readFileSync(sdfFile, "utf8");
    const reps = {
      condensed: { format: "mol", mdl: "V2000", mol: m.condensed, source: "namelecule" },
      expanded: { format: "mol", mdl: "V2000", mol: m.expanded, source: "derived" },
      threeD: { format: "sdf", mdl: "V2000", mol: sdf, source: "builtin-sdf", file: "mols/nomeclature-moc2/" + key + "_3D.sdf" },
    };
    if (m.skeletal) reps.skeletal = { format: "mol", mdl: "V2000", mol: m.skeletal, source: "jsme" };
    const rec = {
      format: "mulermoc-molecule",
      schemaVersion: 3,
      key: key,
      formula: entry.formula || "",
      inchiKey: null,
      aliases: [],
      representations: reps,
      provenance: {
        author: "",
        proposedName: "",
        note: "Migrated from v59 bundled data (M6).",
        status: "verified",
        verdicts: { gr: "unconfirmed", en: "unconfirmed", enAutoValidated: false, enAutoSource: null },
        history: [],
      },
      oracle: {
        pubchem: { cid: null, iupac: null, title: null, systematic: null },
        openclatura: { name: null, opsin: null, done: false },
        identity: { smiles: null, canonicalSmiles: null },
      },
    };
    const chains = {};
    if (Array.isArray(entry.mainChain_Condensed) && entry.mainChain_Condensed.length) chains.condensed = entry.mainChain_Condensed.slice();
    if (Array.isArray(entry.mainChain_Expanded) && entry.mainChain_Expanded.length) chains.expanded = entry.mainChain_Expanded.slice();
    if (m.skeletal && Array.isArray(entry.mainChain_Skeletal) && entry.mainChain_Skeletal.length) chains.skeletal = entry.mainChain_Skeletal.slice();
    if (Array.isArray(entry.mainChain3D) && entry.mainChain3D.length) chains.threeD = entry.mainChain3D.slice();
    if (Object.keys(chains).length) {
      rec.reference = {
        source: "v59 data (hand-verified)",
        verifiedAt: "2026-12-22",
        chains: { "school-pre2013": chains },
        history: [],
      };
    }
    fs.writeFileSync(fileOut, JSON.stringify(rec, null, 2) + "\n", "utf8");
    written++;
  }
  console.log(JSON.stringify({ out: path.relative(process.cwd(), outDir), total: keys.length, written, skipped, missing }, null, 1));
  if (missing.length) process.exitCode = 1;
}
main();
