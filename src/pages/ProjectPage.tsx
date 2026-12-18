import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projects } from "../data";
import ProjectVisual from "../components/ProjectVisual";
import { ArrowIcon, ArrowUpRight, Chip, Eyebrow, Magnetic, Reveal, SplitLine } from "../components/ui";
import NotFound from "./NotFound";

export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.88, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.5], [48, 28]);

  if (index === -1) return <NotFound />;
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="mx-auto max-w-[1280px] px-5 pt-36 pb-14 sm:px-10 sm:pt-44">
        <Link to="/work" className="mb-12 inline-flex min-h-11 items-center gap-2 text-[14px] text-ink-2 hover:text-ink">
          <ArrowIcon className="rotate-180" size={16} /> All work
        </Link>
        <Eyebrow className="mb-6">
          Case study {p.index} · {p.kicker}
        </Eyebrow>
        <h1 className="font-display text-[clamp(64px,11vw,170px)] leading-[0.88] tracking-[-0.035em]">
          <SplitLine text={p.title} />
          <span style={{ color: p.accent }}>
            <SplitLine text={p.titleItalic} delay={0.1} className="italic" />
          </span>
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-10 max-w-[760px] text-[clamp(18px,1.8vw,23px)] leading-[1.55] text-ink-2">{p.summary}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-4">
            {[
              ["Role", p.role],
              ["Timeline", p.year],
              ["Platforms", p.platforms],
              ["Stack", `${p.tech.length} technologies`],
            ].map(([k, v]) => (
              <div key={k} className="bg-bg p-6">
                <dt className="font-mono text-[11px] tracking-[0.15em] uppercase text-mute">{k}</dt>
                <dd className="mt-2 text-[16px]">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </header>

      <div ref={heroRef} className="mx-auto max-w-[1280px] px-5 pb-32 sm:px-10">
        <motion.div style={{ scale, borderRadius: radius }} className="group aspect-[16/9] w-full overflow-hidden">
          <ProjectVisual kind={p.visual} />
        </motion.div>
      </div>

      <section className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-32 sm:px-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-[clamp(40px,4.5vw,64px)] leading-none">
          The <em className="text-mute">brief</em>
        </h2>
        <Reveal>
          <p className="font-display text-[clamp(26px,2.8vw,40px)] leading-[1.25] text-ink">{p.brief}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-32 sm:px-10">
        <h2 className="mb-14 font-display text-[clamp(40px,4.5vw,64px)] leading-none">
          What I <em style={{ color: p.accent }}>built</em>
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {p.built.map((b, i) => (
            <li key={b.title} className="bg-bg">
              <Reveal delay={(i % 3) * 0.08} y={20} className="h-full">
                <div className="h-full p-8 sm:p-10">
                  <span className="font-display text-[48px] italic leading-none" style={{ color: p.accent }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-[21px] font-medium">{b.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-2">{b.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-32 sm:px-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {p.highlights.map((h, i) => (
            <Reveal key={h.k} delay={i * 0.08}>
              <div className="rounded-[24px] border border-line p-8">
                <div className="font-display text-[clamp(48px,5vw,72px)] leading-none">{h.v}</div>
                <div className="mt-4 text-[15px] text-ink-2">{h.k}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-32 sm:px-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-[clamp(40px,4.5vw,64px)] leading-none">
          Tech <em className="text-mute">stack</em>
        </h2>
        <div>
          <ul className="flex flex-wrap gap-2">
            {p.tech.map((t) => <Chip key={t}>{t}</Chip>)}
          </ul>
          {p.link && (
            <Magnetic
              href={p.link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-7 text-[15px] font-semibold text-bg"
            >
              {p.link.label} <ArrowUpRight size={16} />
            </Magnetic>
          )}
        </div>
      </section>

      {/* Next project */}
      <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-10">
        <Link to={`/work/${next.slug}`} data-cursor="view" className="group block border-t border-line pt-12">
          <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-mute">Next case study</span>
          <div className="mt-6 flex items-end justify-between gap-6">
            <span className="font-display text-[clamp(56px,9vw,140px)] leading-[0.9] tracking-[-0.03em] transition-transform duration-700 group-hover:translate-x-4">
              {next.title} <em style={{ color: next.accent }}>{next.titleItalic}</em>
            </span>
            <span className="mb-4 hidden h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-bg sm:flex">
              <ArrowUpRight size={26} />
            </span>
          </div>
        </Link>
      </section>
    </article>
  );
}
