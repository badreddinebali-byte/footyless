#!/usr/bin/env node
const fs = require("fs");
const p = "C:/Users/badre/goalless/css/base.css";
let lines = fs.readFileSync(p, "utf8").split("\n");
/* fix line 218 area: stray `"@media` and trailing `}"` */
lines = lines.map(l => l.replace(/^\s*"@media/, "@media").replace(/}"\s*$/, "}"));
fs.writeFileSync(p, lines.join("\n"));
console.log("quote artifacts stripped");
/* validate */
const j = fs.readFileSync(p, "utf8");
let bal = 0;
for (const ch of j) { if (ch === "{") bal++; if (ch === "}") bal--; }
console.log("braces:", bal === 0 ? "OK" : "OFF " + bal);
