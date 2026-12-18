import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, MapPin, ExternalLink } from "lucide-react";
import { PageHero, Container, SectionHead, SampleTag, Pill, TextLink } from "@/components/ui";
import { events, notices, fmtDate } from "@/lib/data";

export const metadata: Metadata = { title: "News & events" };

const coverage = [
  { outlet: "Newspaper name", title: "Coverage headline from a regional daily", date: "2026-11-21" },
  { outlet: "TV channel", title: "Report on the district awareness camp", date: "2026-10-19" },
];

export default function NewsPage() {
  return (
    <>
      <PageHero title="News & events" lead="Meetings, awareness programmes, press releases and media coverage from across IRPO's committees." />
      <Container className="py-14 sm:py-20 grid grid-cols-1 gap-16">
        <section>
          <SectionHead title="Upcoming and recent events" action={<TextLink href="/events">All events</TextLink>} className="!mb-6" />
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((e, i) => (
              <li key={e.id} className="overflow-hidden rounded-md ring-1 ring-line">
                <img src={["/images/march.webp", "/images/community.webp", "/images/classroom.webp"][i]} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg leading-snug text-maroon-700">{e.title}</h3>
                  <p className="mt-2 flex flex-wrap gap-x-4 text-[0.9rem] text-ink-3"><span className="inline-flex items-center gap-1"><CalendarDays className="size-3.5" />{fmtDate(e.date)}</span><span className="inline-flex items-center gap-1"><MapPin className="size-3.5" />{e.place}</span></p>
                  <div className="mt-3 flex items-center gap-2"><Pill>{e.type}</Pill>{e.sample && <SampleTag />}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="grid gap-3 sm:grid-cols-3">
          {[["/gallery", "Photo & video gallery", "Pictures and videos from programmes and meetings"], ["/documents", "Minutes & circulars", "Meeting minutes, circulars and annual reports"], ["/events", "All events", "Monthly, state and national meetings, and public events"]].map(([href, t, d]) => (
            <Link key={href} href={href} className="group rounded-md bg-white ring-1 ring-line p-5 hover:ring-maroon-300 hover:shadow-[var(--shadow-card)] transition">
              <p className="font-display font-bold text-lg text-maroon-700 group-hover:underline">{t}</p>
              <p className="mt-1 text-[0.93rem] text-ink-3">{d}</p>
            </Link>
          ))}
        </section>
        <section className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead title="Press releases & announcements" className="!mb-6" />
            <ul className="divide-y divide-line border-y border-line">
              {notices.map((n) => (
                <li key={n.id} className="py-4"><Link href="/documents" className="font-semibold text-ink hover:text-maroon-700">{n.title}</Link><p className="text-[0.85rem] text-ink-3"><span className="font-semibold text-maroon-700">{n.kind}</span> · {fmtDate(n.date)}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead title="Media coverage" className="!mb-6" />
            <ul className="divide-y divide-line border-y border-line">
              {coverage.map((c) => (
                <li key={c.title} className="py-4 flex items-start gap-3">
                  <div className="min-w-0"><p className="font-semibold text-ink">{c.title}</p><p className="text-[0.85rem] text-ink-3"><span className="font-semibold text-ink-2">{c.outlet}</span> · {fmtDate(c.date)} <SampleTag className="ml-1" /></p></div>
                  <ExternalLink className="ml-auto size-4 shrink-0 mt-1 text-ink-3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Container>
    </>
  );
}
