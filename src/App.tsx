import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CaseStudy from "./components/CaseStudy";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import GrainOverlay from "./components/GrainOverlay";
import { initSmoothScroll, scrollToId } from "./lib/scroll";

/** Routes: "#/work/<slug>" opens a case study; any other hash is a section on the home page. */
function parseRoute(hash: string) {
  const m = hash.match(/^#\/work\/([\w-]+)/);
  return m ? { page: "case" as const, slug: m[1] } : { page: "home" as const, slug: "" };
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    const onHash = () => {
      const next = parseRoute(window.location.hash);
      setRoute(next);
      if (next.page === "case") scrollToId("top", true);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Section links ("#services") scroll smoothly instead of jumping; on the case page they go home first.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      const href = a?.getAttribute("href");
      if (!href || !href.startsWith("#") || href.startsWith("#/")) return;
      e.preventDefault();
      const id = href.slice(1) || "top";
      if (parseRoute(window.location.hash).page === "case") {
        history.pushState(null, "", " ");
        setRoute({ page: "home", slug: "" });
        setTimeout(() => scrollToId(id, true), 50);
      } else {
        scrollToId(id);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Preloader onDone={finishLoading} />}</AnimatePresence>
      <CustomCursor />
      <GrainOverlay />
      <Navbar />
      {route.page === "case" ? (
        <main id="top">
          <CaseStudy slug={route.slug} />
          <Footer />
        </main>
      ) : (
        <main id="top">
          <Hero ready={!loading} />
          <Marquee />
          <Services />
          <Projects />
          <Experience />
          <Skills />
          <Process />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  );
}
