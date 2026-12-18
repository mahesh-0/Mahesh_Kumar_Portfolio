import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { profile } from "../data";
import { stopById, tourOrder, type DeskId } from "./three/deskStops";
import { ArrowIcon } from "./ui";

const DeskScene = lazy(() => import("./three/DeskScene"));
const ease = [0.16, 1, 0.3, 1] as const;

export default function DeskHero({ ready }: { ready: boolean }) {
  const navigate = useNavigate();
  const [focus, setFocus] = useState<DeskId>("overview");
  const [hovered, setHovered] = useState<DeskId | null>(null);
  const [lampOn, setLampOn] = useState(true);
  const [tour, setTour] = useState<number | null>(null);
  const leaving = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(leaving.current), []);

  /** Click on an object: fly to it, then open its page. */
  const select = useCallback(
    (id: DeskId) => {
      if (id === "lamp") return setLampOn((v) => !v);
      const stop = stopById[id];
      if (!stop) return;
      setTour(null);
      setFocus(id);
      window.clearTimeout(leaving.current);
      leaving.current = window.setTimeout(() => {
        if (stop.to) navigate(stop.to);
        else if (stop.href) {
          window.open(stop.href, "_blank", "noopener");
          setFocus("overview");
        }
      }, 1100);
    },
    [navigate],
  );

  const goTour = (i: number | null) => {
    setTour(i);
    setFocus(i === null ? "overview" : tourOrder[i]);
  };

  // Arrow keys / Escape while the tour is open.
  useEffect(() => {
    if (tour === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTour(Math.min(tour + 1, tourOrder.length - 1));
      if (e.key === "ArrowLeft") goTour(Math.max(tour - 1, 0));
      if (e.key === "Escape") goTour(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tour]);

  const step = tour === null ? null : stopById[tourOrder[tour]];
  const hoverLabel = hovered === "lamp" ? (lampOn ? "Lamp · click to switch off" : "Lamp · click to switch on") : hovered ? stopById[hovered]?.label : null;

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-bg" aria-label="Interactive desk">
      <Suspense
        fallback={
          <div className="absolute inset-0 flex items-center justify-center font-mono text-[12px] tracking-[0.2em] uppercase text-mute">
            Setting up the desk…
          </div>
        }
      >
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1.6, ease }}
        >
          <DeskScene focus={focus} hovered={hovered} lampOn={lampOn} onHover={setHovered} onSelect={select} />
        </motion.div>
      </Suspense>

      {/* Legibility gradients */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-bg via-bg/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg/80 to-transparent" />

      {/* Intro (hidden during the tour) */}
      <AnimatePresence>
        {tour === null && focus === "overview" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            exit={{ opacity: 0, y: 20, transition: { duration: 0.35 } }}
            transition={{ duration: 1.1, delay: 0.5, ease }}
            className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex max-w-[1280px] flex-col gap-8 px-5 pb-10 sm:px-10 sm:pb-14 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="pointer-events-auto max-w-[720px]">
              <p className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[12px] tracking-[0.2em] uppercase text-ink-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/40 px-3 py-1 tracking-normal normal-case backdrop-blur">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> Available for projects
                </span>
                {profile.role} · {profile.location}
              </p>
              <h1 className="font-display text-[clamp(44px,6.2vw,92px)] leading-[0.92] tracking-[-0.03em]">
                I build web &amp; mobile
                <br />
                products <em className="text-accent">that ship.</em>
              </h1>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => goTour(0)}
                  className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-7 text-[16px] font-semibold text-bg shadow-[0_10px_40px_rgba(212,255,79,0.25)] transition-transform hover:scale-[1.03]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
                  Take the tour
                </button>
                <a
                  href="#intro"
                  className="inline-flex min-h-14 items-center gap-2 rounded-full border border-white/15 bg-bg/30 px-7 text-[16px] backdrop-blur transition-colors hover:border-white/40"
                >
                  Skip to portfolio
                  <ArrowIcon className="rotate-90" size={16} />
                </a>
              </div>
            </div>
            <p className="hidden items-center gap-3 text-[13px] text-ink-2 lg:flex">
              <svg width="18" height="26" viewBox="0 0 18 26" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="1" y="1" width="16" height="24" rx="8" /><path d="M9 6v5" /></svg>
              Click anything on the desk
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover label */}
      <AnimatePresence>
        {hoverLabel && tour === null && (
          <motion.div
            key={hoverLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-bg/70 px-5 py-2.5 text-[14px] backdrop-blur-xl"
          >
            {hoverLabel}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tour card */}
      <AnimatePresence mode="wait">
        {step && tour !== null && (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
            transition={{ duration: 0.6, ease }}
            className="absolute inset-x-4 bottom-6 mx-auto max-w-[560px] rounded-[28px] border border-white/10 bg-[#111113]/85 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:bottom-10 sm:p-8"
            role="dialog"
            aria-label={`Tour step ${tour + 1} of ${tourOrder.length}: ${step.title}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-mute">
                {String(tour + 1).padStart(2, "0")} / {String(tourOrder.length).padStart(2, "0")} · {step.label}
              </span>
              <button onClick={() => goTour(null)} className="flex h-9 w-9 items-center justify-center rounded-full text-ink-2 hover:bg-white/10 hover:text-ink" aria-label="Close tour">
                ✕
              </button>
            </div>
            <div className="mb-5 flex gap-1">
              {tourOrder.map((_, i) => (
                <span key={i} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= tour ? "bg-accent" : "bg-white/10"}`} />
              ))}
            </div>
            <h2 className="font-display text-[clamp(32px,4vw,44px)] leading-[1]">{step.title}</h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{step.body}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                onClick={() => goTour(Math.max(tour - 1, 0))}
                disabled={tour === 0}
                className="min-h-11 rounded-full border border-white/15 px-5 text-[14px] disabled:opacity-30"
              >
                Back
              </button>
              {tour < tourOrder.length - 1 ? (
                <button onClick={() => goTour(tour + 1)} className="min-h-11 rounded-full bg-ink px-6 text-[14px] font-semibold text-bg">
                  Next
                </button>
              ) : (
                <button onClick={() => goTour(null)} className="min-h-11 rounded-full bg-ink px-6 text-[14px] font-semibold text-bg">
                  Finish tour
                </button>
              )}
              {step.cta && (
                <button onClick={() => select(step.id)} className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-[14px] text-accent">
                  {step.cta} <ArrowIcon size={14} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* While flying to an object after a click */}
      <AnimatePresence>
        {tour === null && focus !== "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-0 bottom-12 text-center font-mono text-[12px] tracking-[0.2em] uppercase text-ink-2"
          >
            Opening {stopById[focus]?.label.split("·")[1]?.trim()}…
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
