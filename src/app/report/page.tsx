import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { ReportForm } from "./report-form";

export const metadata: Metadata = { title: "Report a human rights violation" };

export default function ReportPage() {
  return (
    <>
      <section className="bg-maroon-800 text-white">
        <Container className="py-12 sm:py-16">
          <h1 className="font-display font-extrabold text-[2.2rem] sm:text-[3.2rem] leading-[1.06] tracking-[-0.01em] max-w-3xl">Report a human rights violation</h1>
          <p className="mt-4 max-w-[60ch] text-lg text-maroon-100">
            Tell us what happened. It takes about ten minutes, and you will get a complaint reference number.
          </p>
        </Container>
      </section>
      <Container className="py-10 sm:py-14 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 items-start">
        <ReportForm />
        <aside className="grid grid-cols-1 min-w-0 gap-4 lg:sticky lg:top-32">
          <div className="rounded-md bg-mist p-5">
            <p className="font-display font-bold text-lg text-maroon-700">What happens next</p>
            <ol className="mt-3 grid gap-2 text-[0.95rem]">
              {["Received", "Triaged", "Assigned to a case handler", "Under review", "Action taken or referred", "Closed"].map((s, i) => (
                <li key={s} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-maroon-700 text-white text-[0.75rem] font-bold tnum">{i + 1}</span>{s}</li>
              ))}
            </ol>
            <p className="mt-4 text-[0.9rem] text-ink-3">A report to IRPO is <strong className="text-ink">not</strong> a police complaint (FIR) or a legal case. We may guide you to the police, a commission or a lawyer.</p>
          </div>
        </aside>
      </Container>
    </>
  );
}
