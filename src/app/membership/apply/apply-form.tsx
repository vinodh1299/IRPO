"use client";

import { useState } from "react";
import { useFormFunnel } from "@/components/analytics";
import Link from "next/link";
import { Paperclip, CreditCard, Smartphone, Landmark, Clock, Mail } from "lucide-react";
import { Button, Callout } from "@/components/ui";
import { Field, Stepper, Choice, CopyValue, randomCode } from "@/components/form";
import { membershipCategories, states } from "@/lib/data";

const steps = ["Category", "Your details", "Address", "Contribution"];

export function ApplyForm({ initialCategory }: { initialCategory: string }) {
  const [step, setStep] = useState(initialCategory ? 1 : 0);
  const [cat, setCat] = useState(membershipCategories.some((c) => c.id === initialCategory) ? initialCategory : "general");
  const [f, setF] = useState({ name: "", dob: "", gender: "", phone: "", email: "", occupation: "", line1: "", city: "", district: "", state: "", pin: "", doc: "", pay: "upi", consent: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  useFormFunnel("membership_apply", step, steps[step], done !== null);
  const set = (k: keyof typeof f, v: string | boolean) => setF((p) => ({ ...p, [k]: v }));
  const category = membershipCategories.find((c) => c.id === cat)!;

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (f.name.trim().length < 2) e.name = "Enter your full name.";
      if (!/^\+?[0-9\s]{10,14}$/.test(f.phone)) e.phone = "Enter a 10-digit mobile number.";
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
    }
    if (s === 2) {
      if (!f.line1) e.line1 = "Enter your address.";
      if (!f.state) e.state = "Choose your state.";
      if (!/^\d{6}$/.test(f.pin)) e.pin = "PIN code has 6 digits.";
      if (category.docs && !f.doc) e.doc = "This category needs a supporting document.";
    }
    if (s === 3 && !f.consent) e.consent = "Please accept to continue.";
    setErrors(e);
    return !Object.keys(e).length;
  }
  const next = () => { if (validate(step)) { setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); } };

  if (done) {
    return (
      <div className="rounded-lg bg-ok-50 ring-1 ring-ok-200 p-6 sm:p-10">
        <Clock className="size-10 text-ok" strokeWidth={1.75} />
        <h2 className="mt-4 font-display font-extrabold text-[1.9rem] leading-tight text-maroon-700">Application received. Pending approval.</h2>
        <p className="mt-2 text-ink-2 max-w-[56ch]">Thank you, {f.name.split(" ")[0] || "friend"}. Your contribution was received and your application is with the membership team.</p>
        <div className="mt-6 max-w-md"><CopyValue label="Application number" value={done} /></div>
        <ul className="mt-6 grid gap-2 text-ink-2">
          <li className="flex gap-2"><Mail className="size-5 text-maroon-700 shrink-0" /> A receipt has been emailed to {f.email || "you"}.</li>
          <li className="flex gap-2"><Clock className="size-5 text-maroon-700 shrink-0" /> When approved, you will receive your member ID, certificate and ID card by email.</li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3"><Button href="/" tone="outline">Back to home</Button><Button href="/membership/verify">See how verification works</Button></div>
        <p className="mt-6 text-[0.85rem] text-ink-3">Prototype: no payment was taken and nothing was stored.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (step < 3) next(); else if (validate(3)) { setDone(`APP-${new Date().getFullYear()}-${randomCode(6, "0123456789")}`); window.scrollTo({ top: 0, behavior: "smooth" }); } }}>
      <Stepper steps={steps} current={step} />
      <div className="mt-8 grid gap-6">
        {step === 0 && (
          <fieldset className="grid gap-3 sm:grid-cols-2">
            <legend className="font-display font-bold text-2xl text-maroon-700 mb-4">Choose a membership category</legend>
            {membershipCategories.map((c) => (
              <Choice key={c.id} name="cat" value={c.id} checked={cat === c.id} onChange={setCat} title={`${c.name} · ${c.term}`} desc={c.note} />
            ))}
          </fieldset>
        )}

        {step === 1 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-2xl text-maroon-700">Your details</h2>
              <button type="button" onClick={() => setStep(0)} className="text-[0.92rem] text-green-600 font-semibold hover:underline">{category.name} · change</button>
            </div>
            <Field label={cat === "organisation" ? "Organisation name" : "Full name"} htmlFor="n" error={errors.name}><input id="n" className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} /></Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Mobile number" htmlFor="p" error={errors.phone}><input id="p" type="tel" inputMode="tel" className="field" placeholder="+91" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} /></Field>
              <Field label="Email" htmlFor="e" error={errors.email}><input id="e" type="email" className="field" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} /></Field>
              {cat !== "organisation" && <Field label="Date of birth" htmlFor="dob" optional><input id="dob" type="date" className="field" value={f.dob} onChange={(e) => set("dob", e.target.value)} /></Field>}
              <Field label={cat === "student" ? "College or school" : "Occupation"} htmlFor="o" optional><input id="o" className="field" value={f.occupation} onChange={(e) => set("occupation", e.target.value)} /></Field>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="font-display font-bold text-2xl text-maroon-700">Address</h2>
            <Field label="House, street and area" htmlFor="l1" error={errors.line1}><input id="l1" className="field" autoComplete="street-address" value={f.line1} onChange={(e) => set("line1", e.target.value)} aria-invalid={!!errors.line1} /></Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Village / town / city" htmlFor="c" optional><input id="c" className="field" value={f.city} onChange={(e) => set("city", e.target.value)} /></Field>
              <Field label="District" htmlFor="d" optional><input id="d" className="field" value={f.district} onChange={(e) => set("district", e.target.value)} /></Field>
              <Field label="State" htmlFor="s" error={errors.state}>
                <select id="s" className="field" value={f.state} onChange={(e) => set("state", e.target.value)} aria-invalid={!!errors.state}><option value="">Choose a state</option>{states.map((s) => <option key={s}>{s}</option>)}</select>
              </Field>
              <Field label="PIN code" htmlFor="pin" error={errors.pin}><input id="pin" inputMode="numeric" maxLength={6} className="field tnum" autoComplete="postal-code" value={f.pin} onChange={(e) => set("pin", e.target.value.replace(/\D/g, ""))} aria-invalid={!!errors.pin} /></Field>
            </div>
            {category.docs && (
              <Field label="Supporting document" error={errors.doc} hint={cat === "student" ? "Student ID card or bonafide certificate." : cat === "professional" ? "Proof of profession, e.g. bar council ID or registration." : "Registration certificate of the organisation."}>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-maroon-200 bg-maroon-50/50 px-5 py-4 hover:border-maroon-400">
                  <Paperclip className="size-5 text-maroon-700" />
                  <span className="font-semibold text-maroon-800">{f.doc || "Choose a file (PDF, JPG, PNG, up to 5 MB)"}</span>
                  <input type="file" className="sr-only" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => set("doc", e.target.files?.[0]?.name ?? "")} />
                </label>
              </Field>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="font-display font-bold text-2xl text-maroon-700">Membership contribution</h2>
            <div className="flex flex-wrap items-baseline justify-between gap-3 rounded-md bg-maroon-800 text-white p-6">
              <div><p className="text-maroon-200 text-[0.9rem]">{category.name} · {category.term}</p><p className="font-display font-extrabold text-3xl tnum mt-1">₹ —</p></div>
              <p className="text-[0.88rem] text-maroon-200 max-w-[30ch]">Amount set by IRPO for this category (to be confirmed). Paid as a contribution to IRPO.</p>
            </div>
            <fieldset className="grid gap-3 sm:grid-cols-3">
              <legend className="font-semibold text-ink mb-2">Pay with</legend>
              {[{ v: "upi", t: "UPI", i: Smartphone }, { v: "card", t: "Debit / credit card", i: CreditCard }, { v: "nb", t: "Net banking", i: Landmark }].map(({ v, t, i: Icon }) => (
                <label key={v} className={`flex cursor-pointer items-center gap-3 rounded-lg p-4 ring-1 ${f.pay === v ? "ring-2 ring-maroon-700 bg-maroon-50" : "ring-line"}`}>
                  <input type="radio" name="pay" className="size-4" checked={f.pay === v} onChange={() => set("pay", v)} /><Icon className="size-5 text-maroon-700" /><span className="font-semibold">{t}</span>
                </label>
              ))}
            </fieldset>
            <Callout tone="info" title="Secure payment">You will complete payment on the payment gateway&rsquo;s secure page. Only Indian payment methods are accepted.</Callout>
            <label className={`flex gap-3 rounded-lg p-4 ring-1 ${errors.consent ? "ring-alert" : "ring-line"}`}>
              <input type="checkbox" className="mt-1 size-4 shrink-0" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
              <span className="text-[0.95rem] text-ink-2">I agree to the <Link href="/legal/terms" className="text-green-600 underline">terms</Link>, <Link href="/legal/privacy" className="text-green-600 underline">privacy policy</Link> and <Link href="/legal/refund-policy" className="text-green-600 underline">refund policy</Link>, and consent to IRPO keeping my details for membership records.</span>
            </label>
            {errors.consent && <p role="alert" className="-mt-4 text-[0.9rem] font-medium text-alert">{errors.consent}</p>}
          </>
        )}
      </div>

      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? <Button type="button" tone="outline" className="w-full sm:w-auto" onClick={() => { setErrors({}); setStep(step - 1); }}>Back</Button> : <span className="hidden sm:block" />}
        {step < 3 ? <Button type="submit" arrow className="w-full sm:w-auto">Continue</Button> : <Button type="submit" tone="gold" size="lg" className="w-full sm:w-auto">Pay and submit</Button>}
      </div>
    </form>
  );
}
