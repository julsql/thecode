/**
 * Rendu de l'accueil au build : les robots qui n'exécutent pas le JavaScript
 * reçoivent le titre, la présentation et les liens internes dans le HTML.
 * Le client reprend ce HTML par hydratation (voir main.ts).
 */
import { createSSRApp, defineComponent, h } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import { renderToString } from "vue/server-renderer";
import App from "./App.vue";
import Home from "./pages/Home.vue";
import { LANGS, type SeoLang } from "./seoMeta";

export { LANGS };
export { injectApp } from "./prerender";

// Les autres pages ne sont pas rendues : un composant vide suffit à résoudre
// les liens vers elles, sans les importer côté Node.
const Empty = defineComponent({ render: () => h("div") });

export async function renderHome(lang: SeoLang): Promise<string> {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: "/:lang(en|fr)",
        children: [
          { path: "", component: Home },
          { path: ":page+", component: Empty },
        ],
      },
    ],
  });
  await router.push(`/${lang}`);
  return renderToString(createSSRApp(App).use(router));
}
