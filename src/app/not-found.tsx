import { Container, Button } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32 max-w-2xl text-center">
      <p className="font-display font-extrabold text-7xl text-maroon-100 tnum">404</p>
      <h1 className="mt-2 font-display font-extrabold text-[2.2rem] leading-tight text-maroon-700">We couldn&rsquo;t find that page</h1>
      <p className="mt-3 text-lg text-ink-2">It may have moved. If you came to report a violation, the form is one click away.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/report" arrow>Report a violation</Button><Button href="/" tone="outline">Go to home</Button></div>
    </Container>
  );
}
