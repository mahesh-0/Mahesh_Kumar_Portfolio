import { process } from "../data";
import { Eyebrow, Reveal, SectionTitle } from "./ui";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-[1280px] px-5 pb-28 sm:px-10 sm:pb-36">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
        <div>
          <Eyebrow className="mb-6">Process</Eyebrow>
          <SectionTitle plain="How we'll" italic="work together" />
        </div>
        <Reveal className="max-w-[380px]">
          <p className="text-[17px] leading-[1.65] text-ink-2">
            Clear steps, weekly demos and no surprises. You see working software every week.
          </p>
        </Reveal>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((p, i) => (
          <li key={p.n}>
          <Reveal delay={i * 0.08} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-[24px] border border-line p-8 transition-colors duration-500 hover:bg-surface">
              <span className="text-outline font-display text-[96px] leading-none transition-colors duration-500 group-hover:text-accent">
                {p.n}
              </span>
              <h3 className="mt-8 text-[20px] font-medium">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{p.body}</p>
            </div>
          </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
