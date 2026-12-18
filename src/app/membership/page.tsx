import type { Metadata } from "next";
import { Check, FileText } from "lucide-react";
import { Button, Container, PageHero, SectionHead, Pill } from "@/components/ui";
import { membershipCategories } from "@/lib/data";

export const metadata: Metadata = { title: "Membership" };

export default function MembershipPage() {
  return (
    <>
      <PageHero image="/images/march.webp" title="Become a member of IRPO" lead="Members carry IRPO's work into their villages, wards and workplaces. Apply online, and once approved you receive a membership ID that anyone can verify.">
        <div className="flex flex-wrap gap-3">
          <Button href="/membership/apply" tone="gold" size="lg" arrow>Apply for membership</Button>
          <Button href="/membership/verify" tone="ghost-light" size="lg">Verify a member</Button>
        </div>
      </PageHero>

      <Container className="py-16 sm:py-24">
        <SectionHead title="Membership categories" lead="Fees for each category are being finalised by IRPO and will be shown here. Payment is made as a contribution to IRPO." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {membershipCategories.map((c) => (
            <li key={c.id} className="flex flex-col rounded-md ring-1 ring-line p-6 hover:ring-maroon-300 hover:shadow-[var(--shadow-card)] transition">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-bold text-xl text-maroon-700">{c.name}</h3>
                <Pill tone={c.term === "One-time" ? "grey" : "maroon"}>{c.term}</Pill>
              </div>
              <p className="mt-2 text-ink-3">{c.note}</p>
              <p className="mt-4 text-[0.9rem] text-ink-2 flex items-center gap-2">
                {c.docs ? <><FileText className="size-4 text-maroon-700" /> Supporting document required</> : <><Check className="size-4 text-ok" /> No documents needed</>}
              </p>
              <div className="mt-auto pt-6 flex items-end justify-between gap-3">
                <p><span className="block text-[0.8rem] text-ink-3">Fee</span><span className="font-display font-bold text-lg text-ink-2">To be confirmed</span></p>
                <Button href={`/membership/apply?category=${c.id}`} size="sm" tone="outline">Apply</Button>
              </div>
            </li>
          ))}
        </ul>
      </Container>

    </>
  );
}
