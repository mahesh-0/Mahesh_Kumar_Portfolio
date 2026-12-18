import { useState, type FormEvent } from "react";
import { profile } from "../data";
import { ArrowIcon, ArrowUpRight, PageHeader, Reveal } from "../components/ui";

const reasons = ["Freelance project", "Hiring for a role", "Just saying hi"];
const projectTypes = ["Mobile app", "Web app / SaaS", "Booking & payments", "Backend / API", "Something else"];
const budgets = ["< ₹50k", "₹50k – 2L", "₹2L – 5L", "₹5L+", "Not sure yet"];

export default function ContactPage() {
  const [reason, setReason] = useState(reasons[0]);
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgets[1]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const isProject = reason === reasons[0];

  // No backend needed: opens the visitor's mail app with everything filled in.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = isProject ? `Project enquiry: ${type}` : reason === reasons[1] ? `Role opportunity${company ? ` at ${company}` : ""}` : `Hello from ${name}`;
    const lines = ["Hi Mahesh,", "", `Name: ${name}`];
    if (company) lines.push(`Company: ${company}`);
    if (isProject) lines.push(`Project type: ${type}`, `Budget: ${budget}`);
    lines.push("", details);
    const body = lines.join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 text-[14px] transition-all duration-300 ${
      active ? "border-accent bg-accent text-bg" : "border-white/15 text-ink-2 hover:border-white/40 hover:text-ink"
    }`;
  const field = "min-h-12 w-full border-b border-white/15 bg-transparent text-[17px] font-normal text-ink outline-none transition-colors placeholder:text-mute focus:border-accent";

  const channels = [
    { k: "Email", v: profile.email, href: `mailto:${profile.email}` },
    { k: "WhatsApp", v: "+91 63024 80643", href: `https://wa.me/${profile.whatsapp}` },
    { k: "LinkedIn", v: "Mahesh Nalluri", href: profile.linkedin },
    { k: "GitHub", v: "mahesh-0", href: profile.github },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact · reply within 24 hours" plain="Let's talk" italic="about it." />

      <section className="mx-auto grid max-w-[1280px] gap-16 px-5 pb-24 sm:px-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-10">
          <Reveal>
            <p className="max-w-[440px] text-[18px] leading-[1.65] text-ink-2">
              Building a product, hiring for your team, or need a hand on a deadline? Tell me a little about it and I'll get back to you with questions, a rough timeline and an estimate.
            </p>
          </Reveal>
          <ul className="border-t border-line">
            {channels.map((c, i) => (
              <Reveal key={c.k} delay={i * 0.06} y={16}>
                <li className="border-b border-line">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-6"
                  >
                    <span>
                      <span className="block font-mono text-[11px] tracking-[0.2em] uppercase text-mute">{c.k}</span>
                      <span className="mt-1 block text-[clamp(18px,1.8vw,22px)] transition-colors group-hover:text-accent">{c.v}</span>
                    </span>
                    <ArrowUpRight className="shrink-0 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
          <div className="flex flex-col gap-2 text-[14px] text-ink-2">
            <span className="inline-flex items-center gap-2"><span className="pulse-dot h-2 w-2 rounded-full bg-ok" /> Open to freelance and full-time roles</span>
            <span className="text-mute">Based in {profile.location} · working with clients anywhere</span>
          </div>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="flex flex-col gap-9 rounded-[32px] border border-line bg-surface p-7 sm:p-10">
            <fieldset>
              <legend className="mb-4 text-[14px] font-semibold">I'm reaching out about</legend>
              <div className="flex flex-wrap gap-2">
                {reasons.map((r) => (
                  <button type="button" key={r} aria-pressed={reason === r} onClick={() => setReason(r)} className={chip(reason === r)}>{r}</button>
                ))}
              </div>
            </fieldset>

            {isProject && (
              <>
                <fieldset>
                  <legend className="mb-4 text-[14px] font-semibold">What do you need?</legend>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((t) => (
                      <button type="button" key={t} aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>{t}</button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="mb-4 text-[14px] font-semibold">Budget</legend>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button type="button" key={b} aria-pressed={budget === b} onClick={() => setBudget(b)} className={chip(budget === b)}>{b}</button>
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            <div className="grid gap-8 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-[14px] font-semibold">
                Your name
                <input required value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Jane Doe" autoComplete="name" />
              </label>
              <label className="flex flex-col gap-2 text-[14px] font-semibold">
                Company <span className="sr-only">(optional)</span>
                <input value={company} onChange={(e) => setCompany(e.target.value)} className={field} placeholder="Optional" autoComplete="organization" />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-[14px] font-semibold">
              {isProject ? "Tell me about the project" : "Your message"}
              <textarea
                required
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className={`${field} resize-none py-3`}
                placeholder={isProject ? "What are you building, who is it for, and by when?" : "A few lines is plenty."}
              />
            </label>
            <button
              type="submit"
              className="group inline-flex min-h-16 items-center justify-center gap-3 rounded-full bg-accent text-[17px] font-semibold text-bg shadow-[0_10px_40px_rgba(212,255,79,0.2)] transition-transform hover:scale-[1.02]"
            >
              Send message
              <ArrowIcon className="transition-transform duration-500 group-hover:translate-x-1" />
            </button>
            <p className="-mt-4 text-center text-[13px] text-mute">Opens your email app with this message ready to send.</p>
          </form>
        </Reveal>
      </section>
    </>
  );
}
