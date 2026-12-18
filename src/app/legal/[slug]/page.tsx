import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Callout } from "@/components/ui";

// Reads URL params on request; allowed to block navigation.
export const instant = false;

const pages: Record<string, { title: string; points: string[] }> = {
  privacy: { title: "Privacy policy", points: ["What personal data we collect, and why, for each purpose.", "How consent is recorded and how to withdraw it.", "How to access, correct or erase your data.", "How long we keep data, and how it is deleted.", "Our grievance officer and how to contact them.", "What we do if there is a data breach (DPDP Act 2023)."] },
  terms: { title: "Terms of use", points: ["Acceptable use of this website.", "Accuracy of information you submit.", "Intellectual property in IRPO content.", "Limits of IRPO's responsibility."] },
  "donation-policy": { title: "Donation policy", points: ["How contributions are used.", "Receipts and record keeping.", "Indian payments only, until FCRA status is confirmed.", "Tax-exemption details, only where registered."] },
  "refund-policy": { title: "Refund policy", points: ["When a contribution or membership fee can be refunded.", "What happens if a membership application is rejected.", "How to request a refund and the timeline."] },
  "complaint-disclaimer": { title: "Complaint disclaimer", points: ["Submitting a complaint to IRPO is not a police complaint (FIR) or legal case.", "IRPO is not an emergency service. Call 112 in an emergency.", "How complaints are reviewed and what IRPO can and cannot do.", "Handling of complaints involving minors or sexual offences, and any duty to report."] },
  cookies: { title: "Cookie notice", points: ["This site uses no tracking cookies and stores nothing on your device for analytics.", "Visits are counted anonymously with PostHog's cookieless mode, to learn which pages help people and where they stop.", "What you type into the complaint, membership, donation, contact and volunteer forms is never collected for analytics; only which step of a form was reached.", "No session recordings are made."] },
};

export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: pages[slug]?.title ?? "Policy" };
}

export default async function LegalPage({ params }: PageProps<"/legal/[slug]">) {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) notFound();
  return (
    <Container className="py-12 sm:py-16 max-w-3xl">
      <h1 className="font-display font-extrabold text-[2.2rem] sm:text-[3rem] leading-[1.06] tracking-[-0.01em] text-maroon-700">{p.title}</h1>
      <div className="mt-6"><Callout tone="info" title="Draft outline">The final text will be written and reviewed by IRPO&rsquo;s lawyer before launch. It will cover:</Callout></div>
      <ul className="mt-6 grid gap-3 text-lg text-ink-2 list-disc pl-6">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
    </Container>
  );
}
