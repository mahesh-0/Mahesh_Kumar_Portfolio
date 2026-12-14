import { stack } from "../data";

export default function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-7" aria-label="Technologies I use">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-bg to-transparent" />
      <ul className="marquee-track flex w-max items-center gap-14">
        {items.map((t, i) => (
          <li key={i} aria-hidden={i >= stack.length} className="flex items-center gap-14 whitespace-nowrap">
            <span className="font-display text-[clamp(28px,3vw,40px)] italic text-ink-2 transition-colors hover:text-accent">
              {t}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-accent/70" />
          </li>
        ))}
      </ul>
    </div>
  );
}
