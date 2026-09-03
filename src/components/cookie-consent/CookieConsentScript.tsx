import { COOKIE_CONSENT_NAME, COOKIE_CONSENT_VERSION } from "@/lib/cookieConsent";

// Runs synchronously during HTML parsing, before first paint, so returning
// visitors with valid consent never see the banner flash on screen. It only
// ever reads the consent cookie — never the authentication/session cookie.
// See node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
export function CookieConsentScript() {
  const html = `(function(){try{var m=document.cookie.match(/(?:^|; )${COOKIE_CONSENT_NAME}=([^;]*)/);if(!m)return;var c=JSON.parse(decodeURIComponent(m[1]));if(c&&c.version===${COOKIE_CONSENT_VERSION})document.documentElement.setAttribute("data-cookie-consent","given")}catch(e){}})()`;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: html,
      }}
    />
  );
}
