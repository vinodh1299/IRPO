import Link from "next/link";
import { ShieldAlert, UserPlus, HandHelping, HeartHandshake, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Button, Container, SectionHead, TextLink, SampleTag, Callout } from "@/components/ui";
import { activities, events, notices, fmtDate, org, membershipCategories } from "@/lib/data";
import { activityIcon, activityImage } from "@/lib/icons";
import { IdCard } from "@/components/id-card";

const actions = [
  { href: "/report", icon: ShieldAlert, title: "Report a violation", text: "Tell us what happened and receive a complaint reference number.", tone: "maroon" },
  { href: "/membership", icon: UserPlus, title: "Become a member", text: "Apply online in six categories and receive a verifiable member ID.", tone: "gold" },
  { href: "/join", icon: HandHelping, title: "Volunteer with us", text: "Join awareness campaigns, or represent IRPO where you live.", tone: "plain" },
  { href: "/donate", icon: HeartHandshake, title: "Support the work", text: "Fund awareness camps, legal guidance and committee work.", tone: "plain" },
] as const;

const featured = ["womens-rights", "child-rights", "educational-awareness"];

const levels = [
  { name: "National Committee", note: "Sets direction for the whole organisation" },
  { name: "Zones", note: "South · North · East · West" },
  { name: "State Committees", note: "Lead work in each state" },
  { name: "District Committees", note: "Organise programmes locally" },
  { name: "Constituency Committees", note: "Closest to the people" },
];

