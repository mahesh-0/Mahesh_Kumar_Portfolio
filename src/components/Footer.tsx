import { Link, useLocation } from "react-router-dom";
import { profile } from "../data";
import { ArrowIcon, Magnetic, SplitLine } from "./ui";
import LocalTime from "./LocalTime";

export default function Footer() {
  const { pathname } = useLocation();
  const showCta = pathname !== "/contact";

  return (
    <footer className="relative mt-10 overflow-hidden">
      {showCta && (
        <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-10">
          <div className="flex flex-col gap-10 border-t border-line pt-20 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[12px] tracking-[0.2em] uppercase text-mute">Have a project in mind?</p>
              <h2 className="mt-6 font-display text-[clamp(56px,9vw,140px)] leading-[0.88] tracking-[-0.035em]">
                <SplitLine text="Let's work" />
                <br />
                <SplitLine text="together." delay={0.12} className="italic text-accent" />
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Magnetic
                to="/contact"
                className="group inline-flex min-h-16 items-center justify-center gap-3 rounded-full bg-accent px-9 text-[17px] font-semibold text-bg shadow-[0_10px_50px_rgba(212,255,79,0.25)]"
              >
                Start a project
                <ArrowIcon className="transition-transform duration-500 group-hover:translate-x-1" />
              </Magnetic>
              <Magnetic
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-16 items-center justify-center rounded-full border border-white/15 px-9 text-[17px] transition-colors hover:border-white/40"
              >
                Email me
              </Magnetic>
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-10 sm:px-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="max-w-[380px] text-[15px] leading-[1.7] text-ink-2">
            {profile.name} — software engineer in {profile.location}, building web and mobile products for companies and founders.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-[13px] text-ink-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-ok" /> Open to freelance and full-time roles
          </p>
        </div>
        <nav aria-label="Pages" className="flex flex-col gap-2.5 text-[15px]">
          <span className="mb-1 font-mono text-[11px] tracking-[0.2em] uppercase text-mute">Pages</span>
          {[["Home", "/"], ["Work", "/work"], ["Experience", "/experience"], ["Skills", "/skills"], ["Contact", "/contact"]].map(([l, to]) => (
            <Link key={to} to={to} className="w-fit text-ink-2 transition-colors hover:text-ink">{l}</Link>
          ))}
        </nav>
        <nav aria-label="Elsewhere" className="flex flex-col gap-2.5 text-[15px]">
          <span className="mb-1 font-mono text-[11px] tracking-[0.2em] uppercase text-mute">Elsewhere</span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="w-fit text-ink-2 hover:text-ink">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="w-fit text-ink-2 hover:text-ink">GitHub ↗</a>
          <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="w-fit text-ink-2 hover:text-ink">WhatsApp ↗</a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="w-fit text-ink-2 hover:text-ink">Résumé (PDF) ↗</a>
        </nav>
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-line px-5 pt-6 pb-10 text-[13px] text-mute sm:px-10">
        <span>© 2026 {profile.name} · Designed &amp; built by me</span>
        <span className="flex items-center gap-6">
          <span className="inline-flex items-center gap-2">
            <span className="text-ink-2">Bengaluru</span> <LocalTime />
          </span>
          <a href="#top" className="hover:text-ink">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}
