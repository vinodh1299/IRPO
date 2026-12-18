"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { nav } from "@/lib/data";
import { Emblem } from "./ui";

const languages = [
  { code: "en", label: "English" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "hi", label: "हिन्दी" },
];

export function Header() {
  const path = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const setOpen = (fn: (v: boolean) => boolean) => setOpenOn(fn(open) ? path : null);
  const [lang, setLang] = useState("en");

  return (
    <header className="sticky top-0 z-40">
      {/* Utility bar */}
      <div className="hidden sm:block bg-maroon-900 text-maroon-100 text-[0.85rem]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-9 flex items-center justify-end gap-4">
          <div className="flex items-center gap-1" role="group" aria-label="Choose language">
            <Globe className="size-3.5 mr-1 text-maroon-300" aria-hidden />
            {languages.map((l) => (
              <button key={l.code} lang={l.code} onClick={() => setLang(l.code)} aria-pressed={lang === l.code} disabled={l.code !== "en"}
                className={`px-2 h-6 rounded transition-colors ${lang === l.code ? "bg-white/15 text-white font-semibold" : "text-maroon-300 cursor-not-allowed"}`}>
                {l.label}
              </button>
            ))}
            <span className="ml-1 text-[0.75rem] text-maroon-300">Kannada &amp; Hindi coming soon</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-maroon-700 border-b-2 border-gold-400">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-[4.75rem] flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="IRPO home">
            <Emblem className="size-14" badge />
            <span className="leading-none">
              <span className="block font-display font-extrabold text-[1.6rem] text-white">IRPO</span>
              <span className="hidden sm:block mt-1 text-[0.72rem] text-gold-300 font-medium max-w-[13rem] leading-tight">International Rights Protection Organization</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center ml-2 2xl:ml-4" aria-label="Main">
            {nav.map((n) => {
              const active = path === n.href || path.startsWith(n.href + "/");
              return (
                <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap px-2.5 2xl:px-3 py-2 text-[0.95rem] font-medium transition-colors ${active ? "text-white" : "text-maroon-100 hover:text-white"}`}>
                  {n.label}
                  {active && <span className="absolute left-2.5 right-2.5 -bottom-[1.1rem] h-[3px] bg-gold-400 rounded-full" />}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <Link href="/report" className="hidden sm:inline-flex h-10 items-center whitespace-nowrap px-4 rounded-md border-[1.5px] border-white/80 text-white font-display font-semibold hover:bg-white/10 transition-colors">
              Report<span className="xl:hidden 2xl:inline">&nbsp;a violation</span>
            </Link>
            <Link href="/membership" className="hidden sm:inline-flex h-10 items-center whitespace-nowrap px-4 rounded-md bg-gold-400 text-maroon-700 font-display font-semibold hover:bg-gold-300 transition-colors">
              Join IRPO
            </Link>
            <Link href="/report" className="sm:hidden inline-flex h-10 items-center rounded-md border-[1.5px] border-white/80 px-3.5 font-display font-semibold text-white">Report</Link>
            <button className="xl:hidden inline-grid place-items-center size-11 rounded-md text-white hover:bg-white/10"
              onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="xl:hidden bg-white border-b border-line shadow-[var(--shadow-lift)] max-h-[calc(100dvh-7.5rem)] overflow-y-auto" aria-label="Main">
          <div className="grid grid-cols-2 gap-2 p-4 sm:hidden">
            <Link href="/report" className="h-12 grid place-items-center rounded-md bg-maroon-700 text-white font-display font-semibold">Report a violation</Link>
            <Link href="/membership" className="h-12 grid place-items-center rounded-md bg-gold-400 text-maroon-700 font-display font-semibold">Join IRPO</Link>
          </div>
          <ul className="px-2 pb-2">
            {[...nav, { href: "/join", label: "Volunteer & partner" }, { href: "/donate", label: "Donate" }, { href: "/membership/verify", label: "Verify a member" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex items-center px-3 py-3 text-[1.05rem] rounded-md hover:bg-mist">{n.label}</Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-2 px-5 py-4 border-t border-line" role="group" aria-label="Choose language">
            {languages.map((l) => (
              <button key={l.code} lang={l.code} onClick={() => setLang(l.code)} aria-pressed={lang === l.code} disabled={l.code !== "en"}
                className={`px-3 h-9 rounded-md ring-1 ring-line ${lang === l.code ? "bg-maroon-700 text-white ring-maroon-700" : "text-ink-3 cursor-not-allowed"}`}>{l.label}</button>
            ))}
            <span className="w-full text-[0.85rem] text-ink-3">Kannada and Hindi coming soon.</span>
          </div>
        </nav>
      )}
    </header>
  );
}
