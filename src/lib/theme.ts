/* Light and dark mode. Dark is the default; a visitor's choice from the
 * header switch is kept in localStorage. It's a display preference only,
 * stored on the visitor's own device and never sent anywhere. */

export const THEME_STORAGE_KEY = "negiflow-theme";

export type Theme = "light" | "dark";

/** Runs in <head> before the page paints, so a saved choice never flashes
 *  the other theme first. Kept tiny and dependency-free. */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
