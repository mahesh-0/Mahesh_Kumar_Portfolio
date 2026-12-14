import { lazy, Suspense, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile, stats } from "../data";
import { ArrowIcon, Magnetic } from "./ui";

const HeroScene = lazy(() => import("./three/HeroScene"));
const ease = [0.16, 1, 0.3, 1] as const;

function Line({ children, delay, ready }: { children: React.ReactNode; delay: number; ready: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={ready ? { y: 0 } : undefined}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, delay: d, ease },
  });

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* Soft light behind the scene */}
      <div className="pointer-events-none absolute top-[10%] right-[-10%] h-[700px] w-[700px] rounded-full bg-accent/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,#0B0B0C_70%)]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1280px] items-center gap-6 px-5 pt-28 pb-16 sm:px-10 lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ y: textY }} className="relative z-10">
          <motion.div {...fade(0.1)} className="mb-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[12px] text-ink-2 backdrop-blur">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> Taking new projects
            </span>
            <span className="hidden font-mono text-[12px] tracking-[0.2em] uppercase text-mute sm:inline">
              {profile.role} · {profile.location}
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(52px,6.6vw,104px)] leading-[0.92] tracking-[-0.03em]">
            <Line ready={ready} delay={0.15}>Web &amp; mobile apps,</Line>
            <Line ready={ready} delay={0.28}>
              <em className="text-accent">built to ship.</em>
            </Line>
          </h1>

          <motion.p {...fade(0.55)} className="mt-8 max-w-[520px] text-[18px] leading-[1.65] text-ink-2 sm:text-[19px]">
            I'm {profile.name}. I design and build production SaaS, booking systems and iOS &amp; Android
            apps, from the first screen to the Play Store listing.
          </motion.p>

          <motion.div {...fade(0.7)} className="mt-10 flex flex-wrap gap-3">
            <Magnetic
              href="#contact"
              className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-7 text-[16px] font-semibold text-bg shadow-[0_10px_40px_rgba(212,255,79,0.25)]"
            >
              Start a project
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bg text-accent transition-transform duration-500 group-hover:rotate-[-45deg]">
                <ArrowIcon size={14} />
              </span>
            </Magnetic>
            <Magnetic
              href="#work"
              className="inline-flex min-h-14 items-center rounded-full border border-white/15 px-7 text-[16px] transition-colors hover:border-white/40"
            >
              See my work
            </Magnetic>
          </motion.div>

          <motion.dl {...fade(0.85)} className="mt-14 grid max-w-[600px] grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[clamp(24px,3vw,40px)] leading-none">{s.value}</dd>
                <dd className="mt-2 text-[13px] leading-snug text-mute">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          style={{ y: sceneY, opacity: sceneOpacity }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={ready ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1.6, delay: 0.3, ease }}
          className="relative h-[520px] sm:h-[620px] lg:-mr-[8vw] lg:h-[720px]"
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </motion.div>
      </div>

      <motion.a
        href="#services"
        {...fade(1.1)}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[11px] tracking-[0.25em] uppercase text-mute lg:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-accent"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
