import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data";
import { setScrollLocked } from "../lib/scroll";

const links = [
  { label: "Work", to: "/work" },
  { label: "Experience", to: "/experience" },
  { label: "Skills", to: "/skills" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the page changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400 && !open);
    setScrolled(y > 40);
  });

  useEffect(() => setScrollLocked(open), [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled || open ? "border border-white/[0.07] bg-[#0B0B0C]/70 shadow-[0_10px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl" : "border border-transparent"
          }`}
        >
          <Link to="/" className="group flex items-center gap-3" aria-label="Home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-[20px] italic text-bg transition-transform duration-500 group-hover:rotate-[-12deg]">
              M
            </span>
            <span className="hidden font-display text-[22px] leading-none tracking-tight sm:inline">
              {profile.name}
              <span className="text-accent">.</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-[14px] transition-colors ${isActive ? "text-ink" : "text-ink-2 hover:text-ink"}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.08]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{l.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-11 items-center rounded-full border border-white/15 px-5 text-[14px] text-ink transition-colors hover:border-white/40 lg:inline-flex"
            >
              Résumé
            </a>
            <Link
              to="/contact"
              className="hidden min-h-11 items-center gap-2.5 rounded-full bg-ink px-5 text-[14px] font-semibold text-bg transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              <span className="pulse-dot h-2 w-2 rounded-full bg-ok" />
              Hire me
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 md:hidden"
            >
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0B0C] px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {[{ label: "Home", to: "/" }, ...links].map((l, i) => (
                <motion.div key={l.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6 }}>
                  <NavLink to={l.to} end className={({ isActive }) => `font-display text-[52px] leading-[1.1] ${isActive ? "italic text-accent" : ""}`}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="flex flex-col gap-1 text-[14px] text-ink-2">
              <a href={profile.resume} target="_blank" rel="noreferrer" className="text-ink">Download résumé ↗</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span className="text-mute">{profile.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
