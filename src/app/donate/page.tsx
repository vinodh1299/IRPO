"use client";

import { useState } from "react";
import { FileText, Lock, Receipt } from "lucide-react";
import { PageHero, Container, Button, Callout, SectionHead } from "@/components/ui";
import { Field } from "@/components/form";

export default function DonatePage() {
  const [amount, setAmount] = useState("");
  return (
    <>
      <PageHero image="/images/community.webp" title="Support our mission" lead="Your contribution funds awareness programmes, guidance for people facing violations, and the work of committees across India." />
      <Container className="py-14 sm:py-20 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] items-start">
        <form className="rounded-lg ring-1 ring-line p-6 sm:p-8 shadow-[var(--shadow-card)]" onSubmit={(e) => e.preventDefault()}>
          <h2 className="font-display font-bold text-2xl text-maroon-700">Make a contribution</h2>
          <div className="mt-6"><Field label="Amount (₹)" htmlFor="amount"><input id="amount" inputMode="numeric" className="field tnum" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} placeholder="Enter amount" /></Field></div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Full name" htmlFor="dn"><input id="dn" className="field" autoComplete="name" /></Field>
            <Field label="Email for receipt" htmlFor="de"><input id="de" type="email" className="field" autoComplete="email" /></Field>
            <Field label="Mobile" htmlFor="dp"><input id="dp" type="tel" className="field" autoComplete="tel" /></Field>
          </div>
          <Button type="submit" tone="gold" size="lg" className="mt-7 w-full">Donate {amount ? `₹${Number(amount).toLocaleString("en-IN")}` : ""}</Button>
          <p className="mt-3 flex items-center justify-center gap-2 text-[0.88rem] text-ink-3"><Lock className="size-4" /> Secure payment by UPI, card or net banking. Indian payments only.</p>
        </form>
        <div className="grid gap-6">
          <Callout tone="info" title="Receipts">Every contribution receives an acknowledgement receipt by email. Tax-exemption (80G) details will be added only if IRPO holds a valid registration.</Callout>
          <div className="rounded-md bg-mist p-6">
            <h2 className="font-display font-bold text-lg text-maroon-700">Bank transfer</h2>
            <dl className="mt-3 grid gap-1.5 text-[0.95rem]">
              {[["Account name", "To be confirmed"], ["Account number", "To be confirmed"], ["IFSC", "To be confirmed"], ["Bank", "To be confirmed"]].map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr]"><dt className="text-ink-3">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
            </dl>
          </div>
          <div>
            <SectionHead title="Financial transparency" className="!mb-4 [&_h2]:!text-xl" />
            <ul className="grid gap-2">
              {["Annual report 2025–26", "Statement of fund utilisation 2025–26", "Donation policy", "Refund policy"].map((d) => (
                <li key={d}><a href={d.includes("policy") ? `/legal/${d.toLowerCase().replace(" ", "-")}` : "/documents"} className="flex items-center gap-3 rounded-lg ring-1 ring-line px-4 py-3 hover:ring-maroon-300">{d.includes("policy") ? <Receipt className="size-4 text-maroon-700" /> : <FileText className="size-4 text-maroon-700" />}<span className="font-semibold">{d}</span></a></li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </>
  );
}
