import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { PageHero, Container, SectionHead, Button, Callout } from "@/components/ui";
import { org } from "@/lib/data";

export const metadata: Metadata = { title: "About IRPO" };

export default function AboutPage() {
  return (
    <>
      <PageHero image="/images/community.webp" title="About IRPO" lead={`${org.name}: a human rights organisation working across India to protect rights, promote justice and empower society.`} />

      <Container className="py-16 sm:py-24 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="text-lg text-ink-2 space-y-5 max-w-[65ch]">
          <h2 className="font-display font-extrabold text-[2rem] sm:text-[2.5rem] leading-[1.1] tracking-[-0.01em] text-maroon-700">Who we are</h2>
          <p>IRPO brings together citizens, volunteers and professionals who believe that human rights must be understood, respected and defended in every community. We work through committees at national, zonal, state, district and constituency level.</p>
          <p>Our work is awareness, guidance and solidarity: helping people understand their rights, document violations, and reach the right authority, commission or legal professional.</p>
          <h3 className="font-display font-bold text-xl text-maroon-700 pt-3">History and establishment</h3>
          <p>IRPO is registered as the {org.name} under registration no. {org.regd}. <span className="text-ink-3">The story of how and why IRPO was founded, and its milestones since, will be added here from IRPO&rsquo;s own account.</span></p>
        </div>
        <dl className="grid gap-4 self-start">
          {[["Vision", "To be supplied by IRPO."], ["Mission", "To be supplied by IRPO."], ["Objectives and purpose", "To be supplied by IRPO."]].map(([k, v]) => (
            <div key={k} className="rounded-md bg-mist p-6"><dt className="font-display font-bold text-lg text-maroon-800">{k}</dt><dd className="mt-1.5 text-ink-2">{v}</dd></div>
          ))}
        </dl>
      </Container>

      <section className="bg-mist py-16 sm:py-24">
        <Container>
          <SectionHead title="Core values" className="!mb-6" />
          <p className="rounded-md bg-white ring-1 ring-line p-6 text-ink-3 italic">IRPO&rsquo;s core values to be supplied by IRPO.</p>
        </Container>
      </section>

      <Container className="py-16 sm:py-24 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center">
        <div>
          <h2 className="font-display font-extrabold text-[2rem] sm:text-[2.5rem] leading-[1.1] text-maroon-700">{org.founder}</h2>
          <p className="mt-4 text-lg text-ink-2 max-w-[58ch]">Founder of IRPO. A full introduction, with photograph, will be added once approved by IRPO.</p>
          <h3 className="mt-8 font-display font-bold text-xl text-maroon-700">Chairman and leadership</h3>
          <p className="mt-2 text-ink-2 max-w-[58ch]">IRPO is led by its Chairman and national office bearers, with presidents for every zone, state, district and constituency. <span className="text-ink-3">Chairman&rsquo;s name and profile to be supplied.</span></p>
          <h3 className="mt-8 font-display font-bold text-xl text-maroon-700">Organisation structure</h3>
          <ol className="mt-3 flex flex-wrap items-center gap-2 text-[0.95rem]">
            {["National Committee", "Zones (South, North, East, West)", "State Committees", "District Committees", "Constituency Committees"].map((l, i, a) => (
              <li key={l} className="flex items-center gap-2"><span className="rounded-md bg-white px-3 py-1.5 ring-1 ring-line font-semibold text-ink">{l}</span>{i < a.length - 1 && <ChevronRight aria-hidden className="size-4 text-gold-600" />}</li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap gap-3"><Button href="/leadership" arrow>Meet our leadership</Button><Button href="/structure" tone="outline">See the structure</Button></div>
        </div>
        <div className="grid gap-4">
          <h2 className="font-display font-bold text-xl text-maroon-700">Registration and legal identity</h2>
          <dl className="divide-y divide-line rounded-md bg-white ring-1 ring-line">
            {[["Registered name", org.name], ["Registration no.", org.regd], ["PAN", "To be confirmed"], ["12A / 80G", "Shown only if IRPO holds valid certificates"], ["FCRA", "Shown only if registered"]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 px-5 py-3"><dt className="text-ink-3">{k}</dt><dd className="font-semibold text-ink">{v}</dd></div>
            ))}
          </dl>
        </div>
      </Container>
    </>
  );
}
