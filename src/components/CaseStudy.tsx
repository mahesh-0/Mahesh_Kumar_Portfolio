import { caseStudy, projects } from "../data";
import ProjectVisual from "./ProjectVisual";
import { ArrowIcon, Eyebrow, Magnetic, Reveal, SplitLine } from "./ui";

export default function CaseStudy({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug && p.caseStudy);

  if (!project) {
    return (
      <section className="mx-auto flex min-h-[80vh] max-w-[1280px] flex-col items-start justify-center gap-6 px-5 sm:px-10">
        <h1 className="font-display text-[64px]">Case study not found</h1>
        <a href="#work" className="text-accent">← Back to work</a>
      </section>
    );
  }

  return (
    <article>
      <section className="mx-auto max-w-[1280px] px-5 pt-36 pb-14 sm:px-10">
        <a href="#work" className="mb-12 inline-flex min-h-11 items-center gap-2 text-[14px] text-ink-2 hover:text-ink">
          <ArrowIcon className="rotate-180" size={16} /> All work
        </a>
        <Eyebrow className="mb-6">Case study · {project.kicker}</Eyebrow>
        <h1 className="font-display text-[clamp(64px,10vw,150px)] leading-[0.9] tracking-[-0.03em]">
          <SplitLine text="Bridgely" />
          <SplitLine text="One" delay={0.1} className="italic text-accent" />
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-[760px] text-[clamp(18px,1.8vw,22px)] leading-[1.55] text-ink-2">
            A multi-tenant platform that lets hospitals take bookings online, run walk-in token queues and bill
            patients from a prepaid wallet, on web, iOS and Android.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-4">
            {caseStudy.meta.map((m) => (
              <div key={m.k} className="bg-bg p-6">
                <dt className="font-mono text-[11px] tracking-[0.15em] uppercase text-mute">{m.k}</dt>
                <dd className="mt-2 text-[16px]">{m.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-28 sm:px-10">
        <Reveal>
          <div className="group aspect-[16/9] w-full">
            <ProjectVisual kind="health" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-28 sm:px-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-[clamp(40px,4.5vw,60px)] leading-none">
          The <em className="text-mute">problem</em>
        </h2>
        <Reveal>
          <p className="text-[clamp(18px,1.6vw,21px)] leading-[1.7] text-ink-2">{caseStudy.problem}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-28 sm:px-10">
        <h2 className="mb-12 font-display text-[clamp(40px,4.5vw,60px)] leading-none">
          What I <em className="text-accent">built</em>
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {caseStudy.built.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-[24px] border border-line bg-surface p-8">
                <span className="font-mono text-[11px] text-mute">0{i + 1}</span>
                <h3 className="mt-6 text-[21px] font-medium">{b.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-28 sm:px-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-[clamp(40px,4.5vw,60px)] leading-none">
          Tech <em className="text-mute">stack</em>
        </h2>
        <ul className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-white/10 px-4 py-2 text-[15px] text-ink-2">{t}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-28 sm:px-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-[clamp(40px,4.5vw,60px)] leading-none">
          The <em className="text-accent">outcome</em>
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {caseStudy.outcomes.map((o) => (
            <div key={o.k} className="rounded-[20px] border border-line p-7">
              <div className="font-display text-[56px] leading-none">{o.v}</div>
              <div className="mt-3 text-[14px] text-mute">{o.k}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-3 pb-20 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[40px] bg-accent p-10 text-bg sm:p-16">
          <h2 className="font-display text-[clamp(40px,5vw,72px)] leading-[0.95]">
            Need something <em>like this?</em>
          </h2>
          <Magnetic
            href="#contact"
            className="inline-flex min-h-16 items-center gap-3 rounded-full bg-bg px-8 text-[16px] font-semibold text-accent"
          >
            Start a project <ArrowIcon />
          </Magnetic>
        </div>
      </section>
    </article>
  );
}
