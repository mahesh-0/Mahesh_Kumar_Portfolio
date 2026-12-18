import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll } from "motion/react";
import { education, experience, profile, projects } from "../data";
import { ArrowUpRight, Chip, Eyebrow, Magnetic, PageHeader, Reveal } from "../components/ui";

function Role({ e, i }: { e: (typeof experience)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const project = projects.find((p) => p.slug === e.project);

  return (
    <div ref={ref} className="grid gap-10 border-t border-line py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[12px] tracking-[0.15em] uppercase text-mute">{e.when}</span>
          {i === 0 && <span className="rounded-full bg-accent/10 px-3 py-1 text-[12px] text-accent">Current</span>}
        </div>
        <h2 className="mt-5 font-display text-[clamp(48px,5.5vw,84px)] leading-[0.9] tracking-[-0.03em]">{e.org}</h2>
        <p className="mt-3 text-[18px] text-ink-2">{e.role}</p>
        <ul className="mt-8 flex flex-wrap gap-1.5">
          {e.tech.map((t) => <Chip key={t}>{t}</Chip>)}
        </ul>
        {project && (
          <Link
            to={`/work/${project.slug}`}
            className="group mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[15px] transition-colors hover:border-accent hover:text-accent"
          >
            Case study: {project.title} {project.titleItalic}
            <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        )}
      </div>

      <ol className="relative pl-10">
        <span className="absolute top-2 bottom-2 left-[5px] w-px bg-line" aria-hidden="true" />
        <motion.span
          aria-hidden="true"
          className="absolute top-2 left-[5px] h-[calc(100%-16px)] w-px origin-top bg-accent"
          style={{ scaleY: scrollYProgress }}
        />
        {e.points.map((pt, j) => (
          <li key={j} className="relative pb-9 last:pb-0">
            <span className="absolute top-[9px] -left-10 h-[11px] w-[11px] rounded-full border-2 border-accent bg-bg" aria-hidden="true" />
            <Reveal y={20} delay={0.04 * j}>
              <p className="text-[17px] leading-[1.7] text-ink-2">{pt}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience · 2024 — now"
        plain="Where I've"
        italic="worked."
        intro={profile.summary}
      />

      <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-10">
        {experience.map((e, i) => <Role key={e.org} e={e} i={i} />)}
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-16">
          <div>
            <Eyebrow className="mb-6">Education</Eyebrow>
            <h2 className="font-display text-[clamp(44px,5vw,72px)] leading-none">
              Where I <em className="text-mute">learned</em>
            </h2>
          </div>
          <Magnetic
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-7 text-[15px] font-semibold text-bg"
          >
            Download résumé (PDF) <ArrowUpRight size={16} />
          </Magnetic>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {education.map((ed, i) => (
            <Reveal key={ed.title} delay={i * 0.08}>
              <div className="flex h-full flex-col gap-4 rounded-[24px] border border-line bg-surface p-8">
                <span className="font-mono text-[12px] tracking-[0.15em] uppercase text-mute">{ed.when}</span>
                <h3 className="text-[21px] font-medium leading-snug">{ed.title}</h3>
                <p className="text-[15px] text-ink-2">{ed.place}</p>
                <p className="mt-auto font-display text-[40px] leading-none text-accent">{ed.score}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
