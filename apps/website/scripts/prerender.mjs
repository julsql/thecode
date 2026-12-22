// Injecte le contenu des accueils dans dist/<lang>/index.html, après les deux
// builds Vite (client puis SSR).
import fs from "node:fs";
import { LANGS, renderHome, injectApp } from "../dist-ssr/entry-server.js";

for (const lang of LANGS) {
  const file = new URL(`../dist/${lang}/index.html`, import.meta.url);
  fs.writeFileSync(
    file,
    injectApp(fs.readFileSync(file, "utf8"), await renderHome(lang)),
  );
}
fs.rmSync(new URL("../dist-ssr", import.meta.url), { recursive: true });
