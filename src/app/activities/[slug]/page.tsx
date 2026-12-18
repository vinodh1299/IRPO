import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Container } from "@/components/ui";
import { activities } from "@/lib/data";
import { activityImage } from "@/lib/icons";

// Reads URL params on request; allowed to block navigation.
export const instant = false;

export function generateStaticParams() {
  return activities.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/activities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: activities.find((a) => a.slug === slug)?.title ?? "Activity" };
}

export default async function ActivityPage({ params }: PageProps<"/activities/[slug]">) {
  const { slug } = await params;
  const a = activities.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = activities.filter((x) => x.slug !== slug).slice(0, 5);
  return (
    <>
      <PageHero image={activityImage[slug] ?? "/images/community.webp"} title={a.title} lead={a.line} />
      <Container className="py-14 sm:py-20 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <article className="max-w-[68ch] text-lg text-ink-2 space-y-5">
          <h2 className="font-display font-bold text-2xl text-maroon-700">What we do</h2>
          <p>Placeholder description. IRPO will describe how committees carry out this work: the programmes held, who they reach, and how people can take part or ask for help.</p>
        </article>
        <aside className="grid gap-6 self-start">
          <div className="rounded-md ring-1 ring-line p-5">
            <h2 className="font-display font-bold text-lg text-maroon-700">Other areas</h2>
            <ul className="mt-3 grid gap-2">{others.map((o) => <li key={o.slug}><Link href={`/activities/${o.slug}`} className="text-green-600 hover:underline">{o.title}</Link></li>)}</ul>
          </div>
        </aside>
      </Container>
    </>
  );
}
