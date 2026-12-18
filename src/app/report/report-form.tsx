"use client";

import { useState } from "react";
import { useFormFunnel } from "@/components/analytics";
import Link from "next/link";
import { Paperclip, X, ShieldCheck } from "lucide-react";
import { Button, Callout } from "@/components/ui";
import { Field, Stepper, CopyValue, randomCode } from "@/components/form";
import { states, violationTypes } from "@/lib/data";

const steps = ["What happened", "Evidence", "About you", "Review & send"];

type Data = {
  type: string; date: string; state: string; district: string; location: string; description: string;
  files: { name: string; size: number }[];
  name: string; phone: string; email: string;
  consent: boolean;
};

const empty: Data = { type: "", date: "", state: "", district: "", location: "", description: "", files: [], name: "", phone: "", email: "", consent: false };

export function ReportForm() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  useFormFunnel("report", step, steps[step], done !== null);
  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));
  const last = steps.length - 1;

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!d.type) e.type = "Choose the type of violation.";
      if (!d.state) e.state = "Choose the state where it happened.";
      if (d.description.trim().length < 30) e.description = "Please describe what happened in at least a few sentences (30 characters).";
    }
    if (s === 2) {
      if (d.name.trim().length < 2) e.name = "Enter your full name.";
      if (!/^\+?[0-9\s]{10,14}$/.test(d.phone)) e.phone = "Enter a 10-digit mobile number.";
      if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Enter a valid email address.";
    }
    if (s === last && !d.consent) e.consent = "Please confirm you have read the declaration.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  const next = () => { if (validate(step)) { setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: "smooth" }); } };
  const back = () => { setErrors({}); setStep((s) => s - 1); };
  const submit = () => {
    if (!validate(last)) return;
    setDone(`IRPO-C-${new Date().getFullYear()}-${randomCode(6, "0123456789")}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (done) {
    return (
      <div className="rounded-lg bg-ok-50 ring-1 ring-ok-200 p-6 sm:p-10">
        <ShieldCheck className="size-10 text-ok" strokeWidth={1.75} />
        <h2 className="mt-4 font-display font-extrabold text-[1.9rem] leading-tight text-maroon-700">Your complaint has been received</h2>
        <p className="mt-2 text-ink-2 max-w-[56ch]">Thank you for speaking up. Please note your complaint reference number and quote it whenever you contact IRPO about this complaint.</p>
        <div className="mt-6 max-w-md"><CopyValue label="Complaint reference number" value={done} /></div>
        <div className="mt-6 grid gap-3">
          <Callout tone="info" title="How your complaint is reviewed">It is received, triaged and assigned to a case handler, who reviews it and decides the next step: action, or referral to the police, a commission or a lawyer. The complaint is then closed.</Callout>
          <Callout tone="alert" title="This is not a police complaint or a legal case">Submitting a complaint to IRPO does not automatically file a police complaint (FIR) or start a legal case.</Callout>
        </div>
        <div className="mt-8"><Button href="/" tone="outline">Back to home</Button></div>
        <p className="mt-6 text-[0.85rem] text-ink-3">Prototype: nothing was sent or stored.</p>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (step < last) next(); else submit(); }} noValidate className="min-w-0">
      <div className="mb-8">
        <Callout tone="alert" title="Submitting a complaint to IRPO does not automatically constitute filing a police complaint or legal case." />
      </div>
      <Stepper steps={steps} current={step} />
      <p className="mt-4 text-[0.9rem] text-ink-3 sm:hidden">Step {step + 1} of {steps.length}: <span className="font-semibold text-ink">{steps[step]}</span></p>

      <div className="mt-8 grid gap-6">
        {step === 0 && (
          <>
            <h2 className="font-display font-bold text-2xl text-maroon-700">What happened</h2>
            <Field label="Type of human rights violation" htmlFor="type" error={errors.type}>
              <select id="type" className="field" value={d.type} onChange={(e) => set("type", e.target.value)} aria-invalid={!!errors.type}>
                <option value="">Choose one</option>
                {violationTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="State" htmlFor="state" error={errors.state}>
                <select id="state" className="field" value={d.state} onChange={(e) => set("state", e.target.value)} aria-invalid={!!errors.state}>
                  <option value="">Choose a state</option>
                  {states.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="District" htmlFor="district" optional>
                <input id="district" className="field" value={d.district} onChange={(e) => set("district", e.target.value)} />
              </Field>
              <Field label="Incident date" htmlFor="date" optional hint="An approximate date is fine.">
                <input id="date" type="date" className="field" value={d.date} onChange={(e) => set("date", e.target.value)} />
              </Field>
              <Field label="Incident location" htmlFor="loc" optional hint="Village, area, landmark or institution.">
                <input id="loc" className="field" value={d.location} onChange={(e) => set("location", e.target.value)} />
              </Field>
            </div>
            <Field label="Description of the complaint" htmlFor="desc" error={errors.description} hint="Who was involved, what was done, and whether it is still happening. Write in your own words.">
              <textarea id="desc" className="field min-h-48" value={d.description} onChange={(e) => set("description", e.target.value)} aria-invalid={!!errors.description} />
              <p className="mt-1 text-right text-[0.82rem] text-ink-3 tnum">{d.description.length} characters</p>
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="font-display font-bold text-2xl text-maroon-700">Supporting documents or photographs</h2>
            <p className="text-ink-2 -mt-3">Optional. Photos or documents can help.</p>
            <label className="grid cursor-pointer place-items-center gap-2 rounded-lg border-2 border-dashed border-maroon-200 bg-maroon-50/50 px-6 py-10 text-center hover:border-maroon-400 transition">
              <Paperclip className="size-7 text-maroon-700" />
              <span className="font-semibold text-maroon-800">Choose files to attach</span>
              <span className="text-[0.88rem] text-ink-3">JPG, PNG, PDF · up to 5 files · 20 MB each</span>
              <input type="file" multiple className="sr-only" accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => set("files", [...d.files, ...Array.from(e.target.files ?? []).map((f) => ({ name: f.name, size: f.size }))].slice(0, 5))} />
            </label>
            {d.files.length > 0 && (
              <ul className="grid gap-2">
                {d.files.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 rounded-lg ring-1 ring-line px-4 py-2.5">
                    <Paperclip className="size-4 text-ink-3" />
                    <span className="truncate">{f.name}</span>
                    <span className="ml-auto text-[0.85rem] text-ink-3 tnum">{(f.size / 1024 / 1024).toFixed(1)} MB</span>
                    <button type="button" onClick={() => set("files", d.files.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`} className="grid size-8 place-items-center rounded hover:bg-mist"><X className="size-4" /></button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="font-display font-bold text-2xl text-maroon-700">About you</h2>
            <Field label="Full name" htmlFor="name" error={errors.name}>
              <input id="name" className="field" autoComplete="name" value={d.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Contact number" htmlFor="phone" error={errors.phone}>
                <input id="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="+91" value={d.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} />
              </Field>
              <Field label="Email address" htmlFor="email" optional error={errors.email}>
                <input id="email" type="email" className="field" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} />
              </Field>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="font-display font-bold text-2xl text-maroon-700">Review and send</h2>
            <dl className="divide-y divide-line rounded-md ring-1 ring-line bg-white">
              {[
                ["Name", d.name],
                ["Contact", [d.phone, d.email].filter(Boolean).join(" · ")],
                ["Type", d.type],
                ["Where", [d.location, d.district, d.state].filter(Boolean).join(", ")],
                ["When", d.date || "Not given"],
                ["Description", d.description],
                ["Attachments", d.files.length ? `${d.files.length} file(s)` : "None"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 sm:grid-cols-[9rem_1fr] px-5 py-3">
                  <dt className="text-ink-3 text-[0.92rem]">{k}</dt>
                  <dd className="text-ink whitespace-pre-line break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <label className={`flex gap-3 rounded-lg p-4 ring-1 bg-white ${errors.consent ? "ring-alert" : "ring-line"}`}>
              <input type="checkbox" className="mt-1 size-4 shrink-0" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} />
              <span className="text-[0.95rem] text-ink-2">
                I confirm the information is true to the best of my knowledge. I understand that this complaint is not a police complaint or legal case,
                and I consent to IRPO processing my details as described in the <Link href="/legal/privacy" className="text-green-600 underline">privacy policy</Link> and{" "}
                <Link href="/legal/complaint-disclaimer" className="text-green-600 underline">complaint disclaimer</Link>.
              </span>
            </label>
            {errors.consent && <p role="alert" className="-mt-4 text-[0.9rem] font-medium text-alert">{errors.consent}</p>}
          </>
        )}
      </div>

      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? <Button type="button" tone="outline" className="w-full sm:w-auto" onClick={back}>Back</Button> : <span className="hidden sm:block" />}
        {step < last ? <Button type="submit" arrow className="w-full sm:w-auto">Continue</Button> : <Button type="submit" tone="gold" size="lg" className="w-full sm:w-auto">Submit complaint</Button>}
      </div>
    </form>
  );
}
