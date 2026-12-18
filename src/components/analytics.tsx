"use client";

import { useEffect, useRef } from "react";
import { startAnalytics, track } from "@/lib/analytics";

/** Starts cookieless analytics. Renders nothing. */
export function Analytics() {
  useEffect(() => { startAnalytics(); }, []);
  return null;
}

const pendingAbandon = new Map<string, ReturnType<typeof setTimeout>>();

/**
 * Funnel events for a multi-step form: which step people reach, and the step they
 * were on if they leave before sending. Only step numbers and names are sent.
 */
export function useFormFunnel(form: string, step: number, stepName: string, done: boolean) {
  const last = useRef({ step, stepName, done });
  useEffect(() => {
    last.current = { step, stepName, done };
    if (!done) track("form_step_viewed", { form, step: step + 1, step_name: stepName });
  }, [form, step, stepName, done]);

  useEffect(() => {
    if (done) track("form_submitted", { form });
  }, [form, done]);

  useEffect(() => {
    // A pending unmount is cancelled if the form mounts again straight away (React dev double render).
    clearTimeout(pendingAbandon.get(form));
    let sent = false;
    const abandon = () => {
      const l = last.current;
      if (sent || l.done) return;
      sent = true;
      track("form_abandoned", { form, last_step: l.step + 1, last_step_name: l.stepName }, { leaving: true });
    };
    window.addEventListener("pagehide", abandon);
    return () => {
      window.removeEventListener("pagehide", abandon);
      pendingAbandon.set(form, setTimeout(abandon, 0));
    };
  }, [form]);
}
