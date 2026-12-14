import { services } from "../data";
import { Eyebrow, Reveal, SectionTitle, ServiceIcon } from "./ui";
import { spotlightMove } from "../lib/spotlight";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1280px] px-5 py-28 sm:px-10 sm:py-36">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
        <div>
          <Eyebrow className="mb-6">Services</Eyebrow>
          <SectionTitle plain="What I can build" italic="for you" />
        </div>
        <Reveal className="max-w-[380px]">
          <p className="text-[17px] leading-[1.65] text-ink-2">
            One developer from design to deployment. You talk directly to the person writing the code,
            with no agency layers in between.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <article
              onMouseMove={spotlightMove}
              className="spotlight group flex h-full min-h-[340px] flex-col gap-5 rounded-[28px] border border-line bg-surface p-8 transition-colors duration-500 hover:border-white/15"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <ServiceIcon name={s.icon} />
                </span>
                <span className="font-mono text-[12px] text-mute">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-[22px] font-medium tracking-tight">{s.title}</h3>
              <p className="text-[15px] leading-[1.65] text-ink-2">{s.body}</p>
              <span className="mt-auto border-t border-line pt-5 font-mono text-[11px] tracking-[0.12em] uppercase text-mute">
                {s.tags}
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
