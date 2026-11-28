#!/usr/bin/env node
/* Home card restyle: title only + icon below, centered; kill subtitles; even symmetric grid. */
const fs = require("fs");
const css = "C:/Users/badre/goalless/css/base.css";
let c = fs.readFileSync(css, "utf8");

/* 1. subtitle gone */
c = c.replace(/\/\* \u2026 *\r?\n\.game-card__sub \{[^}]*\}\r?\n/, "");
c = c.replace(/\.game-card__sub \{[^}]*\}\r?\n/, "");

/* 2. icon centered below title (static flow, not absolute corner) */
c = c.replace(/\/\* decorative corner pictogram \(readable, quiet\) \*\/\r?\n\.game-card__art \{[^}]*\}\r?\n@media \(hover: hover\) \{\r?\n  \.game-card:hover \.game-card__art \{[^}]*\}\r?\n\}/, `
/* centered icon below title */
.game-card__art {
  position: static;
  width: 96px;
  max-width: 40%;
  z-index: 1;
  opacity: 0.95;
  pointer-events: none;
  margin-top: 10px;
  transition: transform var(--dur-med) var(--ease-out);
}
@media (hover: hover) {
  .game-card:hover .game-card__art { transform: scale(1.08); }
}`);

/* 3. title size = lessgames parity (title dominant, icon under) */
c = c.replace(".game-card__title {\n  font-family: var(--font-display);\n  font-weight: 600;\n  font-size: clamp(24px, 4.2vw, 34px);", ".game-card__title {\n  font-family: var(--font-display);\n  font-weight: 600;\n  font-size: clamp(26px, 4.4vw, 36px);");

/* 4. grid symmetric: force 2-col at tablet, 3-col desktop with LAST card centered */
c = c.replace(".game-grid {\n  width: 100%;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 24px;\n  margin-top: 28px;\n  padding-top: 6px;\n}", ".game-grid {\n  width: 100%;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 400px));\n  justify-content: center;\n  gap: 24px;\n  margin-top: 28px;\n  padding-top: 6px;\n}");
c = c.replace("@media (min-width: 640px) { .game-cell { width: calc(50% - 12px); min-width: 340px; max-width: 420px; } }\n@media (min-width: 980px) { .game-cell { width: calc(33.333% - 16px); } }", "@media (min-width: 640px) { .game-cell { width: auto; max-width: 400px; } }");

/* 5. body vertical spacing tighter for icon-under-title */
c = c.replace(".game-card__body {\n  position: relative;\n  z-index: 2;\n  padding: 14px 22px;", ".game-card__body {\n  position: relative;\n  z-index: 2;\n  padding: 20px 22px;");

/* 6. home header stays 48px */
fs.writeFileSync(css, c);
console.log("home card restyle applied");

/* 7. home.js: remove <sub> emission */
const hj = "C:/Users/badre/goalless/js/home.js";
let hc = fs.readFileSync(hj, "utf8");
hc = hc.replace(/\n\s*<span class="game-card__sub">\$\{T\(g\.tagKey\)\}<\/span>/, "");
fs.writeFileSync(hj, hc);
console.log("sub removed from home.js");
