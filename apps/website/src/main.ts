import { createApp, createSSRApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { removeLegacyVaultLock } from "./vaultSession";
import { installAnalytics } from "./analytics";

removeLegacyVaultLock();
if (import.meta.env.PROD) installAnalytics(router);

// Les accueils sont prérendus (entry-server.ts) : on les hydrate. Attendre le
// routeur évite de remplacer le contenu servi par une page encore vide.
const root = document.getElementById("app")!;
const app = (root.hasChildNodes() ? createSSRApp : createApp)(App).use(router);
router.isReady().then(() => app.mount(root));
