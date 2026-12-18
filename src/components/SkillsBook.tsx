import { useCallback, useEffect, useState, type ReactNode } from "react";
import { skillChapters } from "../data";

/**
 * A page-flipping book in CSS 3D. Each leaf has a front (right-hand page) and a
 * back (left-hand page of the next spread). `flipped` counts the turned leaves.
 */
const N = skillChapters.length;

function Paper({ side, children, n }: { side: "left" | "right"; children: ReactNode; n?: number }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col overflow-hidden bg-[#f1ebdd] p-[8%] text-[#1d1b17] ${
        side === "left" ? "rounded-l-[6px]" : "rounded-r-[6px]"
      }`}
      style={{
        backfaceVisibility: "hidden",
        transform: side === "left" ? "rotateY(180deg)" : undefined,
        backgroundImage:
          side === "left"
            ? "linear-gradient(to left, rgba(0,0,0,0.14), rgba(0,0,0,0) 12%)"
            : "linear-gradient(to right, rgba(0,0,0,0.16), rgba(0,0,0,0) 12%)",
      }}
    >
      {children}
      {n !== undefined && (
        <span className={`absolute bottom-[5%] font-mono text-[11px] text-[#8a8274] ${side === "left" ? "left-[8%]" : "right-[8%]"}`}>{n}</span>
      )}
    </div>
  );
}

function Cover() {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center rounded-r-[8px] border-l-4 border-[#0f1c14] bg-[#1d3326] p-[10%] text-center"
      style={{ backfaceVisibility: "hidden", boxShadow: "inset 0 0 60px rgba(0,0,0,0.4)" }}
    >
      <div className="absolute inset-[6%] border border-[#c9a96e]/70" />
      <div className="absolute inset-[7.5%] border border-[#c9a96e]/35" />
      <span className="font-body text-[12px] font-medium tracking-[0.35em] text-[#c9a96e]">THE</span>
      <span className="mt-2 font-display text-[clamp(56px,6vw,96px)] italic leading-[0.9] text-[#e8d5a8]">Skills</span>
      <span className="font-display text-[clamp(48px,5vw,80px)] leading-[0.9] text-[#e8d5a8]">Book</span>
      <span className="mt-10 font-body text-[11px] tracking-[0.3em] text-[#c9a96e]">VOL. I · M. K. NALLURI</span>
      <span className="absolute bottom-[12%] animate-pulse text-[12px] text-[#c9a96e]/80">Click to open</span>
    </div>
  );
}

function ChapterTitle({ i }: { i: number }) {
  const c = skillChapters[i];
  return (
    <Paper side="left" n={i * 2 + 3}>
      <span className="font-mono text-[11px] tracking-[0.25em] text-[#8a8274]">CHAPTER {String(i + 1).padStart(2, "0")}</span>
      <div className="my-auto">
        <span className="block font-display text-[clamp(84px,9vw,150px)] italic leading-none text-[#c9b48a]">{String(i + 1).padStart(2, "0")}</span>
        <h3 className="mt-4 font-display text-[clamp(40px,4vw,62px)] leading-[0.95]">{c.title}</h3>
        <p className="mt-4 font-display text-[20px] italic text-[#6b6356]">{c.note}</p>
      </div>
    </Paper>
  );
}

function ChapterItems({ i }: { i: number }) {
  const c = skillChapters[i];
  return (
    <Paper side="right" n={i * 2 + 4}>
      <span className="font-mono text-[11px] tracking-[0.25em] text-[#8a8274]">{c.title.toUpperCase()}</span>
      <ul className="mt-[8%] flex flex-col">
        {c.items.map((it, k) => (
          <li key={it} className="flex items-baseline gap-3 border-b border-dotted border-[#cfc5b0] py-[0.55em] text-[clamp(14px,1.25vw,17px)]">
            <span className="font-mono text-[11px] text-[#a39a88]">{String(k + 1).padStart(2, "0")}</span>
            <span className="font-medium">{it}</span>
          </li>
        ))}
      </ul>
    </Paper>
  );
}

