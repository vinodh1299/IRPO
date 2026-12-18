import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero, Container } from "@/components/ui";
import { SimpleForm } from "@/components/simple-form";
import { org } from "@/lib/data";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  const items = [
    { icon: MapPin, k: "Head office", v: org.address },
    { icon: Phone, k: "Phone", v: org.phone, href: `tel:${org.phone.replace(/\s/g, "")}` },
    { icon: Mail, k: "Email", v: org.email, href: `mailto:${org.email}` },
    { icon: Clock, k: "Office hours", v: org.hours },
  ];
  return (
    <>
      <PageHero title="Contact us" lead="For general enquiries. To report a human rights violation, please use the confidential report form instead." />
      <Container className="py-14 sm:py-20 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <ul className="grid gap-5">
            {items.map(({ icon: Icon, k, v, href }) => (
              <li key={k} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-md bg-maroon-50 text-maroon-700"><Icon className="size-5" /></span>
                <div><p className="text-[0.88rem] text-ink-3">{k}</p>{href ? <a href={href} className="font-semibold text-ink hover:text-maroon-700">{v}</a> : <p className="font-semibold text-ink">{v}</p>}</div>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid aspect-[4/3] place-items-center rounded-md bg-mist ring-1 ring-line text-center text-ink-3">
            <div><MapPin className="mx-auto size-8 text-maroon-300" /><p className="mt-2">Google Maps embed of the head office</p></div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Facebook", "X", "Instagram", "YouTube", "WhatsApp"].map((s) => <a key={s} href="#" className="rounded-full bg-white ring-1 ring-line px-3 py-1 text-[0.9rem] text-ink-2 hover:ring-maroon-300 hover:text-maroon-700">{s}</a>)}
            <p className="w-full text-[0.85rem] text-ink-3">Social media links to be added once IRPO confirms its official accounts.</p>
          </div>
        </div>
        <div className="rounded-lg bg-mist p-6 sm:p-8 self-start">
          <h2 className="font-display font-bold text-2xl text-maroon-700 mb-6">Send us a message</h2>
          <SimpleForm submit="Send message" success="Thank you. Your message has been received and we will reply by email."
            fields={[
              { id: "name", label: "Your name", required: true, half: true },
              { id: "email", label: "Email", type: "email", required: true, half: true },
              { id: "phone", label: "Phone", type: "tel" },
              { id: "msg", label: "Message", type: "textarea", required: true },
            ]} />
        </div>
      </Container>
    </>
  );
}
