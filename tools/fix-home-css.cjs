#!/usr/bin/env node
/* fix home wordmark selector + bump index cache */
const fs = require("fs");
const css = "C:/Users/badre/goalless/css/base.css";
let c = fs.readFileSync(css, "utf8");
c = c.replace(".home-main .site-header .wordmark {", "body[data-page=\"home\"] .site-header .wordmark {");
c = c.replace(".home-main .site-header { height: 72px; }", "body[data-page=\"home\"] .site-header { height: 72px; }");
c = c.replace(".home-main .site-header .icon-btn { width: 44px; height: 44px; }", "body[data-page=\"home\"] .site-header .icon-btn { width: 44px; height: 44px; }");
fs.writeFileSync(css, c);

const idx = "C:/Users/badre/goalless/index.html";
let h = fs.readFileSync(idx, "utf8");
h = h.replace("?v=2026112711", "?v=2026112712");
fs.writeFileSync(idx, h);
console.log("selector fixed + cache v12");
