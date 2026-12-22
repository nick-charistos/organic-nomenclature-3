#!/usr/bin/env node
// validate-molecule.js — pure-Node structural validator for schema-v3 molecule
// records (v59.41; v59.42 delegates the rules to js/mulermoc-nom-record-59.js,
// shared with the dev JSON sandbox). No npm dependency.
//
//   node tools/muler-harness/validate-molecule.js <file-or-folder> [...]
//
// A folder is scanned recursively for *.json (schema.json / index.json skipped).
// Warnings never fail; errors exit 1.
"use strict";
const fs = require("fs");
const path = require("path");
const recTools = require(path.resolve(__dirname, "..", "..", "js", "mulermoc-nom-record-59.js"));

const CORE_FILE = path.resolve(__dirname, "..", "..", "js", "mulermoc-nom-core-59.js");
function readCoreVersion() {
  try {
    const t = fs.readFileSync(CORE_FILE, "utf8");
    const m = /MULER_CORE_VERSION\s*=\s*"([^"]+)"/.exec(t);
    return m ? m[1] : null;
  } catch (e) { return null; }
}
const CORE_VERSION = readCoreVersion();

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
  const stripExt = path.basename(filePath).replace(/\.json$/i, "");
  const isBundle = parsed && typeof parsed === "object" && !Array.isArray(parsed) && parsed.format === "mulermoc-molecule-bundle";
  const ins = recTools.inspectPayload(parsed, {
    label: relLabel,
    coreVersion: CORE_VERSION,
    expectedKey: isBundle ? null : stripExt,
  });
  const errors = ins.errors.slice();
  const warnings = ins.warnings.slice();
  for (const r of ins.records) {
    for (const e of r.errors) errors.push(e);
    for (const w of r.warnings) warnings.push(w);
    if (r.key) {
      if (seenKeys.has(r.key)) errors.push("duplicate molecule key '" + r.key + "' (already seen in " + seenKeys.get(r.key) + ")");
      else seenKeys.set(r.key, relLabel);
    }
  }
  results.push({
    file: relLabel, ok: errors.length === 0, errors, warnings,
    records: isBundle ? ins.records.length : 0,
  });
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
