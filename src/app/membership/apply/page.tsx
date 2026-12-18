import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { ApplyForm } from "./apply-form";

// Reads URL params on request; allowed to block navigation.
export const instant = false;

export const metadata: Metadata = { title: "Apply for membership" };

export default async function ApplyPage({ searchParams }: PageProps<"/membership/apply">) {
  const sp = await searchParams;
  const category = typeof sp.category === "string" ? sp.category : "";
  return (
    <Container className="py-12 sm:py-16 max-w-4xl">
      <h1 className="font-display font-extrabold text-[2.2rem] sm:text-[3rem] leading-[1.06] tracking-[-0.01em] text-maroon-700">Apply for membership</h1>
      <p className="mt-3 text-lg text-ink-2 max-w-[60ch]">We only ask for what we need. We do not ask for your Aadhaar number.</p>
      <div className="mt-10"><ApplyForm initialCategory={category} /></div>
    </Container>
  );
}
