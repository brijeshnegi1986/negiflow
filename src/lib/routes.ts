// Route paths and external app URLs, in one import-free module so any file
// (client components, the catalogue, next.config) can use them without
// pulling in content.

export const SOLUTIONS_PATH = "/solutions";
export const INDUSTRIES_PATH = "/industries";
export const CUSTOM_AGENTS_PATH = "/custom-ai-agents";
export const GUIDES_PATH = "/guides";
export const ABOUT_PATH = "/about";
export const PRIVACY_PATH = "/privacy";
export const TERMS_PATH = "/terms";

export function guidePath(slug: string) {
  return `${GUIDES_PATH}/${slug}`;
}

/** Self-serve products each have a top-level page at `/<slug>`
 *  (see lib/self-serve.ts). */
export function selfServePath(slug: string) {
  return `/${slug}`;
}

export const SOCIAL_POST_SLUG = "automated-social-posts";
export const SOCIAL_POST_PATH = selfServePath(SOCIAL_POST_SLUG);

/** The NegiFlow app, where Automated Social Post accounts live. */
export const CONSOLE_URL = "https://console.negiflow.com";
export const CONSOLE_LOGIN_URL = `${CONSOLE_URL}/login`;
export const CONSOLE_PRICING_URL = `${CONSOLE_URL}/pricing`;
export const CONSOLE_DOCS_URL = `${CONSOLE_URL}/docs`;
export const CONSOLE_PRIVACY_URL = `${CONSOLE_URL}/privacy`;
