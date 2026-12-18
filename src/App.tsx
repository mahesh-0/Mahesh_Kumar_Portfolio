import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import GrainOverlay from "./components/GrainOverlay";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";
import { initSmoothScroll, scrollToId } from "./lib/scroll";

const Work = lazy(() => import("./pages/Work"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const titles: Record<string, string> = {
  "/": "Mahesh Kumar Nalluri — Software Engineer",
  "/work": "Work — Mahesh Kumar Nalluri",
  "/experience": "Experience — Mahesh Kumar Nalluri",
  "/skills": "Skills — Mahesh Kumar Nalluri",
  "/contact": "Contact — Mahesh Kumar Nalluri",
};

const ease = [0.76, 0, 0.24, 1] as const;

/** Each page slides in under a curtain that lifts away; on leave the curtain drops back down. */
function Page({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] bg-[#141416]"
        initial={{ scaleY: 1, originY: 0 }}
        animate={{ scaleY: 0, originY: 0, transition: { duration: 0.75, ease, delay: 0.05 } }}
        exit={{ scaleY: 1, originY: 1, transition: { duration: 0.55, ease } }}
      />
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 } }}
        exit={{ opacity: 0, y: -30, transition: { duration: 0.4 } }}
      >
        {children}
      </motion.div>
    </>
  );
}

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    document.title = location.pathname.startsWith("/work/")
      ? `Case study — Mahesh Kumar Nalluri`
      : (titles[location.pathname] ?? titles["/"]);
  }, [location.pathname]);

  // In-page anchors (#services) scroll smoothly.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as HTMLElement).closest("a")?.getAttribute("href");
      if (!href || !href.startsWith("#") || href.length < 2) return;
      e.preventDefault();
      scrollToId(href.slice(1));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Preloader onDone={finishLoading} />}</AnimatePresence>
      <ScrollProgress />
      <CustomCursor />
      <GrainOverlay />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => scrollToId("top", true)}>
        <Page key={location.pathname}>
          <main id="top">
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes location={location}>
                <Route path="/" element={<Home ready={!loading} />} />
                <Route path="/work" element={<Work />} />
                <Route path="/work/:slug" element={<ProjectPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </Page>
      </AnimatePresence>
    </>
  );
}
