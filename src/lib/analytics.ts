import posthog from "posthog-js";

// Product analytics (PostHog) in cookieless mode: visits, exit pages, scroll depth and form
// steps are counted without storing anything on the visitor's device. PostHog tells visits apart
// with a daily, privacy-preserving hash on its servers, so no consent banner is needed.
// No session recordings: they would need cookies and consent.
//
// To switch it on: set NEXT_PUBLIC_POSTHOG_KEY (and NEXT_PUBLIC_POSTHOG_HOST if not the US cloud),
// and turn on "Cookieless server hash mode" in the PostHog project settings, or events are dropped.
// Without a key, events are only logged to the browser console in development.
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

// Pages where people type personal or case details: no click capture at all.
const SENSITIVE: RegExp[] = [/\/report(\/|$|\?)/, /\/membership\/apply/, /\/donate/, /\/contact/, /\/join/];

let started = false;

export function startAnalytics() {
  if (started || !KEY) return;
  started = true;
  posthog.init(KEY, {
    api_host: HOST,
    cookieless_mode: "always", // no cookies, no local storage
    person_profiles: "identified_only",
    capture_pageview: "history_change", // every page change, including in-app navigation
    capture_pageleave: true, // when someone leaves or closes a page, with how far they scrolled
    autocapture: { url_ignorelist: SENSITIVE },
    disable_session_recording: true,
  });
}

/** Record a named event. Never pass what people typed: only steps, names and counts. */
export function track(event: string, props?: Record<string, string | number | boolean>, opts?: { leaving?: boolean }) {
  // sendBeacon still delivers while the tab is closing
  if (started) posthog.capture(event, props, opts?.leaving ? { transport: "sendBeacon" } : undefined);
  else if (process.env.NODE_ENV === "development") console.debug("[analytics]", event, props ?? "");
}
