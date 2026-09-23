"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: "auto" | "light" | "dark";
      size?: "normal" | "flexible" | "compact";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

// Shared across mounts so the script is only ever injected once.
let scriptPromise: Promise<void> | null = null;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error("Failed to load Turnstile"));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

export type TurnstileHandle = { reset: () => void };

type Props = {
  siteKey: string;
  onToken: (token: string | null) => void;
  className?: string;
};

export const TurnstileWidget = forwardRef<TurnstileHandle, Props>(
  function TurnstileWidget({ siteKey, onToken, className }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    const [error, setError] = useState(false);
    // Keep the latest callback without re-rendering the widget.
    const onTokenRef = useRef(onToken);
    useEffect(() => {
      onTokenRef.current = onToken;
    }, [onToken]);

    useImperativeHandle(ref, () => ({
      reset() {
        onTokenRef.current(null);
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
        }
      },
    }));

    useEffect(() => {
      let cancelled = false;
      if (!siteKey) {
        setError(true);
        return () => {
          cancelled = true;
        };
      }

      setError(false);
      loadTurnstile()
        .then(() => {
          if (cancelled || !containerRef.current || !window.turnstile) return;
          try {
            widgetIdRef.current = window.turnstile.render(containerRef.current, {
              sitekey: siteKey,
              action: "contact",
              theme: "auto",
              size: "flexible",
              callback: (token) => {
                console.info("NegiFlow Turnstile token:", {
                  tokenPresent: token.length > 0,
                  tokenLength: token.length,
                });
                onTokenRef.current(token);
              },
              "expired-callback": () => onTokenRef.current(null),
              "error-callback": () => {
                onTokenRef.current(null);
                setError(true);
              },
            });
          } catch (err) {
            console.error("Turnstile render failed:", err);
            setError(true);
          }
        })
        .catch((err) => {
          console.error(err);
          setError(true);
        });

      return () => {
        cancelled = true;
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.remove(widgetIdRef.current);
        }
        widgetIdRef.current = null;
      };
    }, [siteKey]);

    return (
      <div ref={containerRef} className={className}>
        {error && (
          <p className="text-sm text-red-600">
            Verification is unavailable. Please refresh and try again.
          </p>
        )}
      </div>
    );
  },
);
