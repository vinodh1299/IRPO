import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { org } from "@/lib/data";
import { Emblem } from "./ui";

const cols = [
  { title: "Organisation", links: [["/about", "About IRPO"], ["/leadership", "Leadership"], ["/structure", "Structure"], ["/activities", "Activities"], ["/news", "News & Events"], ["/gallery", "Gallery"], ["/documents", "Documents"]] },
  { title: "Get involved", links: [["/report", "Report a violation"], ["/membership", "Become a member"], ["/membership/verify", "Verify a member"], ["/join", "Volunteer & partner"], ["/donate", "Donate"], ["/legal-support", "Legal support"]] },
  { title: "Policies", links: [["/legal/privacy", "Privacy policy"], ["/legal/terms", "Terms of use"], ["/legal/donation-policy", "Donation policy"], ["/legal/refund-policy", "Refund policy"], ["/legal/complaint-disclaimer", "Complaint disclaimer"], ["/legal/cookies", "Cookie notice"]] },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-maroon-800 text-cream/85">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-3">
            <Emblem className="size-20" badge />
            <span className="leading-tight">
              <span className="block font-display font-extrabold text-3xl text-white">IRPO</span>
              <span className="block text-[0.85rem] text-gold-300 max-w-[16rem]">{org.name}</span>
              <span className="block text-[0.8rem] text-cream/70">Regd no. {org.regd}</span>
            </span>
          </div>
          <p className="mt-4 font-display font-semibold text-lg leading-snug text-white max-w-[24ch]">{org.headline.join(" ")}</p>
          <ul className="mt-6 space-y-2 text-[0.95rem]">
            <li className="flex gap-2.5"><MapPin className="size-4 mt-1 shrink-0 text-gold-400" />{org.address}</li>
            <li className="flex gap-2.5"><Phone className="size-4 mt-1 shrink-0 text-gold-400" /><a href={`tel:${org.phone.replace(/\s/g, "")}`} className="hover:text-white">{org.phone}</a></li>
            <li className="flex gap-2.5"><Mail className="size-4 mt-1 shrink-0 text-gold-400" /><a href={`mailto:${org.email}`} className="hover:text-white">{org.email}</a></li>
          </ul>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="font-display font-bold text-gold-400 text-[1.1rem] mb-4">{c.title}</h2>
            <ul className="space-y-2 text-[0.95rem]">
              {c.links.map(([href, label]) => (
                <li key={href}><Link href={href} className="hover:text-gold-300 hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10 text-cream/70 text-[0.82rem]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-4 flex flex-wrap justify-between gap-2">
          <p>© {org.name} (IRPO). Regd no. {org.regd}. Prototype with sample content and stock photography.</p>
          <p>80G/12A and FCRA details are shown only where officially authorised.</p>
        </div>
      </div>
    </footer>
  );
}
