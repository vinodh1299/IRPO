import type { Metadata } from "next";
import { BookOpen, Compass, Landmark, MessagesSquare, Scale } from "lucide-react";
import { PageHero, Container, SectionHead, Callout } from "@/components/ui";

export const metadata: Metadata = { title: "Legal support & guidance" };

const services = [
  { icon: MessagesSquare, t: "Human rights awareness and guidance", d: "Understand what has happened to you in terms of your rights, and what options exist.", by: "IRPO" },
  { icon: Compass, t: "Guidance on filing complaints", d: "How to file an FIR, approach a human rights commission, or use a grievance portal.", by: "IRPO" },
  { icon: BookOpen, t: "Legal awareness resources", d: "Plain-language guides to common laws and procedures.", by: "IRPO" },
  { icon: Scale, t: "Legal consultation referral", d: "We connect you to independent lawyers or legal aid services. They advise and represent you directly.", by: "Independent professionals" },
];

const rights = [
  ["Article 14", "Equality before the law"],
  ["Article 15", "No discrimination on grounds of religion, race, caste, sex or place of birth"],
  ["Article 17", "Abolition of untouchability"],
  ["Article 19", "Freedom of speech, assembly, association, movement"],
  ["Article 21", "Protection of life and personal liberty"],
  ["Article 21A", "Right to education for children aged 6 to 14"],
  ["Article 23", "Prohibition of trafficking and forced labour"],
  ["Article 24", "No child labour in factories, mines or hazardous work"],
];

const authorities: [string, string, string][] = [
  ["National Human Rights Commission (NHRC)", "Complaints of human rights violations, especially by public servants.", "nhrc.nic.in · Toll-free 14433"],
  ["State Human Rights Commission", "Violations within the state.", "See your state commission's official website"],
  ["National Commission for Women", "Violence and discrimination against women.", "ncw.gov.in · Helpline 7827170170 · Women Helpline 181"],
  ["National Commission for Protection of Child Rights", "Child rights violations.", "ncpcr.gov.in · Childline 1098"],
  ["District Legal Services Authority (DLSA)", "Free legal aid for eligible persons.", "nalsa.gov.in · Legal aid helpline 15100"],
  ["Police (FIR)", "Cognisable offences must be registered at the police station.", "Emergency 112 · Cyber crime 1930"],
];

export default function LegalSupportPage() {
  return (
    <>
      <PageHero title="Legal support & guidance" lead="IRPO helps you understand your rights and find the right route to justice. Here is what we do, and what independent professionals do." />
      <Container className="py-14 sm:py-20">
        <Callout tone="alert" title="IRPO is not a law firm and does not provide legal representation.">
          Legal advice and representation are given by independent lawyers or legal aid services, who are responsible for their own advice. IRPO&rsquo;s role is awareness, guidance and referral.
        </Callout>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {services.map(({ icon: Icon, t, d, by }) => (
            <li key={t} className={`rounded-md p-6 ${by === "IRPO" ? "bg-mist" : "border-2 border-dashed border-gold-300 bg-gold-50"}`}>
              <div className="flex items-center justify-between gap-3"><Icon className="size-7 text-maroon-700" strokeWidth={1.75} /><span className={`text-[0.78rem] font-semibold uppercase tracking-[0.06em] ${by === "IRPO" ? "text-maroon-700" : "text-gold-600"}`}>Provided by {by}</span></div>
              <h2 className="mt-4 font-display font-bold text-xl text-maroon-700">{t}</h2>
              <p className="mt-1.5 text-ink-2">{d}</p>
            </li>
          ))}
        </ul>
      </Container>

      <section className="bg-mist py-14 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead title="Your constitutional rights" className="!mb-6" />
            <dl className="divide-y divide-line rounded-md bg-white ring-1 ring-line">
              {rights.map(([a, r]) => <div key={a} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3.5"><dt className="font-display font-bold text-maroon-700">{a}</dt><dd className="text-ink-2">{r}</dd></div>)}
            </dl>
          </div>
          <div>
            <SectionHead title="Where to complain" className="!mb-6" />
            <ul className="grid gap-3">
              {authorities.map(([n, d, c]) => (
                <li key={n} className="flex gap-4 rounded-md bg-white ring-1 ring-line p-4"><Landmark className="size-5 mt-0.5 shrink-0 text-maroon-700" /><div><p className="font-semibold text-ink">{n}</p><p className="text-[0.93rem] text-ink-3">{d}</p><p className="mt-1 text-[0.93rem] font-semibold text-green-600 tnum">{c}</p></div></li>
              ))}
            </ul>
            <p className="mt-3 text-[0.88rem] text-ink-3">Contact details to be re-verified by IRPO before launch.</p>
          </div>
        </Container>
      </section>

    </>
  );
}
