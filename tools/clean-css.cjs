#!/usr/bin/env node
/* remove stray quote lines from base.css */
const fs = require("fs");
const p = "C:/Users/badre/goalless/css/base.css";
let lines = fs.readFileSync(p, "utf8").split("\n");
const out = [];
let removed = 0;
for (const l of lines) {
  const t = l.trim();
  if (t === '"' || t === '\'"' || /^"\s*$/.test(t)) { removed++; continue; }
  out.push(l);
}
fs.writeFileSync(p, out.join("\n"));
console.log("removed", removed, "stray quote lines");
/* validate braces balance */
const joined = out.join("\n");
let bal = 0;
for (const ch of joined) { if (ch === "{") bal++; if (ch === "}") bal--; }
console.log("brace balance:", bal === 0 ? "OK" : "OFF by " + bal);
