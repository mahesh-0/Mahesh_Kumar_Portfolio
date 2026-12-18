import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { Link } from "react-router-dom";
import { projects } from "../data";
import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight } from "./ui";

/**
 * Agency-style list of projects. On desktop a preview card follows the cursor;
 * on touch screens each row shows its own preview.
 */
export default function ProjectList() {
  const [active, setActive] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="border-t border-line">
        {projects.map((p, i) => (
          <li key={p.slug} onMouseEnter={() => setActive(i)} className="border-b border-line">
            <Link
              to={`/work/${p.slug}`}
              data-cursor="view"
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-6 gap-y-4 py-8 sm:py-10 md:grid-cols-[64px_minmax(0,2fr)_minmax(0,1fr)_auto]"
            >
              <span className="font-mono text-[13px] text-mute">{p.index}</span>
              <span className="font-display text-[clamp(38px,4.8vw,72px)] leading-[0.95] tracking-[-0.02em] transition-transform duration-700 ease-out group-hover:translate-x-4 md:whitespace-nowrap">
                {p.title} <em className="text-ink-2 transition-colors duration-500 group-hover:text-accent">{p.titleItalic}</em>
              </span>
              <span className="col-span-3 row-start-2 text-[15px] text-ink-2 md:col-span-1 md:row-start-auto">
                {p.kicker} · {p.platforms}
                <span className="block text-mute">{p.year}</span>
              </span>
              <span className="col-start-3 row-start-1 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg md:col-start-auto md:row-start-auto">
                <ArrowUpRight />
              </span>
              <div className="group col-span-3 aspect-[16/10] overflow-hidden rounded-[20px] md:hidden">
                <ProjectVisual kind={p.visual} />
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* Floating preview (desktop). Portalled to <body> so page transforms can't offset it. */}
      {createPortal(
      <motion.div
        aria-hidden="true"
        style={{ x, y, translateX: "-50%", translateY: "-60%" }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[420px] md:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="group aspect-[16/10] overflow-hidden rounded-[22px] shadow-[0_40px_100px_rgba(0,0,0,0.7)]"
            >
              <ProjectVisual kind={projects[active].visual} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>,
      document.body,
      )}
    </div>
  );
}
