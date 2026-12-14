import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1280px] overflow-hidden px-5 pt-10 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-[13px] text-mute">
        <span>© 2026 {profile.name}</span>
        <nav aria-label="Footer" className="flex gap-6">
          <a href={`mailto:${profile.email}`} className="hover:text-ink">Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">LinkedIn</a>
          <a href="#top" className="hover:text-ink">Back to top ↑</a>
        </nav>
      </div>
      <p
        aria-hidden="true"
        className="mt-6 -mb-[0.22em] select-none text-center font-display text-[clamp(80px,19vw,280px)] leading-none tracking-[-0.04em] text-white/[0.04]"
      >
        Nalluri<span className="text-accent/30">.</span>
      </p>
    </footer>
  );
}
