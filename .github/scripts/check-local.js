// Fails if index.html, the service worker or photos.json point to a file that is not in the repo.
const fs = require("fs"), path = require("path");
const bad = [];
const exists = p => fs.existsSync(path.join(process.cwd(), p.split(/[?#]/)[0].replace(/^\.?\//, "")));
const html = fs.readFileSync("index.html", "utf8");
for (const m of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
  const u = m[1];
  if (/^(https?:|mailto:|tel:|data:|#|javascript:|\/\/)/i.test(u) || u === "/" || u === "./") continue;
  if (!exists(u)) bad.push("index.html → " + u);
}
const sw = fs.readFileSync("sw.js", "utf8");
const shell = (sw.match(/APP_SHELL\s*=\s*\[([^\]]*)\]/) || [])[1] || "";
for (const m of shell.matchAll(/"([^"]+)"/g)) if (m[1] !== "./" && !exists(m[1])) bad.push("sw.js → " + m[1]);
if (fs.existsSync("images/photos.json")) {
  const j = JSON.parse(fs.readFileSync("images/photos.json", "utf8"));
  for (const x of j.photos || []) { const f = typeof x === "string" ? x : x && x.file; if (f && !exists("images/" + f)) bad.push("photos.json → images/" + f); }
}
if (bad.length) { console.error("Missing files:\n" + bad.join("\n")); process.exit(1); }
console.log("All referenced local files exist.");
