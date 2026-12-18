import { MapPin } from "lucide-react";
import { PageHero, Container, SampleTag } from "@/components/ui";
import { events } from "@/lib/data";

export default function EventsPage() {
  const list = events;
  return (
    <>
      <PageHero title="Events" lead="Monthly, state and national meetings, awareness programmes and public events." />
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-4">
          {list.map((e) => {
            const d = new Date(e.date + "T00:00:00");
            return (
              <li key={e.id} className="flex gap-5 rounded-md ring-1 ring-line p-5">
                <div className="grid w-20 shrink-0 place-items-center rounded-md bg-gold-400 py-3 text-center text-maroon-700">
                  <span className="font-display font-extrabold text-3xl leading-none tnum">{d.getDate()}</span>
                  <span className="mt-1 text-[0.75rem] uppercase tracking-[0.08em]">{d.toLocaleString("en-IN", { month: "short", year: "numeric" })}</span>
                </div>
                <div className="min-w-0 self-center">
                  <h2 className="font-display font-bold text-xl text-maroon-700">{e.title}</h2>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-3"><span className="rounded-full bg-green-50 px-2 py-0.5 text-[0.8rem] font-semibold text-green-600">{e.type}</span><span className="inline-flex items-center gap-1"><MapPin className="size-4" />{e.place}</span>{e.sample && <SampleTag />}</p>
                </div>
              </li>
            );
          })}
          {!list.length && <li className="rounded-md bg-mist p-10 text-center text-ink-3">No events yet. Check back soon.</li>}
        </ul>
      </Container>
    </>
  );
}
