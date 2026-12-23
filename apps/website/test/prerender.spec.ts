// @vitest-environment node
import { describe, it, expect, vi, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { injectApp, renderHome } from "@/entry-server";
import { translations } from "@/i18n/translations";

const read = (file: string) =>
  readFileSync(resolve(__dirname, "..", file), "utf8");
const escapeHtml = (s: string) => s.replace(/'/g, "&#39;");

describe("prérendu de l'accueil", () => {
  beforeAll(() => {
    vi.stubGlobal("fetch", () => Promise.reject(new Error("hors ligne")));
  });

  it.each(["en", "fr"] as const)(
    "rend le h1, la présentation et les liens (%s)",
    async (lang) => {
      const html = await renderHome(lang);
      expect(html).toContain(escapeHtml(translations[lang].hero_solution));
      expect(html).toContain("<h1");
      expect(html).toContain(escapeHtml(translations[lang].features_title));
      for (const page of [
        "about",
        "generate",
        "tutorial",
        "pricing",
        "contact",
        "privacy",
      ]) {
        expect(html).toContain(`href="/${lang}/${page}"`);
      }
    },
  );

  it("injecte le rendu dans le conteneur de l'app", () => {
    const out = injectApp(read("index.html"), "<h1>$& ok</h1>");
    expect(out).toContain('<div id="app"><h1>$& ok</h1></div>');
    expect(() => injectApp("<body></body>", "x")).toThrow();
  });

  it("nginx redirige la racine vers la page canonique", () => {
    expect(read("nginx.conf")).toMatch(
      /location = \/ \{[^}]*return 301 \/en\$is_args\$args;/,
    );
  });
});
