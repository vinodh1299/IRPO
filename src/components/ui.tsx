import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, Info, TriangleAlert, ShieldCheck } from "lucide-react";

/** IRPO logo. On dark grounds it sits on a light badge (brand rule: never directly on maroon). */
export function Emblem({ className = "size-12", badge = false }: { className?: string; badge?: boolean }) {
  const img = <img src="/images/irpo-logo.webp" alt="IRPO logo" className="size-full object-contain" />;
  if (!badge) return <span className={`inline-block shrink-0 ${className}`}>{img}</span>;
  return <span className={`inline-grid shrink-0 place-items-center rounded-full bg-white p-[4%] ring-1 ring-gold-300 ${className}`}>{img}</span>;
}

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type BtnTone = "maroon" | "gold" | "white" | "outline" | "ghost-light";
const btnTone: Record<BtnTone, string> = {
  maroon: "bg-maroon-700 text-white hover:bg-maroon-800 shadow-[0_1px_0_rgb(0_0_0/0.1)]",
  gold: "bg-gold-400 text-maroon-700 hover:bg-gold-300 shadow-[0_1px_0_rgb(0_0_0/0.1)]",
  white: "bg-white text-maroon-800 hover:bg-maroon-50",
  outline: "border-[1.5px] border-maroon-700 text-maroon-700 hover:bg-maroon-50",
  "ghost-light": "border-[1.5px] border-white/70 text-white hover:bg-white/10",
};

export function Button({
  href,
  tone = "maroon",
  size = "md",
  arrow = false,
  className = "",
  children,
  ...rest
}: { href?: string; tone?: BtnTone; size?: "sm" | "md" | "lg"; arrow?: boolean; className?: string; children: ReactNode } & Omit<ComponentProps<"button">, "className" | "children">) {
  const sz = { sm: "h-9 px-3.5 text-[0.92rem]", md: "h-11 px-5 text-[1rem]", lg: "h-14 px-7 text-[1.08rem]" }[size];
  const cls = `group inline-flex items-center justify-center gap-2 rounded-md font-display font-semibold tracking-[0.005em] transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none ${sz} ${btnTone[tone]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-[1.1em] transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2.2} />}
    </>
  );
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function PageHero({ title, lead, children, image }: { title: ReactNode; lead?: ReactNode; children?: ReactNode; image?: string }) {
  return (
    <section className="relative bg-maroon-800 text-white overflow-hidden">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 size-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon-900 via-maroon-900/85 to-maroon-900/40" />
        </>
      )}
      <Container className="relative py-14 sm:py-20">
        <h1 className="font-display font-extrabold text-[2.3rem] leading-[1.06] sm:text-[3.4rem] tracking-[-0.01em] max-w-4xl">{title}</h1>
        {lead && <p className="mt-5 max-w-[60ch] text-lg sm:text-xl text-maroon-100">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}

export function SectionHead({ title, lead, action, className = "", light = false }: { title: ReactNode; lead?: ReactNode; action?: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-4 mb-10 ${className}`}>
      <div className="max-w-3xl">
        <h2 className={`font-display font-extrabold text-[1.9rem] sm:text-[2.6rem] leading-[1.08] tracking-[-0.01em] ${light ? "text-white" : "text-maroon-700"}`}>{title}</h2>
        {lead && <p className={`mt-3 text-lg max-w-[62ch] ${light ? "text-maroon-100" : "text-ink-2"}`}>{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-1.5 font-display font-semibold ${light ? "text-gold-300" : "text-green-600"} hover:underline`}>
      {children}
      <ArrowRight className="size-[1.05em] transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
    </Link>
  );
}

export function Callout({ tone = "info", title, children }: { tone?: "info" | "alert" | "ok"; title: ReactNode; children?: ReactNode }) {
  const t = {
    info: { box: "bg-maroon-50 ring-maroon-200", icon: <Info className="size-5 text-maroon-700" /> },
    alert: { box: "bg-gold-50 ring-gold-300", icon: <TriangleAlert className="size-5 text-gold-600" /> },
    ok: { box: "bg-ok-50 ring-ok-200", icon: <ShieldCheck className="size-5 text-ok" /> },
  }[tone];
  return (
    <div className={`rounded-lg ring-1 ${t.box} p-4 sm:p-5 flex gap-3`}>
      <span className="mt-0.5 shrink-0">{t.icon}</span>
      <div>
        <p className="font-semibold text-ink leading-snug">{title}</p>
        {children && <div className="mt-1 text-ink-2 text-[0.97rem]">{children}</div>}
      </div>
    </div>
  );
}

export function SampleTag({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-mist text-ink-2 ring-1 ring-line px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.06em] ${className}`}>
      Sample
    </span>
  );
}

export function Pill({ children, tone = "maroon" }: { children: ReactNode; tone?: "maroon" | "gold" | "ok" | "grey" }) {
  const c = {
    maroon: "bg-maroon-50 text-maroon-700",
    gold: "bg-gold-50 text-gold-600",
    ok: "bg-ok-50 text-ok",
    grey: "bg-mist text-ink-2",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.78rem] font-semibold ${c}`}>{children}</span>;
}

/** Placeholder portrait: initials on a tinted square. Replaced by consented photos. */
export function Portrait({ name, className = "" }: { name: string; className?: string }) {
  const initials = name.replace(/^Dr\.?\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <div className={`grid place-items-center bg-white ring-2 ring-gold-400 text-maroon-700 font-display font-extrabold ${className}`} aria-hidden="true">
      <span className="text-[2.2em] leading-none">{initials || "?"}</span>
    </div>
  );
}