export default function Home() {
  return (
    <>
      {/* ─────────── Hero ─────────── */}
      <section className="relative isolate overflow-hidden bg-maroon-950 text-white">
        <img src="/images/community.webp" alt="Families seated together outdoors at a community gathering" className="hero-photo absolute inset-0 -z-20 size-full object-cover object-[60%_40%]" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-maroon-900/95 via-maroon-900/75 to-maroon-900/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-maroon-900/70 to-transparent" />
        <Container className="pt-16 pb-32 sm:pt-24 sm:pb-40 lg:pt-28 lg:pb-48">
          <div className="max-w-3xl">
            <h1 className="rise font-display font-extrabold tracking-[-0.01em] leading-[1.02] text-[2.7rem] sm:text-[4rem] lg:text-[4.75rem]" style={{ "--d": "0.1s" } as React.CSSProperties}>
              Protecting Human Rights.<br />
              <span className="text-gold-400">Promoting Justice.</span><br />
              Empowering Society.
            </h1>
            <p className="rise mt-6 text-lg sm:text-xl text-maroon-100 max-w-[54ch]" style={{ "--d": "0.25s" } as React.CSSProperties}>
              IRPO is a human rights organisation working across India, with committees from the national level down to every
              constituency. We raise awareness, guide people toward justice, and stand with those whose rights are denied.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--d": "0.4s" } as React.CSSProperties}>
              <Button href="/report" tone="white" size="lg" arrow>Report a violation</Button>
              <Button href="/membership" tone="gold" size="lg" arrow>Become a member</Button>
            </div>
          </div>
        </Container>
        <p className="absolute right-4 top-3 text-[0.7rem] text-white/60">Placeholder photo</p>
      </section>

      {/* ─────────── Action band ─────────── */}
      <Container className="relative -mt-20 sm:-mt-24 z-10">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map(({ href, icon: Icon, title, text, tone }) => (
            <li key={href}>
              <Link href={href} className={`group flex h-full items-center gap-4 sm:items-start sm:flex-col sm:gap-0 rounded-md p-4 sm:p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5 transition duration-200 ${tone === "maroon" ? "bg-maroon-700 text-white" : tone === "gold" ? "bg-gold-400 text-maroon-700" : "bg-white text-ink ring-1 ring-line"}`}>
                <Icon className={`size-7 sm:size-8 shrink-0 ${tone === "plain" ? "text-maroon-700" : ""}`} strokeWidth={1.75} />
                <span className="sm:mt-4 font-display font-bold text-lg sm:text-xl">{title}</span>
                <span className={`hidden sm:block mt-1.5 text-[0.95rem] leading-snug ${tone === "maroon" ? "text-maroon-100" : tone === "gold" ? "text-maroon-700/80" : "text-ink-3"}`}>{text}</span>
                <ArrowRight className="ml-auto sm:ml-0 sm:mt-auto sm:translate-y-3 size-6 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={2} />
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {/* ─────────── Who we are ─────────── */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20 items-center">
          <figure>
            <img src="/images/march.webp" alt="People walking together on a street, the national flag raised above them" className="w-full aspect-[4/5] object-cover rounded-md" loading="lazy" />
            <figcaption className="mt-2 text-[0.82rem] text-ink-3">Placeholder photo: a street in New Delhi. To be replaced with IRPO&rsquo;s own photography.</figcaption>
          </figure>
          <div>
            <h2 className="font-display font-extrabold text-[2rem] sm:text-[2.75rem] leading-[1.08] tracking-[-0.01em] text-maroon-700">
              Rights are not a favour. They belong to every person.
            </h2>
            <p className="mt-5 text-lg text-ink-2 max-w-[58ch]">
              IRPO brings together citizens, volunteers and professionals who believe that dignity, equality and justice must reach
              every village and every ward. We help people understand their rights, document violations, and find the right
              authority or legal professional to act.
            </p>
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-md bg-mist p-6">
                <dt className="font-display font-bold text-lg text-maroon-800">Our vision</dt>
                <dd className="mt-2 text-ink-3 italic">To be supplied by IRPO.</dd>
              </div>
              <div className="rounded-md bg-mist p-6">
                <dt className="font-display font-bold text-lg text-maroon-800">Our mission</dt>
                <dd className="mt-2 text-ink-3 italic">To be supplied by IRPO.</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-6">
              <p><span className="block font-display font-bold text-lg text-maroon-700">{org.founder}</span><span className="text-[0.92rem] text-ink-3">Founder of IRPO</span></p>
              <Button href="/about" tone="outline" arrow>About IRPO</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ─────────── Focus areas ─────────── */}
      <section className="bg-mist py-20 sm:py-28">
        <Container>
          <SectionHead title="Our focus areas" lead="From awareness in schools to standing with workers and women facing injustice, this is where IRPO's members put their effort." action={<TextLink href="/activities">All activities</TextLink>} />
          <div className="grid gap-5 lg:grid-cols-3">
            {featured.map((slug) => {
              const a = activities.find((x) => x.slug === slug)!;
              return (
                <Link key={slug} href={`/activities/${slug}`} className="group overflow-hidden rounded-md bg-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] transition">
                  <div className="relative overflow-hidden">
                    <img src={activityImage[slug]} alt="" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <span className="absolute bottom-2 right-2 rounded-sm bg-maroon-950/70 px-1.5 py-0.5 text-[0.68rem] text-white">Placeholder photo</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-bold text-xl text-maroon-700 group-hover:text-maroon-700">{a.title}</h3>
                    <p className="mt-2 text-ink-3">{a.line}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 rounded-md bg-white px-6 py-2 shadow-[var(--shadow-card)]">
            {activities.filter((a) => !featured.includes(a.slug)).map((a) => {
              const Icon = activityIcon[a.slug];
              return (
                <li key={a.slug} className="border-b border-line last:border-0 sm:[&:nth-last-child(-n+2)]:border-0 lg:[&:nth-last-child(-n+3)]:border-0">
                  <Link href={`/activities/${a.slug}`} className="group flex items-center gap-3 py-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-maroon-50 text-maroon-700"><Icon className="size-5" strokeWidth={1.9} /></span>
                    <span className="font-semibold text-ink group-hover:text-maroon-700 leading-snug">{a.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ─────────── How reporting works ─────────── */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="font-display font-extrabold text-[2rem] sm:text-[2.75rem] leading-[1.08] tracking-[-0.01em] text-maroon-700">
              How complaints are reviewed
            </h2>
            <p className="mt-5 text-lg text-ink-2 max-w-[52ch]">
              Tell us what happened in your own words. Every complaint receives a reference number and is reviewed by a case
              handler.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/report" size="lg" arrow>Report a violation</Button>
            </div>
            <div className="mt-8">
              <Callout tone="alert" title="Submitting a complaint to IRPO does not automatically constitute filing a police complaint or legal case." />
            </div>
          </div>
          <ol className="relative self-center">
            {[
              { t: "You tell us what happened", d: "Describe the incident, place and date. Add photos or documents if you have them." },
              { t: "You get a reference number", d: "A complaint reference number is shown when you submit. Quote it whenever you contact IRPO." },
              { t: "A case handler reviews it", d: "They triage it and decide the next step: guidance, action, or referral to the police, a commission or a lawyer." },
              { t: "Action or referral, then closure", d: "IRPO takes action or refers the complaint to the right authority, and the complaint is then closed." },
            ].map(({ t, d }, i, arr) => (
              <li key={t} className="relative flex gap-5 pb-8 last:pb-0">
                {i < arr.length - 1 && <span aria-hidden className="absolute left-[19px] top-11 bottom-1 w-0.5 bg-maroon-100" />}
                <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-maroon-700 font-display font-bold text-white tnum">{i + 1}</span>
                <div className="pt-1.5">
                  <h3 className="font-display font-bold text-xl text-maroon-700">{t}</h3>
                  <p className="mt-1 text-ink-2 max-w-[48ch]">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ─────────── Structure ─────────── */}
      <section className="bg-maroon-800 text-white py-20 sm:py-28 overflow-hidden">
        <Container>
          <SectionHead light title="A committee in every constituency" lead="IRPO is organised from the national level down to constituencies, so help and awareness reach people where they live." action={<TextLink href="/structure" light>Explore the structure</TextLink>} />
          <ol className="grid gap-3 lg:grid-cols-5">
            {levels.map((l, i) => (
              <li key={l.name} className="relative rounded-md bg-white/[0.07] ring-1 ring-white/15 p-6" style={{ marginTop: `clamp(0px, ${i * 1.25}rem, 5vw)` }}>
                <h3 className="font-display font-bold text-xl leading-snug">{l.name}</h3>
                <p className="mt-1.5 text-maroon-200 text-[0.95rem]"><span className="font-semibold text-white tnum">Level {i + 1}</span> · {l.note}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ─────────── Latest ─────────── */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <SectionHead title="Latest activities & events" action={<TextLink href="/events">All events</TextLink>} className="!mb-6" />
            <ul className="grid gap-4">
              {events.slice(0, 4).map((e) => {
                const d = new Date(e.date + "T00:00:00");
                return (
                  <li key={e.id} className="flex gap-5 rounded-md ring-1 ring-line p-4 sm:p-5 hover:ring-maroon-300 transition">
                    <div className="grid w-16 shrink-0 place-items-center rounded-md bg-gold-400 text-maroon-700 py-2 text-center">
                      <span className="font-display font-extrabold text-2xl leading-none tnum">{d.getDate()}</span>
                      <span className="text-[0.75rem] uppercase tracking-[0.08em] mt-1">{d.toLocaleString("en-IN", { month: "short" })}</span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-lg leading-snug text-maroon-700">{e.title}</h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9rem] text-ink-3">
                        <span className="rounded-full bg-green-50 px-2 py-0.5 text-[0.8rem] font-semibold text-green-600">{e.type}</span>
                        <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" />{e.place}</span>
                        <span className="inline-flex items-center gap-1"><CalendarDays className="size-3.5" />{fmtDate(e.date)}</span>
                        {e.sample && <SampleTag />}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <SectionHead title="Announcements" action={<TextLink href="/documents">Documents</TextLink>} className="!mb-6" />
            <ul className="rounded-md bg-mist p-2">
              {notices.map((n) => (
                <li key={n.id}>
                  <Link href="/documents" className="block rounded-lg p-4 hover:bg-white transition">
                    <span className="block font-semibold text-ink leading-snug">{n.title}</span>
                    <span className="mt-1 flex items-center gap-2 text-[0.85rem]">
                      <span className="font-semibold text-maroon-700">{n.kind}</span>
                      <span className="text-ink-3">· {fmtDate(n.date)}</span>
                      {n.sample && <SampleTag className="ml-auto" />}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ─────────── Join CTA ─────────── */}
      <section className="px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-lg bg-gold-400">
          <div className="absolute inset-y-0 right-14 -z-10 hidden w-[24rem] items-center lg:flex">
            <div className="w-full rotate-[-4deg]">
              <IdCard name="Sample Member" id="IRPO-M-000123" category="General Member" validTo="Dec 2027" place="Karnataka" />
            </div>
          </div>
          <div className="px-7 py-14 sm:px-14 sm:py-16 lg:w-3/5">
            <h2 className="font-display font-extrabold text-[2rem] sm:text-[2.75rem] leading-[1.06] tracking-[-0.01em] text-maroon-700">
              Stand up for someone&rsquo;s rights. Join IRPO.
            </h2>
            <p className="mt-4 text-lg text-maroon-700/85 max-w-[50ch]">
              Members carry IRPO&rsquo;s work into their communities. Choose the membership that fits you.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {membershipCategories.map((c) => (
                <li key={c.id} className="rounded-full bg-white/60 px-3 py-1 text-[0.9rem] font-semibold text-maroon-700">{c.name}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/membership" size="lg" arrow>Become a member</Button>
              <Button href="/join" tone="white" size="lg">Volunteer instead</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
