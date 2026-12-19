"use client";

import type { ComponentProps } from "react";
import { useSyncExternalStore } from "react";
import { Button } from "./ui/Button";
import { withAttribution } from "@/lib/utm";

// The query string never changes without a navigation, which re-renders the
// page anyway, so there is nothing to subscribe to.
const subscribe = () => () => {};
const getSearch = () => window.location.search;
// Pages are statically generated: the server renders the plain link, and the
// browser adds any utm_* parameters once it hydrates.
const getServerSearch = () => "";

/** A Button to console sign-up that carries the current page's UTM
 *  parameters through, so campaign attribution survives the domain change. */
export function SignUpButton({ href, ...props }: ComponentProps<typeof Button>) {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  return <Button {...props} href={withAttribution(href, search)} />;
}
