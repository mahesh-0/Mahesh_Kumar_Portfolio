import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Splits a line into words that rise up from a mask, one after another. */
export function SplitLine({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    // The visible wrapper watches the viewport; the clipped words would never register as "in view".
    <motion.span
      className={`inline-block ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 1.1, delay: delay + i * 0.06, ease }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[12px] tracking-[0.2em] uppercase text-mute ${className}`}>
      {children}
    </p>
  );
}

/** Section title: a plain line plus an italic serif line. */
export function SectionTitle({ plain, italic, accent = false }: { plain: string; italic: string; accent?: boolean }) {
  return (
    <h2 className="font-display text-[clamp(44px,6vw,80px)] leading-[0.95] tracking-[-0.02em]">
      <SplitLine text={plain} />
      <br />
      <SplitLine text={italic} delay={0.15} className={`italic ${accent ? "text-accent" : "text-mute"}`} />
    </h2>
  );
}

/** Link that drifts toward the cursor, Apple-store style. */
/** Link that drifts toward the cursor. Pass `to` for a page route, `href` for anything else. */
export function Magnetic({
  children,
  href,
  to,
  className = "",
  strength = 0.3,
  ...rest
}: {
  children: ReactNode;
  href?: string;
  to?: string;
  className?: string;
  strength?: number;
  target?: string;
  rel?: string;
  download?: boolean | string;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  const common = { ref, onMouseMove: onMove, onMouseLeave: reset, style: { x, y }, className, "data-cursor": "hover", ...rest };

  return to ? (
    <MotionLink to={to} {...common}>
      {children}
    </MotionLink>
  ) : (
    <motion.a href={href} {...common}>
      {children}
    </motion.a>
  );
}

/** Large page header used at the top of every inner page. */
export function PageHeader({ eyebrow, plain, italic, intro }: { eyebrow: string; plain: string; italic: string; intro?: string }) {
  return (
    <header className="mx-auto max-w-[1280px] px-5 pt-40 pb-16 sm:px-10 sm:pt-48 sm:pb-24">
      <Eyebrow className="mb-8">{eyebrow}</Eyebrow>
      <h1 className="font-display text-[clamp(64px,11vw,168px)] leading-[0.88] tracking-[-0.035em]">
        <SplitLine text={plain} />
        <SplitLine text={italic} delay={0.12} className="italic text-accent" />
      </h1>
      {intro && (
        <Reveal delay={0.3}>
          <p className="mt-10 max-w-[680px] text-[clamp(18px,1.7vw,22px)] leading-[1.6] text-ink-2">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return <li className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[13px] text-ink-2">{children}</li>;
}

export function ArrowIcon({ className = "", size = 18 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowUpRight({ className = "", size = 18 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ServiceIcon({ name }: { name: "phone" | "web" | "calendar" | "server" }) {
  const p = { width: 30, height: 30, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const;
  switch (name) {
    case "phone":
      return <svg {...p}><rect x="5" y="2" width="14" height="20" rx="3" /><path d="M11 18h2" /></svg>;
    case "web":
      return <svg {...p}><rect x="2" y="4" width="20" height="14" rx="2" /><path d="M8 21h8M12 18v3" /></svg>;
    case "calendar":
      return <svg {...p}><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></svg>;
    case "server":
      return <svg {...p}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>;
  }
}
