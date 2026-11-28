#!/usr/bin/env node
const fs = require("fs");
const css = "C:/Users/badre/goalless/css/base.css";
let c = fs.readFileSync(css, "utf8");
const oldGrid = /\.game-grid \{[^}]*\}/;
const newGrid = `.game-grid {
  width: 864px;
  max-width: calc(100% - 32px);
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(2, 400px);
  justify-content: center;
  gap: 24px;
  margin-top: 28px;
  padding-top: 6px;
}
.game-cell:last-child:nth-child(odd) {
  grid-column: 1 / -1;
  max-width: 400px;
  margin-inline: auto;
}`;
c = c.replace(oldGrid, newGrid);
const oldCell = /@media \(min-width: 640px\) \{ \.game-cell \{[^}]*\} \}/;
c = c.replace(oldCell, `@media (max-width: 895px) {
  .game-grid { grid-template-columns: minmax(0, 400px); width: 100%; }
  .game-cell:last-child:nth-child(odd) { grid-column: auto; }
}`);
fs.writeFileSync(css, c);
console.log("grid rewritten");
