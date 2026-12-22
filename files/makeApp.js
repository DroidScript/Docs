// Builds english-lang.zip, the docs as the DroidScript app ships them, from the generated docs in ../out.
// Usage: npm run app   (generates first), then copy the zip to the app's assets/sdcard/Plugins folder.
const fs = require("fs-extra");
const path = require("path");
const { execFileSync } = require("child_process");
const conf = require("./conf.json");

const src = path.join(__dirname, "../out/docs", conf.version);
const dst = path.join(__dirname, "../out/app");
const zip = path.join(__dirname, "../out/english-lang.zip");

const edit = (file, fn) => fs.writeFileSync(file, fn(fs.readFileSync(file, "utf8")));
// a page moved one folder deeper
const deeper = html => html.replace(/(href|src)="\.\.\//g, '$1="../../');

fs.removeSync(dst);
fs.removeSync(zip);
fs.copySync(src, dst);

// The app keeps the Hybrid UI pages in ui/docs, with their index page in ui.
const pages = fs.readdirSync(path.join(dst, "ui"));
for (const page of pages) {
    fs.moveSync(path.join(dst, "ui", page), path.join(dst, "ui/docs", page));
    edit(path.join(dst, "ui/docs", page), deeper);
}
fs.copySync(path.join(__dirname, "app-base"), dst);
fs.moveSync(path.join(dst, "UIDocs.htm"), path.join(dst, "ui/UI.html"));

// The Hybrid UI index lists Routing with its own pages, the Introduction with its own.
fs.copySync(path.join(dst, "intro/Routing.htm"), path.join(dst, "ui/docs/Routing.htm"));
edit(path.join(dst, "ui/docs/Routing.htm"), deeper);

for (const file of fs.readdirSync(dst).filter(f => /^ui_.*\.htm$/.test(f)))
    edit(path.join(dst, file), html => html.replace(/href="ui\//g, 'href="ui/docs/'));
edit(path.join(dst, "index.txt"), text => text.replace(/^ui\//gm, "ui/docs/"));

execFileSync("zip", ["-qr", "-X", zip, "."], { cwd: dst });
console.log(`Created ${zip} (${(fs.statSync(zip).size / 1e6).toFixed(1)} MB)`);
