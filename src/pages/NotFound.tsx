import { Magnetic } from "../components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[90vh] max-w-[1280px] flex-col items-start justify-center gap-8 px-5 sm:px-10">
      <p className="font-mono text-[12px] tracking-[0.2em] uppercase text-mute">Error 404</p>
      <h1 className="font-display text-[clamp(64px,12vw,180px)] leading-[0.88] tracking-[-0.035em]">
        Lost the <em className="text-accent">page.</em>
      </h1>
      <p className="max-w-[460px] text-[18px] leading-[1.6] text-ink-2">This page doesn't exist, or it moved. The desk is still where you left it.</p>
      <Magnetic to="/" className="inline-flex min-h-14 items-center rounded-full bg-accent px-8 text-[16px] font-semibold text-bg">
        Back to the desk
      </Magnetic>
    </section>
  );
}
