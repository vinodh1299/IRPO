"use client";

import { Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";

export function Field({ label, hint, error, optional, children, htmlFor }: {
  label: ReactNode; hint?: ReactNode; error?: string; optional?: boolean; children: ReactNode; htmlFor?: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block font-semibold text-ink mb-1.5">
        {label}
        {optional && <span className="ml-1.5 font-normal text-ink-3 text-[0.9rem]">(optional)</span>}
      </label>
      {hint && <p className="-mt-0.5 mb-2 text-[0.9rem] text-ink-3">{hint}</p>}
      {children}
      {error && <p role="alert" className="mt-1.5 text-[0.9rem] font-medium text-alert">{error}</p>}
    </div>
  );
}

/** Progress rail for multi-step forms. */
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex gap-1.5 sm:gap-2" aria-label="Progress">
      {steps.map((s, i) => {
        const state = i < current ? "done" : i === current ? "now" : "todo";
        return (
          <li key={s} className="flex-1 min-w-0" aria-current={state === "now" ? "step" : undefined}>
            <span className={`block h-1.5 rounded-full transition-colors duration-300 ${state === "todo" ? "bg-line" : state === "now" ? "bg-gold-400" : "bg-maroon-700"}`} />
            <span className={`mt-2 hidden sm:flex items-center gap-1 text-[0.82rem] truncate ${state === "now" ? "font-semibold text-ink" : "text-ink-3"}`}>
              {state === "done" && <Check className="size-3.5 text-maroon-700 shrink-0" strokeWidth={3} />}
              {s}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function CopyValue({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-lg bg-white ring-1 ring-line p-4">
      <p className="text-[0.85rem] text-ink-3">{label}</p>
      <div className="mt-1 flex items-center justify-between gap-3">
        <span className="font-display font-extrabold text-2xl tracking-[0.04em] text-maroon-700 tnum break-all">{value}</span>
        <button type="button" onClick={() => { navigator.clipboard?.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1600); }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 h-9 text-[0.9rem] font-semibold text-maroon-700 ring-1 ring-maroon-200 hover:bg-maroon-50">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}{copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

export function Choice({ name, value, checked, onChange, title, desc }: {
  name: string; value: string; checked: boolean; onChange: (v: string) => void; title: ReactNode; desc?: ReactNode;
}) {
  return (
    <label className={`flex cursor-pointer gap-3 rounded-lg p-4 ring-1 transition ${checked ? "ring-2 ring-maroon-700 bg-maroon-50" : "ring-line hover:ring-maroon-300 bg-white"}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="mt-1 size-4 shrink-0" />
      <span>
        <span className="block font-semibold text-ink">{title}</span>
        {desc && <span className="block text-[0.92rem] text-ink-3 mt-0.5">{desc}</span>}
      </span>
    </label>
  );
}

export function randomCode(len: number, alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789") {
  return Array.from({ length: len }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
}
