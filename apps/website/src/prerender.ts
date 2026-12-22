/** Place le rendu d'une page dans le conteneur vide de l'app. */
export const APP_CONTAINER = '<div id="app"></div>';

export function injectApp(html: string, app: string): string {
  if (!html.includes(APP_CONTAINER))
    throw new Error("prerender: app container not found");
  // Fonction de remplacement : un « $ » du rendu ne doit pas être interprété.
  return html.replace(APP_CONTAINER, () => `<div id="app">${app}</div>`);
}
