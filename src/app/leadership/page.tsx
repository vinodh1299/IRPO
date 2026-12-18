"use client";

import { useEffect, useRef, useState } from "react";
import { X, Mail, UserRound } from "lucide-react";
import { PageHero, Container, Portrait, SampleTag } from "@/components/ui";
import { leaders } from "@/lib/data";

const groupLabel: Record<string, string> = { Other: "Other office bearers", National: "Chairman and national office bearers", Zone: "Zonal presidents", State: "State presidents", District: "District presidents", Constituency: "Constituency presidents" };

/** Neutral placeholder until a consented photo is supplied. */
function Avatar({ className = "" }: { className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-gold-400 text-maroon-300 ${className}`} aria-hidden="true">
      <UserRound className="size-3/5 translate-y-[12%]" strokeWidth={1.25} />
    </span>
  );
}

export default function LeadershipPage() {
  const [open, setOpen] = useState<(typeof leaders)[number] | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open) dlg.current?.showModal(); else dlg.current?.close(); }, [open]);

  const founder = leaders.find((l) => l.level === "Founder")!;
  const shown = ["National", "Zone", "State", "District", "Constituency", "Other"];

  return (
    <>
      <PageHero title="Our leadership" lead="The people who lead IRPO, from the national office to constituency committees. Contact details are shown only where the person has agreed." />

      <Container className="py-14 sm:py-20">
        <button onClick={() => setOpen(founder)} className="group grid w-full gap-6 rounded-lg bg-mist p-6 sm:p-8 text-left sm:grid-cols-[11rem_1fr] items-center hover:ring-2 hover:ring-maroon-200 transition">
          <Portrait name={founder.name} className="size-44 rounded-md text-[1.6rem]" />
          <div>
            <h2 className="font-display font-extrabold text-[2rem] leading-tight text-maroon-700">{founder.name}</h2>
            <p className="text-gold-600 font-semibold">Founder</p>
            <p className="mt-2 text-ink-2 max-w-[60ch]">{founder.bio}</p>
            <span className="mt-3 inline-block font-semibold text-maroon-700 group-hover:underline">Read profile</span>
          </div>
        </button>


        {shown.map((lvl) => {
          const people = leaders.filter((l) => l.level === lvl);
          if (!people.length) return null;
          return (
            <section key={lvl} className="mt-12">
              <h2 className="font-display font-bold text-2xl text-maroon-700 mb-5">{groupLabel[lvl]}</h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {people.map((p) => (
                  <li key={p.id}>
                    <button onClick={() => setOpen(p)} className="group flex w-full items-center gap-4 rounded-md p-3 text-left ring-1 ring-line hover:ring-maroon-300 hover:bg-maroon-50/40 transition">
                      <Avatar className="size-16" />
                      <span className="min-w-0">
                        <span className="flex items-center gap-2"><span className="font-display font-bold text-lg text-ink group-hover:text-maroon-700 truncate">{p.name}</span>{p.sample && <SampleTag />}</span>
                        <span className="block text-[0.92rem] font-semibold text-gold-600 leading-snug">{p.designation}</span>
                        {p.place && <span className="block text-[0.88rem] text-ink-3">{p.place}</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </Container>

      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) setOpen(null); }}
        className="m-auto w-[min(36rem,calc(100%-2rem))] rounded-lg p-0 shadow-[var(--shadow-lift)] backdrop:bg-maroon-950/60">
        {open && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-5">
              {open.level === "Founder" ? <Portrait name={open.name} className="size-24 shrink-0 rounded-md" /> : <Avatar className="size-24" />}
              <div className="min-w-0">
                <h2 className="font-display font-extrabold text-2xl text-maroon-700">{open.name}</h2>
                <p className="text-ink-3">{open.designation}{open.place ? `, ${open.place}` : ""}</p>
                {open.sample && <SampleTag className="mt-2" />}
              </div>
              <button onClick={() => setOpen(null)} aria-label="Close" className="ml-auto grid size-10 shrink-0 place-items-center rounded-md hover:bg-mist"><X className="size-5" /></button>
            </div>
            <p className="mt-6 text-ink-2">{open.bio}</p>
            <p className="mt-6 flex items-center gap-2 text-[0.92rem] text-ink-3"><Mail className="size-4" /> Contact details hidden (no consent recorded).</p>
          </div>
        )}
      </dialog>
    </>
  );
}
