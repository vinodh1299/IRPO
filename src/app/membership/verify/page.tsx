"use client";

import { useState } from "react";
import { BadgeCheck, QrCode, Search, CircleX } from "lucide-react";
import { Button, Callout, Container } from "@/components/ui";
import { Field } from "@/components/form";
import { IdCard } from "@/components/id-card";

export default function VerifyPage() {
  const [id, setId] = useState("");
  const [res, setRes] = useState<null | "ok" | "no">(null);
  return (
    <Container className="py-12 sm:py-16 max-w-4xl">
      <h1 className="font-display font-extrabold text-[2.2rem] sm:text-[3rem] leading-[1.06] tracking-[-0.01em] text-maroon-700">Verify an IRPO member</h1>
      <p className="mt-3 text-lg text-ink-2 max-w-[60ch]">Check that someone presenting an IRPO ID card is a genuine, current member. Enter the membership ID, or scan the QR code on the card with your phone camera.</p>

      <form className="mt-8 grid gap-4 rounded-md bg-mist p-6 sm:grid-cols-[1fr_auto_auto] sm:items-end" onSubmit={(e) => { e.preventDefault(); setRes(/^IRPO-M-\d{6}$/i.test(id.trim()) ? "ok" : "no"); }}>
        <Field label="Membership ID" htmlFor="mid" hint="Try IRPO-M-000123 in this prototype."><input id="mid" className="field uppercase tnum" placeholder="IRPO-M-000000" value={id} onChange={(e) => setId(e.target.value)} /></Field>
        <Button type="submit" className="h-12"><Search className="size-4" /> Verify</Button>
        <Button type="button" tone="outline" className="h-12"><QrCode className="size-4" /> Scan QR</Button>
      </form>

      {res === "ok" && (
        <section className="mt-10 grid gap-8 md:grid-cols-[auto_1fr] items-start" aria-live="polite">
          <IdCard name="Sample Member" id={id.toUpperCase()} category="General Member" validTo="Dec 2027" place="Karnataka" />
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-ok-50 px-3 py-1 font-semibold text-ok"><BadgeCheck className="size-5" /> Active member</p>
            <dl className="mt-5 grid gap-3">
              {[["Name", "Sample Member"], ["Category", "General Member"], ["State", "Karnataka"], ["Valid until", "31 Dec 2027"]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_1fr]"><dt className="text-ink-3">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-5 text-[0.9rem] text-ink-3">Only the details needed to confirm membership are shown. Sample result for the prototype.</p>
          </div>
        </section>
      )}
      {res === "no" && (
        <div className="mt-8"><Callout tone="alert" title="No current member found with this ID.">Check the ID for typing mistakes. If a card does not verify, it may be fake or expired. You can report misuse of IRPO&rsquo;s name to us.</Callout></div>
      )}
      {res === null && <p className="mt-6 flex items-center gap-2 text-ink-3"><CircleX className="size-4" /> Suspicious card? <a href="/contact" className="text-green-600 font-semibold hover:underline">Tell us</a>.</p>}
    </Container>
  );
}
