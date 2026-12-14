import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

type Mode = "default" | "hover" | "view";

/** Dot + ring cursor. Grows over links; shows "View" over case-study cards. Hidden on touch screens. */
export default function CustomCursor() {
  const [enabled] = useState(() => window.matchMedia("(pointer: fine)").matches);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);

  const x = useSpring(0, { stiffness: 900, damping: 40 });
  const y = useSpring(0, { stiffness: 900, damping: 40 });
  const rx = useSpring(0, { stiffness: 220, damping: 24 });
  const ry = useSpring(0, { stiffness: 220, damping: 24 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("cursor-none");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      rx.set(e.clientX);
      ry.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement;
      if (t.closest('[data-cursor="view"]')) setMode("view");
      else if (t.closest("a, button, input, textarea, [data-cursor='hover']")) setMode("hover");
      else setMode("default");
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("cursor-none");
    };
  }, [enabled, x, y, rx, ry]);

  if (!enabled) return null;

  const size = mode === "view" ? 96 : mode === "hover" ? 56 : 36;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: "-50%", translateY: "-50%", opacity: visible && mode !== "view" ? 1 : 0 }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9997] flex items-center justify-center rounded-full font-mono text-[11px] font-medium tracking-[0.15em] uppercase"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
        animate={{
          width: size,
          height: size,
          backgroundColor: mode === "view" ? "#d4ff4f" : "rgba(212,255,79,0)",
          borderColor: mode === "view" ? "rgba(212,255,79,0)" : "rgba(212,255,79,0.45)",
          borderWidth: 1,
          color: "#0b0b0c",
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {mode === "view" && "View"}
      </motion.div>
    </>
  );
}
