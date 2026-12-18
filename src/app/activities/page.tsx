import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, Container } from "@/components/ui";
import { activities } from "@/lib/data";
import { activityIcon, activityImage } from "@/lib/icons";

export const metadata: Metadata = { title: "Human rights activities" };

export default function ActivitiesPage() {
  return (
    <>
      <PageHero image="/images/classroom.webp" title="Human rights activities" lead="Ten areas of work, carried out by committees and volunteers across the country." />
      <Container className="py-14 sm:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((a) => {
            const Icon = activityIcon[a.slug];
            const img = activityImage[a.slug];
            return (
              <li key={a.slug}>
                <Link href={`/activities/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-md ring-1 ring-line hover:ring-maroon-300 hover:shadow-[var(--shadow-card)] transition">
                  {img ? <img src={img} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" /> : (
                    <div className="grid aspect-[16/9] place-items-center bg-maroon-50"><Icon className="size-12 text-maroon-300" strokeWidth={1.4} /></div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display font-bold text-xl text-maroon-700 group-hover:text-maroon-700">{a.title}</h2>
                    <p className="mt-2 text-ink-3">{a.line}</p>
                    <span className="mt-auto pt-4 inline-flex items-center gap-1.5 font-semibold text-maroon-700">Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}
