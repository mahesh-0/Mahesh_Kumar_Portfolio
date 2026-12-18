import { Link } from "react-router-dom";
import { experience, stats } from "../data";
import DeskHero from "../components/DeskHero";
import ScrollStatement from "../components/ScrollStatement";
import ProjectList from "../components/ProjectList";
import Marquee from "../components/Marquee";
import Services from "../components/Services";
import Process from "../components/Process";
import { ArrowUpRight, Eyebrow, Magnetic, Reveal, SectionTitle } from "../components/ui";

export default function Home({ ready }: { ready: boolean }) {
  return (
    <>
      <DeskHero ready={ready} />

      {/* Statement */}
      <section id="intro" className="mx-auto max-w-[1280px] px-5 pt-32 pb-24 sm:px-10 sm:pt-44">
        <Eyebrow className="mb-10">Hello, I'm Mahesh</Eyebrow>
        <ScrollStatement text="I'm a software engineer who turns complex business workflows into *calm,* *fast* products. Hospital booking engines, e-signature platforms, payment wallets, real-time queues, shipped to the *web,* *iOS* *and* *Android.*" />
      </section>

      {/* Numbers */}
      <section className="mx-auto max-w-[1280px] px-5 pb-32 sm:px-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} y={20} className="bg-bg">
              <div className="flex h-full flex-col justify-between gap-10 p-7 sm:p-9">
                <dt className="order-2 text-[14px] leading-snug text-mute">{s.label}</dt>
                <dd className="order-1 font-display text-[clamp(48px,5.5vw,80px)] leading-none">
                  {s.value}
                  <span className="ml-2 text-[0.4em] italic text-ink-2">{s.unit}</span>
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Work */}
      <section className="mx-auto max-w-[1280px] px-5 pb-32 sm:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="mb-6">Selected work</Eyebrow>
            <SectionTitle plain="Products I've" italic="built & shipped" accent />
          </div>
          <Magnetic to="/work" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-[15px] hover:border-white/40">
            All work <ArrowUpRight size={16} />
          </Magnetic>
        </div>
        <ProjectList />
      </section>

      <Marquee />
      <Services />

      {/* Experience snapshot */}
      <section className="mx-auto max-w-[1280px] px-5 pb-32 sm:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="mb-6">Experience</Eyebrow>
            <SectionTitle plain="Where I've" italic="been building" />
          </div>
          <Magnetic to="/experience" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-[15px] hover:border-white/40">
            Full experience <ArrowUpRight size={16} />
          </Magnetic>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {experience.map((e, i) => (
            <Reveal key={e.org} delay={i * 0.1}>
              <Link
                to="/experience"
                className="group flex h-full flex-col gap-6 rounded-[28px] border border-line bg-surface p-8 transition-colors duration-500 hover:border-white/15 sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] tracking-[0.15em] uppercase text-mute">{e.when}</span>
                  {i === 0 && <span className="rounded-full bg-accent/10 px-3 py-1 text-[12px] text-accent">Current</span>}
                </div>
                <div>
                  <h3 className="font-display text-[clamp(36px,4vw,52px)] leading-none">{e.org}</h3>
                  <p className="mt-2 text-[16px] text-ink-2">{e.role}</p>
                </div>
                <p className="text-[15px] leading-[1.7] text-ink-2">{e.points[0]}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-[14px] text-accent">
                  Read more <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Process />
    </>
  );
}
