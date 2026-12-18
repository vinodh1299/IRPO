import { FileText, Download } from "lucide-react";
import { PageHero, Container, Pill, SampleTag } from "@/components/ui";
import { documents, fmtDate } from "@/lib/data";

export default function DocumentsPage() {
  const list = documents;
  return (
    <>
      <PageHero title="Documents" lead="Meeting minutes, circulars, annual reports, press releases and statements of fund utilisation." />
      <Container className="py-12 sm:py-16">
        <ul className="divide-y divide-line rounded-md ring-1 ring-line">
          {list.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center gap-4 p-5">
              <span className="grid size-11 place-items-center rounded-lg bg-maroon-50 text-maroon-700"><FileText className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ink">{d.title}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[0.88rem] text-ink-3"><Pill tone="grey">{d.type}</Pill>{fmtDate(d.date)} · PDF <SampleTag /></p>
              </div>
              <button className="inline-flex h-10 items-center gap-2 rounded-md px-4 font-semibold text-maroon-700 ring-1 ring-maroon-200 hover:bg-maroon-50"><Download className="size-4" />Download</button>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
