import { skillChapters } from "../data";
import SkillsBook from "../components/SkillsBook";
import { Eyebrow, PageHeader, Reveal } from "../components/ui";
import { spotlightMove } from "../lib/spotlight";

export default function SkillsPage() {
  const count = skillChapters.reduce((n, c) => n + c.items.length, 0);
  return (
    <>
      <PageHeader
        eyebrow={`Skills · ${skillChapters.length} chapters · ${count} entries`}
        plain="The Skills"
        italic="Book."
        intro="Everything I use to design, build and ship products, written up as a book. Open it on a big screen, or scan the full list below."
      />

      <section className="mx-auto hidden max-w-[1280px] px-5 pb-32 sm:px-10 md:block">
        <SkillsBook />
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-10">
        <Eyebrow className="mb-6">At a glance</Eyebrow>
        <h2 className="mb-12 font-display text-[clamp(40px,5vw,64px)] leading-none">
          The full <em className="text-accent">index</em>
        </h2>
        <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillChapters.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.06} y={20} className="bg-bg">
              <div onMouseMove={spotlightMove} className="spotlight h-full p-8 sm:p-10">
                <div className="mb-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[30px] italic leading-none">{c.title}</h3>
                  <span className="font-mono text-[11px] text-mute">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {c.items.map((s) => (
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
    </>
  );
}
