import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { projects, type Project } from "../data";
import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight, Eyebrow, Reveal, SectionTitle } from "./ui";

/** Card that tilts in 3D toward the pointer. */
function TiltCard({ project, featured }: { project: Project; featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 150, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 150, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const href = project.caseStudy ? `#/work/${project.slug}` : undefined;
  const Wrapper = href ? "a" : "div";

  return (
    <div style={{ perspective: 1400 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="h-full"
      >
        <Wrapper
          {...(href ? { href, "data-cursor": "view" } : {})}
          className={`group flex h-full flex-col gap-8 rounded-[32px] border border-line bg-surface p-5 transition-colors duration-500 hover:border-white/15 sm:p-7 ${
            featured ? "lg:flex-row lg:items-center" : ""
          }`}
        >
          <div className={`aspect-[16/10] w-full shrink-0 ${featured ? "lg:w-[58%]" : ""}`}>
            <ProjectVisual kind={project.visual} />
          </div>
          <div className="flex flex-1 flex-col gap-4 px-1 pb-2">
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-mute">
              {project.index} · {project.kicker}
            </span>
            <h3 className={`font-display leading-[1] tracking-tight ${featured ? "text-[clamp(40px,4.5vw,60px)]" : "text-[clamp(32px,3vw,42px)]"}`}>
              {project.title}
            </h3>
            <p className="text-[16px] leading-[1.65] text-ink-2">{project.summary}</p>
            <ul className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-ink-2">
                  {t}
                </li>
              ))}
            </ul>
            {href && (
              <span className="mt-3 inline-flex items-center gap-2 text-[15px] text-accent">
                Read case study
                <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            )}
          </div>
        </Wrapper>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-5 pb-28 sm:px-10 sm:pb-36">
      <div className="mb-16">
        <Eyebrow className="mb-6">Selected work</Eyebrow>
        <SectionTitle plain="Products I've" italic="shipped" accent />
      </div>
      <div className="flex flex-col gap-6">
        <Reveal>
          <TiltCard project={featured} featured />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <TiltCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
