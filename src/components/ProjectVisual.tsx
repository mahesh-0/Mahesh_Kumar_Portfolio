import type { Project } from "../data";

/**
 * Coded product mockups for each project, so the work section looks finished
 * before real screenshots exist. Swap any of these for an <img> later.
 */
export default function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  if (kind === "health") return <HealthVisual />;
  if (kind === "esign") return <EsignVisual />;
  return <SimVisual />;
}

function Frame({ children, tint }: { children: React.ReactNode; tint: string }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[20px]"
      style={{ background: `radial-gradient(120% 90% at 80% 10%, ${tint}, #121214 60%)` }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

function HealthVisual() {
  return (
    <Frame tint="#3a4a12">
      {/* Dashboard window */}
      <div className="absolute top-[12%] left-[7%] w-[70%] rounded-xl border border-white/10 bg-[#F6F5F1] p-4 text-[#111] shadow-2xl transition-transform duration-700 group-hover:-translate-y-2">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-[10px] text-[#6A6862]">Hospital admin · Today</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Bookings", "Walk-ins", "Wallet"].map((k, i) => (
            <div key={k} className="rounded-lg bg-white p-2.5">
              <div className="text-[9px] text-[#6A6862]">{k}</div>
              <div className="mt-1 h-2.5 rounded bg-[#111]" style={{ width: `${70 - i * 15}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-20 items-end gap-1.5 rounded-lg bg-white p-2.5">
          {[40, 65, 50, 80, 60, 90, 72, 95, 70, 85].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 7 ? "#111" : "#E3E1DA" }} />
          ))}
        </div>
      </div>
      {/* Phone */}
      <div className="absolute right-[7%] bottom-[-8%] w-[26%] rounded-[22px] border-[5px] border-[#2a2a2e] bg-[#F6F5F1] p-2.5 shadow-2xl transition-transform duration-700 group-hover:-translate-y-4 group-hover:rotate-[-3deg]">
        <div className="font-display text-[14px] leading-tight text-[#111]">Token #12</div>
        <div className="mt-2 h-8 rounded-lg bg-[#111]" />
        <div className="mt-1.5 h-8 rounded-lg bg-white" />
        <div className="mt-1.5 h-8 rounded-lg bg-white" />
        <div className="mt-2 h-5 rounded-md bg-[#D4FF4F]" />
      </div>
    </Frame>
  );
}

function EsignVisual() {
  return (
    <Frame tint="#2a2a52">
      <div className="absolute top-[10%] left-1/2 w-[58%] -translate-x-1/2 rotate-[-2deg] rounded-md bg-white p-5 shadow-2xl transition-transform duration-700 group-hover:rotate-0">
        {[90, 75, 85, 60, 80, 45].map((w, i) => (
          <div key={i} className="mb-2 h-1.5 rounded bg-[#E3E1DA]" style={{ width: `${w}%` }} />
        ))}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="flex-1 rounded border-2 border-dashed border-[#7C9CFF] p-2">
            <svg viewBox="0 0 120 30" className="h-6 w-full" aria-hidden="true">
              <path d="M4 22c10-14 16-14 18 0s10-18 20-6 8 10 16 0 14-8 20 2 14 4 22-6" fill="none" stroke="#1a1a6e" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="rounded bg-[#7C9CFF] px-2 py-1 text-[9px] font-semibold text-white">Sign</div>
        </div>
      </div>
      <div className="absolute bottom-[10%] left-[8%] rounded-xl border border-white/10 bg-[#1a1a1f]/90 px-3 py-2 text-[11px] text-ink-2 backdrop-blur transition-transform duration-700 group-hover:-translate-y-2">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-ok" />Signer 2 of 3 · OTP verified
      </div>
    </Frame>
  );
}

function SimVisual() {
  const rows = [
    [0, 30, "#D4FF4F"], [30, 20, "#7C9CFF"], [50, 25, "#FF6B3D"], [75, 15, "#E8C77A"],
  ] as const;
  return (
    <Frame tint="#123a3a">
      <div className="absolute inset-x-[8%] top-[16%] rounded-xl border border-white/10 bg-[#141416] p-4">
        <div className="mb-3 flex justify-between font-mono text-[10px] text-mute">
          <span>Round Robin · q=4</span><span>▶ 1.0x</span>
        </div>
        <div className="flex h-8 overflow-hidden rounded-md">
          {rows.map(([, w, c], i) => (
            <span key={i} className="h-full transition-all duration-700 group-hover:brightness-110" style={{ width: `${w}%`, background: c }} />
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[9px] text-mute">
          {[0, 4, 8, 12, 16, 20].map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
      <svg viewBox="0 0 200 60" className="absolute inset-x-[8%] bottom-[12%] w-[84%]" aria-hidden="true">
        <polyline points="10,10 60,22 40,34 140,46 110,56 190,30" fill="none" stroke="#D4FF4F" strokeWidth="1.5" />
        {[[10, 10], [60, 22], [40, 34], [140, 46], [110, 56], [190, 30]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#0B0B0C" stroke="#D4FF4F" />
        ))}
      </svg>
    </Frame>
  );
}
