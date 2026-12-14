import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { experience } from "../data";
import { Eyebrow, Reveal, SectionTitle } from "./ui";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <section id="experience" className="mx-auto grid max-w-[1280px] gap-16 px-5 pb-28 sm:px-10 sm:pb-36 lg:grid-cols-[1fr_2fr]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Eyebrow className="mb-6">Experience</Eyebrow>
        <SectionTitle plain="Where I've" italic="built things" />
      </div>

      <ol ref={ref} className="relative">
        {/* Progress line that fills as you scroll */}
        <span className="absolute top-0 bottom-0 left-[7px] w-px bg-line" aria-hidden="true" />
        <motion.span
          className="absolute top-0 left-[7px] w-px origin-top bg-accent"
          style={{ scaleY: scrollYProgress, height: "100%" }}
          aria-hidden="true"
        />
        {experience.map((e, i) => (
          <li key={e.org + e.role} className="relative pb-14 pl-12 last:pb-0">
            <span
              className={`absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border-2 ${
                i === 0 ? "border-accent bg-accent shadow-[0_0_20px_rgba(212,255,79,0.6)]" : "border-[#3a3a40] bg-bg"
              }`}
              aria-hidden="true"
            />
            <Reveal>
              <span className="font-mono text-[12px] tracking-[0.15em] uppercase text-mute">{e.when}</span>
              <h3 className="mt-3 text-[clamp(22px,2.4vw,28px)] font-medium tracking-tight">
                {e.role} <span className="font-display italic text-ink-2">at</span> {e.org}
              </h3>
              <p className="mt-3 max-w-[640px] text-[16px] leading-[1.7] text-ink-2">{e.body}</p>
              {e.tech && <p className="mt-4 font-mono text-[12px] leading-relaxed text-mute">{e.tech}</p>}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