export default function SkillsBook() {
  const total = N + 2; // leaves
  const [flipped, setFlipped] = useState(0);
  const next = useCallback(() => setFlipped((f) => Math.min(f + 1, total)), [total]);
  const prev = useCallback(() => setFlipped((f) => Math.max(f - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Leaf faces: [front (right page), back (left page of the next spread)]
  const leaves: [ReactNode, ReactNode][] = [
    [
      <Cover key="c" />,
      <Paper key="toc-l" side="left" n={1}>
        <span className="font-mono text-[11px] tracking-[0.25em] text-[#8a8274]">CONTENTS</span>
        <div className="my-auto">
          <h3 className="font-display text-[clamp(44px,4.4vw,68px)] italic leading-[0.95]">Everything I work with.</h3>
          <p className="mt-5 max-w-[90%] text-[15px] leading-[1.6] text-[#4d473d]">
            Ten chapters, from the languages I write every day to the AI engineering I'm learning now. Turn the page, or jump to a chapter.
          </p>
        </div>
      </Paper>,
    ],
    [
      <Paper key="toc-r" side="right" n={2}>
        <ol className="flex flex-col">
          {skillChapters.map((c, i) => (
            <li key={c.title}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(i + 2);
                }}
                className="flex w-full items-baseline gap-3 border-b border-dotted border-[#cfc5b0] py-[0.5em] text-left text-[clamp(14px,1.25vw,17px)] hover:text-[#5e7a12]"
              >
                <span className="font-mono text-[11px] text-[#a39a88]">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[1.25em] italic">{c.title}</span>
                <span className="ml-auto font-mono text-[11px] text-[#a39a88]">{i * 2 + 3}</span>
              </button>
            </li>
          ))}
        </ol>
      </Paper>,
      <ChapterTitle key="t0" i={0} />,
    ],
    ...skillChapters.map((_, i): [ReactNode, ReactNode] => [
      <ChapterItems key={`i${i}`} i={i} />,
      i < N - 1 ? (
        <ChapterTitle key={`t${i + 1}`} i={i + 1} />
      ) : (
        <div key="end" className="absolute inset-0 flex items-center justify-center rounded-l-[8px] bg-[#1d3326]" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <span className="font-display text-[40px] italic text-[#e8d5a8]">Fin.</span>
        </div>
      ),
    ]),
  ];

  // Closed at the front: shift right so the cover is centred. Closed at the back: shift left.
  const shift = flipped === 0 ? "translateX(-25%)" : flipped === total ? "translateX(25%)" : "translateX(0)";

  return (
    <div className="flex flex-col items-center gap-10">
      <div className="w-full overflow-hidden py-6" style={{ perspective: "2600px" }}>
        <div
          className="relative mx-auto transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            width: "min(100%, 1000px)",
            aspectRatio: "2 / 1.32",
            transformStyle: "preserve-3d",
            transform: `${shift} rotateX(8deg)`,
          }}
        >
          {/* Shadow under the book */}
          <div className="absolute -bottom-6 left-[6%] h-10 w-[88%] rounded-[50%] bg-black/60 blur-2xl" />
          {leaves.map(([front, back], i) => {
            const isFlipped = i < flipped;
            return (
              <div
                key={i}
                onClick={() => (isFlipped ? prev() : next())}
                className="absolute top-0 left-1/2 h-full w-1/2 cursor-pointer"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${isFlipped ? -180 : 0}deg) translateZ(${isFlipped ? -(i + 1) * 0.5 : (total - i) * 0.5}px)`,
                  transition: "transform 1.1s cubic-bezier(0.645, 0.045, 0.355, 1)",
                  zIndex: isFlipped ? i : total - i,
                }}
              >
                {front}
                {back}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button onClick={prev} disabled={flipped === 0} className="min-h-12 rounded-full border border-white/15 px-6 text-[14px] disabled:opacity-30">
          ← Previous
        </button>
        <span className="min-w-[150px] text-center font-mono text-[12px] tracking-[0.15em] uppercase text-mute">
          {flipped === 0 ? "Cover" : flipped === 1 ? "Contents" : flipped === total ? "The end" : `Chapter ${flipped - 1} of ${N}`}
        </span>
        <button onClick={next} disabled={flipped === total} className="min-h-12 rounded-full bg-ink px-6 text-[14px] font-semibold text-bg disabled:opacity-30">
          {flipped === 0 ? "Open the book" : "Next →"}
        </button>
      </div>
      <p className="text-[13px] text-mute">Tip: click a page or use ← → keys</p>
    </div>
  );
}
