import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

function Word({ word, range, progress, accent }: { word: string; range: [number, number]; progress: MotionValue<number>; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className={accent ? "italic text-accent" : ""}>
      {word}{" "}
    </motion.span>
  );
}

/** A paragraph whose words light up one by one as it scrolls through the screen. Wrap words in *stars* to accent them. */
export default function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="font-display text-[clamp(34px,4.6vw,68px)] leading-[1.12] tracking-[-0.02em]">
      {words.map((w, i) => {
        const accent = w.startsWith("*");
        return (
          <Word
            key={i}
            word={w.replace(/\*/g, "")}
            accent={accent}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          />
        );
      })}
    </p>
  );
}
