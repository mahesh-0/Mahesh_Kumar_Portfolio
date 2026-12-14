import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { profile } from "../data";
import { ArrowIcon, ArrowUpRight, Magnetic, SplitLine } from "./ui";

const projectTypes = ["Mobile app", "Web app / SaaS", "Booking & payments", "Backend / API", "Something else"];
const budgets = ["< ₹50k", "₹50k – 2L", "₹2L – 5L", "₹5L+"];

export default function Contact() {
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgets[1]);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  // No backend needed: opens the visitor's mail app with the brief filled in.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Project enquiry: ${type}`;
    const body = `Hi Mahesh,\n\nName: ${name}\nProject type: ${type}\nBudget: ${budget}\n\n${details}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 text-[14px] transition-all duration-300 ${
      active ? "border-bg bg-bg text-accent" : "border-bg/25 text-bg hover:border-bg"
    }`;

  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-3 pb-20 sm:px-10">
      <motion.div
        initial={{ clipPath: "inset(12% 6% 12% 6% round 48px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 40px)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[40px] bg-accent p-7 text-bg sm:p-14 lg:p-20"
      >
        <div className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-white/40 blur-[100px]" />

        <div className="relative grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col">
            <p className="font-mono text-[12px] tracking-[0.2em] uppercase">Have an app in mind?</p>
            <h2 className="mt-6 font-display text-[clamp(56px,7.5vw,112px)] leading-[0.92] tracking-[-0.03em]">
              <SplitLine text="Let's build it" />
              <br />
              <SplitLine text="together." delay={0.15} className="italic" />
            </h2>
            <p className="mt-8 max-w-[420px] text-[17px] leading-[1.6] text-bg/75">
              Tell me what you're building. I reply within 24 hours with questions, a rough timeline and an estimate.
            </p>
            <div className="mt-auto flex flex-col gap-3 pt-10">
              <Magnetic
                href={`mailto:${profile.email}`}
                strength={0.15}
                className="group flex min-h-16 items-center justify-between gap-4 rounded-full bg-bg px-7 text-[15px] font-medium text-ink sm:text-[16px]"
              >
                <span className="truncate">{profile.email}</span>
                <ArrowUpRight className="shrink-0 transition-transform duration-500 group-hover:rotate-45" />
              </Magnetic>
              <div className="flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-14 flex-1 items-center justify-between gap-3 rounded-full border-[1.5px] border-bg px-6 text-[15px] font-medium transition-colors hover:bg-bg hover:text-accent"
                >
                  LinkedIn <ArrowUpRight size={16} />
                </a>
                {profile.whatsapp && (
                  <a
                    href={`https://wa.me/${profile.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-14 flex-1 items-center justify-between gap-3 rounded-full border-[1.5px] border-bg px-6 text-[15px] font-medium transition-colors hover:bg-bg hover:text-accent"
                  >
                    WhatsApp <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-7 rounded-[28px] bg-bg/[0.06] p-6 ring-1 ring-bg/10 sm:p-8">
            <fieldset>
              <legend className="mb-3 text-[14px] font-semibold">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((t) => (
                  <button type="button" key={t} aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-[14px] font-semibold">Budget</legend>
              <div className="flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <button type="button" key={b} aria-pressed={budget === b} onClick={() => setBudget(b)} className={chip(budget === b)}>
                    {b}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex flex-col gap-2 text-[14px] font-semibold">
              Your name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-12 border-b-[1.5px] border-bg/30 bg-transparent text-[17px] font-normal outline-none transition-colors placeholder:text-bg/45 focus:border-bg"
                placeholder="Jane from Acme"
              />
            </label>
            <label className="flex flex-col gap-2 text-[14px] font-semibold">
              Project details
              <textarea
                required
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="resize-none border-b-[1.5px] border-bg/30 bg-transparent py-2 text-[17px] font-normal outline-none transition-colors placeholder:text-bg/45 focus:border-bg"
                placeholder="What are you building, and by when?"
              />
            </label>
            <button
              type="submit"
              className="group mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-bg text-[16px] font-semibold text-accent transition-transform hover:scale-[1.02]"
            >
              Send enquiry
              <ArrowIcon className="transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
