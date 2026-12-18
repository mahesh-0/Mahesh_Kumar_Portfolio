import { Link } from "react-router-dom";
import { projects } from "../data";
import ProjectVisual from "../components/ProjectVisual";
import { ArrowUpRight, Chip, Eyebrow, PageHeader, Reveal } from "../components/ui";

const alsoShipped = [
  { title: "Patient apps for iOS & Android", body: "Bridgely One's patient booking app, packaged with Capacitor for both stores.", tag: "Mobile" },
  { title: "Hospital admin dashboards", body: "Scheduling, tokens, billing and settings for each hospital, plus a super-admin console.", tag: "Web" },
  { title: "AI writing plugin", body: "An EditorJS plugin that generates document content with AI, inside the e-signature editor.", tag: "AI" },
  { title: "Document pipeline", body: "PDF generation, watermarking, image merging and DOCX parsing behind the e-signature platform.", tag: "Backend" },
];

export default function Work() {
  return (
    <>
      <PageHeader
        eyebrow={`Work · ${projects.length} case studies`}
        plain="Selected"
        italic="work."
        intro="Production SaaS I've built at work and products I've designed and engineered on my own. Each one has a full case study: the brief, what I built and the stack."
      />

      <section className="mx-auto flex max-w-[1280px] flex-col gap-28 px-5 pb-32 sm:px-10">
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <Link
              to={`/work/${p.slug}`}
              data-cursor="view"
              className={`group grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="aspect-[16/11] overflow-hidden rounded-[28px] transition-transform duration-700 ease-out group-hover:scale-[0.985]">
                <ProjectVisual kind={p.visual} />
              </div>
              <div className="flex flex-col gap-5">
                <span className="font-mono text-[12px] tracking-[0.15em] uppercase text-mute">
                  {p.index} — {p.kicker} · {p.year}
                </span>
                <h2 className="font-display text-[clamp(52px,6vw,96px)] leading-[0.9] tracking-[-0.03em]">
                  {p.title}
                  <br />
                  <em style={{ color: p.accent }}>{p.titleItalic}</em>
                </h2>
                <p className="max-w-[460px] text-[17px] leading-[1.65] text-ink-2">{p.summary}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 6).map((t) => <Chip key={t}>{t}</Chip>)}
                  {p.tech.length > 6 && <Chip>+{p.tech.length - 6}</Chip>}
                </ul>
                <span className="mt-2 inline-flex w-fit items-center gap-3 border-b border-white/20 pb-1 text-[16px] transition-colors group-hover:border-accent group-hover:text-accent">
                  Read case study <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-10">
        <Eyebrow className="mb-6">Also shipped</Eyebrow>
        <h2 className="mb-12 font-display text-[clamp(40px,5vw,64px)] leading-none">
          Parts of the <em className="text-mute">bigger picture</em>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {alsoShipped.map((a, i) => (
            <Reveal key={a.title} delay={(i % 2) * 0.08}>
              <div className="flex h-full flex-col gap-3 rounded-[24px] border border-line bg-surface p-8">
                <span className="w-fit rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-[0.15em] uppercase text-mute">{a.tag}</span>
                <h3 className="mt-2 text-[22px] font-medium">{a.title}</h3>
                <p className="text-[15px] leading-[1.65] text-ink-2">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
