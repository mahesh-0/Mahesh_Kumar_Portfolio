import { skillGroups } from "../data";
import { Eyebrow, Reveal, SectionTitle } from "./ui";
import { spotlightMove } from "../lib/spotlight";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1280px] px-5 pb-28 sm:px-10 sm:pb-36">
      <div className="mb-16">
        <Eyebrow className="mb-6">Toolkit</Eyebrow>
        <SectionTitle plain="The stack behind" italic="every build" accent />
      </div>
      <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.08} y={20} className="bg-bg">
            <div onMouseMove={spotlightMove} className="spotlight h-full p-8 sm:p-10">
              <h3 className="mb-6 flex items-baseline justify-between">
                <span className="font-display text-[30px] italic">{g.title}</span>
                <span className="font-mono text-[11px] text-mute">{String(g.items.length).padStart(2, "0")}</span>
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[13px] text-ink-2 transition-colors hover:border-accent/50 hover:text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
