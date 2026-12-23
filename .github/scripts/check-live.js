// Fails if the live site, its main assets or any gallery photo do not load.
const base = (process.argv[2] || "https://itsuday.vercel.app").replace(/\/$/, "");
const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");
const urls = new Set(["/", "/manifest.webmanifest", "/sw.js", "/offline.html", "/images/photos.json"]);
for (const m of html.matchAll(/\s(?:src|href)="((?:css|js|fonts|images)\/[^"]+)"/g)) urls.add("/" + m[1]);
try { for (const x of JSON.parse(fs.readFileSync("images/photos.json", "utf8")).photos || []) { const f = typeof x === "string" ? x : x && x.file; if (f) urls.add("/images/" + f); } } catch {}
(async () => {
  const bad = [];
  for (const u of urls) {
    try { const r = await fetch(base + u, { redirect: "follow" }); if (!r.ok) bad.push(r.status + " " + u); }
    catch (e) { bad.push("ERR " + u + " " + e.message); }
  }
  if (bad.length) { console.error("Broken on the live site:\n" + bad.join("\n")); process.exit(1); }
  console.log("Live site OK — " + urls.size + " URLs checked.");
})();
