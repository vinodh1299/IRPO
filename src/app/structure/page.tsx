"use client";

import { useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { PageHero, Container, Pill } from "@/components/ui";
import { structure, type Node } from "@/lib/data";

const levelTone: Record<string, "maroon" | "gold" | "ok" | "grey"> = { National: "gold", Zone: "maroon", State: "maroon", District: "ok", Constituency: "grey" };

function matches(n: Node, q: string): boolean {
  return n.name.toLowerCase().includes(q) || (n.children ?? []).some((c) => matches(c, q));
}

function Branch({ node, depth, q, openSet, toggle }: { node: Node; depth: number; q: string; openSet: Set<string>; toggle: (k: string) => void }) {
  const key = `${depth}-${node.name}`;
  const kids = (node.children ?? []).filter((c) => !q || matches(c, q));
  const isOpen = q ? true : openSet.has(key);
  const hit = q && node.name.toLowerCase().includes(q);
  return (
    <li className="relative">
      <div className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${hit ? "bg-gold-50 ring-1 ring-gold-100" : "hover:bg-mist"}`}>
        {kids.length ? (
          <button onClick={() => toggle(key)} aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} ${node.name}`}
            className="grid size-7 shrink-0 place-items-center rounded-md ring-1 ring-line bg-white hover:ring-maroon-300">
            <ChevronRight className={`size-4 transition-transform ${isOpen ? "rotate-90" : ""}`} />
          </button>
        ) : <span className="size-7 shrink-0 grid place-items-center"><span className="size-1.5 rounded-full bg-maroon-300" /></span>}
        <span className={`font-semibold ${depth === 0 ? "font-display text-xl text-maroon-700" : "text-ink"}`}>{node.name}</span>
        <Pill tone={levelTone[node.level]}>{node.level}</Pill>
        {kids.length > 0 && <span className="ml-auto text-[0.85rem] text-ink-3 tnum hidden sm:inline">{kids.length} {kids[0].level === "Zone" ? "zones" : kids[0].level === "State" ? "states" : kids[0].level === "District" ? "districts" : "constituencies"}</span>}
      </div>
      {isOpen && kids.length > 0 && (
        <ul className="ml-[1.6rem] border-l-2 border-maroon-100 pl-4 py-1">
          {kids.map((c) => <Branch key={c.name} node={c} depth={depth + 1} q={q} openSet={openSet} toggle={toggle} />)}
        </ul>
      )}
    </li>
  );
}

export default function StructurePage() {
  const [q, setQ] = useState("");
  const [openSet, setOpenSet] = useState<Set<string>>(new Set(["0-National Committee", "1-South Zone"]));
  const toggle = (k: string) => setOpenSet((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const query = q.trim().toLowerCase();
  const empty = useMemo(() => query && !matches(structure, query), [query]);

  return (
    <>
      <PageHero title="Organisation structure" lead="IRPO is organised at five levels: National, Zones, States, Districts and Constituencies. Find the committee nearest to you." />
      <Container className="py-12 sm:py-16 max-w-4xl">
        <div>
          <label htmlFor="sq" className="sr-only">Search by state, district or constituency</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-ink-3" />
            <input id="sq" className="field pl-12 h-13 text-lg" placeholder="Search a state, district or constituency" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="mt-6 rounded-md ring-1 ring-line p-3 sm:p-5">
            {empty ? <p className="p-6 text-ink-3">No committee found for &ldquo;{q}&rdquo;. Committees are still being added.</p> : (
              <ul><Branch node={structure} depth={0} q={query} openSet={openSet} toggle={toggle} /></ul>
            )}
          </div>
          <p className="mt-3 text-[0.88rem] text-ink-3">Sample structure. Committee lists will be maintained by IRPO staff in the admin panel.</p>
        </div>
      </Container>
    </>
  );
}
