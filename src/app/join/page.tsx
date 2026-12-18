"use client";

import { useState } from "react";
import { HandHelping, Megaphone, UserCheck, Briefcase, CalendarHeart, Building2 } from "lucide-react";
import { PageHero, Container } from "@/components/ui";
import { SimpleForm } from "@/components/simple-form";
import { states } from "@/lib/data";

const ways = [
  { id: "volunteer", icon: HandHelping, t: "Become a volunteer", d: "Help at awareness camps, events and outreach." },
  { id: "activist", icon: Megaphone, t: "Become a social activist", d: "Raise issues in your community and support people facing violations." },
  { id: "representative", icon: UserCheck, t: "Human rights representative", d: "Represent IRPO in your district or constituency." },
  { id: "position", icon: Briefcase, t: "Apply for a position", d: "Office-bearer roles in committees at every level." },
  { id: "campaign", icon: CalendarHeart, t: "Join awareness campaigns", d: "Take part in a specific campaign near you." },
  { id: "partner", icon: Building2, t: "Partner with IRPO", d: "For NGOs, colleges, institutions and companies." },
];

export default function JoinPage() {
  const [sel, setSel] = useState("volunteer");
  const way = ways.find((w) => w.id === sel)!;
  const isPartner = sel === "partner";
  return (
    <>
      <PageHero image="/images/children.webp" title="Join us" lead="There are many ways to stand up for human rights with IRPO. Choose the one that fits you." />
      <Container className="py-14 sm:py-20 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr] items-start">
        <fieldset>
          <legend className="font-display font-bold text-2xl text-maroon-700 mb-5">How would you like to take part?</legend>
          <div className="grid gap-3">
            {ways.map(({ id, icon: Icon, t, d }) => (
              <label key={id} className={`flex cursor-pointer gap-4 rounded-md p-4 ring-1 transition ${sel === id ? "ring-2 ring-maroon-700 bg-maroon-50" : "ring-line hover:ring-maroon-300"}`}>
                <input type="radio" name="way" className="sr-only" checked={sel === id} onChange={() => setSel(id)} />
                <span className={`grid size-11 shrink-0 place-items-center rounded-lg ${sel === id ? "bg-maroon-700 text-white" : "bg-mist text-maroon-700"}`}><Icon className="size-5" /></span>
                <span><span className="block font-semibold text-ink">{t}</span><span className="block text-[0.93rem] text-ink-3">{d}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="rounded-lg bg-mist p-6 sm:p-8 lg:sticky lg:top-32">
          <h2 className="font-display font-bold text-2xl text-maroon-700">{way.t}</h2>
          <p className="mt-1 mb-6 text-ink-3">Tell us a little about yourself. The state team will contact you.</p>
          <SimpleForm key={sel} submit={isPartner ? "Send enquiry" : "Send application"} success="Thank you. We have received your details and will be in touch."
            fields={isPartner ? [
              { id: "org", label: "Organisation name", required: true },
              { id: "name", label: "Contact person", required: true, half: true },
              { id: "phone", label: "Phone", type: "tel", required: true, half: true },
              { id: "email", label: "Email", type: "email", required: true },
              { id: "msg", label: "How would you like to partner?", type: "textarea" },
            ] : [
              { id: "name", label: "Full name", required: true },
              { id: "phone", label: "Mobile", type: "tel", required: true, half: true },
              { id: "email", label: "Email", type: "email", half: true },
              { id: "state", label: "State", type: "select", options: states, required: true, half: true },
              { id: "district", label: "District", half: true },
              { id: "msg", label: "Why do you want to join?", type: "textarea" },
            ]} />
        </div>
      </Container>
    </>
  );
}
