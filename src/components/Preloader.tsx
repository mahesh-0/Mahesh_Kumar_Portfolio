import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { setScrollLocked } from "../lib/scroll";

/** Short intro: a counter to 100, then the curtain lifts. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    setScrollLocked(true);
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setScrollLocked(false);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col justify-between bg-[#0B0B0C] p-6 sm:p-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="flex justify-between font-mono text-[12px] tracking-[0.2em] uppercase text-mute">
        <span>Mahesh Kumar Nalluri</span>
        <span>Portfolio ©2026</span>
      </div>
      <div className="flex items-end justify-between">
        <span className="font-display text-[clamp(40px,6vw,72px)] italic text-ink">
          Web &amp; mobile apps<span className="text-accent">.</span>
        </span>
        <span className="font-display text-[clamp(72px,14vw,200px)] leading-[0.8] tabular-nums text-ink">
          {n}
        </span>
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] bg-accent" style={{ width: `${n}%` }} />
    </motion.div>
  );
}
