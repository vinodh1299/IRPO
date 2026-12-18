import { Emblem } from "./ui";

/** Membership ID card (sample rendering). The QR is a decorative placeholder pattern. */
export function IdCard({ name, id, category, validTo, place }: { name: string; id: string; category: string; validTo: string; place: string }) {
  const cells = Array.from({ length: 81 }, (_, i) => ((i * 7919 + id.length * 31) % 11) % 3 === 0);
  return (
    <div className="relative w-full max-w-[26rem] aspect-[1.586] overflow-hidden rounded-lg bg-cream text-ink ring-[3px] ring-gold-400 ring-inset shadow-[var(--shadow-lift)]">
      <div className="absolute inset-x-0 top-0 h-[4.25rem] bg-maroon-700" />
      <div className="absolute inset-x-[3px] bottom-[3px] h-1.5 bg-green-500" />
      <div className="relative flex h-full flex-col p-5">
        <div className="flex items-center gap-2.5">
          <Emblem className="size-14" badge />
          <div className="leading-tight">
            <p className="font-display font-extrabold text-lg text-white">IRPO</p>
            <p className="text-[0.66rem] text-gold-300">International Rights Protection Organization · Member</p>
          </div>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-display font-bold text-xl leading-tight truncate text-maroon-700">{name}</p>
            <p className="text-[0.8rem] text-ink-3">{category} · {place}</p>
            <p className="mt-2 font-display font-extrabold tracking-[0.06em] tnum text-gold-600">{id}</p>
            <p className="text-[0.72rem] text-ink-3">Valid to {validTo}</p>
          </div>
          <div className="grid shrink-0 grid-cols-9 gap-px rounded-md bg-white ring-1 ring-line p-1.5 size-20" aria-label="QR code (sample)">
            {cells.map((on, i) => <span key={i} className={on ? "bg-maroon-900" : "bg-white"} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
