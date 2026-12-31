"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/app/components/reveal";

const perks = [
  "Flexible commitment",
  "Training provided",
  "Kenema & beyond",
  "Real community impact",
];

const inputClass =
  "w-full border-2 border-void bg-white px-4 py-3 font-grotesk text-sm text-void outline-none transition-all duration-200 placeholder:text-void/35 focus:shadow-[4px_4px_0_0_#3d84f7]";

function Star({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0l2.6 8.2L23 10l-8.2 2.6L12 21l-2.8-8.4L1 10l8.4-1.8L12 0z" />
    </svg>
  );
}

export default function Volunteer() {
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", skills: "", message: "" });
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!formOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formOpen]);

  function close() {
    setFormOpen(false);
    setSubmitted(false);
    setError("");
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Submission failed");
      }
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", skills: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <section
        id="volunteer"
        className="relative overflow-hidden border-b-2 border-void bg-acid py-20 text-void sm:py-24 lg:py-28"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-60" />
        <div
          className="pointer-events-none absolute -right-8 top-6 select-none font-display text-[clamp(6rem,16vw,14rem)] uppercase leading-none text-stroke-void-soft"
          aria-hidden="true"
        >
          JOIN US.
        </div>

        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Copy */}
            <div className="lg:col-span-7">
              <Reveal>
                <span className="inline-flex items-center gap-2.5 border-2 border-void bg-void px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-acid">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid" />
                  </span>
                  10 / Become a volunteer
                </span>
              </Reveal>

              <Reveal delay={70}>
                <h2 className="mt-6 text-balance font-display text-[clamp(3.2rem,6.8vw,6.6rem)] uppercase leading-[0.82] tracking-[0.005em]">
                  Your time can
                  <br />
                  change a{" "}
                  <span className="relative inline-block">
                    <span className="absolute inset-x-[-0.06em] bottom-[0.04em] top-[0.1em] -z-0 rotate-[1.5deg] bg-flare" />
                    <span className="relative z-10">life.</span>
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={130}>
                <p className="mt-7 max-w-xl font-grotesk text-base leading-relaxed text-void/75 sm:text-[17px]">
                  Join HUWASAL in our mission to empower marginalized
                  communities across Sierra Leone. Your skills, time and
                  passion can make a real difference in the lives of women,
                  children, youth and persons with different abilities.
                </p>
              </Reveal>

              <Reveal delay={180}>
                <ul className="mt-8 grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-3 border-2 border-void bg-bone px-4 py-3 font-grotesk text-xs font-bold uppercase tracking-[0.1em] text-void"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-void text-acid">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={230}>
                <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
                  <button
                    onClick={() => setFormOpen(true)}
                    className="group inline-flex items-center gap-3 border-2 border-void bg-void px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-acid shadow-[6px_6px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#3d84f7]"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                    Volunteer with us
                    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                  <Link
                    href="/donate"
                    className="inline-flex items-center gap-2.5 border-2 border-void px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-void transition-all duration-200 hover:bg-void hover:text-acid"
                  >
                    Donate instead
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Visual */}
            <div className="lg:col-span-5">
              <Reveal direction="left" delay={120}>
                <div className="relative mx-auto w-full max-w-sm pb-8 pl-4 pr-4 lg:max-w-none">
                  <div className="absolute -bottom-1 left-0 h-32 w-32 rotate-[-6deg] border-2 border-void bg-void sm:h-40 sm:w-40" />
                  <div className="absolute -right-2 -top-4 h-24 w-24 rotate-12 border-2 border-void bg-flare sm:h-28 sm:w-28" />

                  <div className="relative rotate-[2deg] border-2 border-void bg-bone p-2.5 shadow-brutal transition-transform duration-500 hover:rotate-0 sm:p-3">
                    <div className="flex items-center justify-between border-b-2 border-void px-1 pb-2.5">
                      <span className="kicker text-void">Together in Kenema</span>
                      <span className="flex gap-1">
                        <span className="h-2 w-2 bg-flare" />
                        <span className="h-2 w-2 bg-acid" />
                        <span className="h-2 w-2 bg-void" />
                      </span>
                    </div>
                    <div className="relative mt-2.5 aspect-[4/3] overflow-hidden border-2 border-void bg-carbon">
                      <Image
                        src="/h1.png"
                        alt="HUWASAL volunteers and community members gathered together in Kenema"
                        fill
                        sizes="(max-width: 1024px) 80vw, 30rem"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 border-2 border-void bg-acid px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-void">
                        <span className="inline-block h-1.5 w-1.5 animate-blink bg-flare" />
                        Every skill counts
                      </span>
                    </div>
                  </div>

                  <div className="absolute -bottom-2 -left-2 z-10 hidden rotate-[-3deg] items-center gap-3 border-2 border-void bg-void px-4 py-3 text-bone shadow-brutal-flare sm:flex">
                    <span className="flex h-10 w-10 items-center justify-center bg-acid text-void">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </span>
                    <span>
                      <span className="block font-grotesk text-xs font-bold uppercase tracking-[0.08em] text-bone">
                        Volunteers welcome
                      </span>
                      <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-acid">
                        Every hand counts
                      </span>
                    </span>
                  </div>

                  <div className="absolute -right-3 -top-7 z-10 flex h-16 w-16 animate-spin-slow items-center justify-center border-2 border-void bg-void text-acid sm:h-20 sm:w-20">
                    <Star className="h-7 w-7 sm:h-8 sm:w-8" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer modal */}
      {formOpen && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto p-4 py-8 sm:items-center sm:p-6">
          <div
            className="fixed inset-0 animate-fade-in bg-void/80 backdrop-blur-sm"
            onClick={close}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Volunteer application"
            className="animate-panel-in relative z-10 w-full max-w-xl border-2 border-void bg-bone shadow-[10px_10px_0_0_#ffffff]"
          >
            <div className="relative overflow-hidden border-b-2 border-void bg-acid px-6 pb-6 pt-7 text-void sm:px-8">
              <div className="pointer-events-none absolute -right-6 -top-8 select-none font-display text-[8rem] leading-none text-void/[0.08]">
                +
              </div>
              <span className="relative inline-flex items-center gap-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-void/65">
                <span className="inline-block h-1.5 w-1.5 animate-blink bg-flare" />
                Volunteer application
              </span>
              <h2 className="relative mt-2 font-display text-3xl uppercase leading-[0.88] sm:text-4xl">
                Let&apos;s make an impact together.
              </h2>
              <p className="relative mt-2 font-grotesk text-sm text-void/70">
                Fill in your details and our team will get back to you.
              </p>
              <button
                onClick={close}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border-2 border-void bg-bone text-void transition-all duration-300 hover:rotate-90 hover:bg-flare"
                aria-label="Close volunteer form"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 bg-bone px-6 py-12 text-center text-void sm:px-10">
                <div className="relative flex h-20 w-20 items-center justify-center border-2 border-void bg-acid shadow-brutal-sm">
                  <span className="absolute inset-0 animate-ping border-2 border-acid opacity-40" />
                  <svg className="relative h-9 w-9 text-void" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl uppercase text-void">Thank you!</h3>
                <p className="max-w-sm font-grotesk text-sm leading-relaxed text-void/65">
                  Your volunteer application has been submitted successfully.
                  We will review it and get back to you soon.
                </p>
                <button
                  onClick={close}
                  className="mt-2 border-2 border-void bg-void px-7 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid transition-all duration-200 hover:bg-acid hover:text-void"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 bg-bone px-6 py-6 text-void sm:px-8 sm:py-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="vol-name" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                      Name <span className="text-cobalt">*</span>
                    </label>
                    <input
                      id="vol-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      autoFocus
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="vol-email" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                      Email <span className="text-cobalt">*</span>
                    </label>
                    <input
                      id="vol-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="vol-phone" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                      Phone
                    </label>
                    <input
                      id="vol-phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+232 XX XXX XXX"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="vol-skills" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                      Skills
                    </label>
                    <input
                      id="vol-skills"
                      type="text"
                      name="skills"
                      value={form.skills}
                      onChange={handleChange}
                      placeholder="Your skills or expertise"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="vol-message" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                      Message
                    </label>
                    <textarea
                      id="vol-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Why do you want to volunteer with us?"
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </div>

                {error && (
                  <p className="border-2 border-void bg-flare px-4 py-2.5 font-grotesk text-sm font-bold text-void">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 border-t-2 border-void/15 pt-5">
                  <button
                    type="button"
                    onClick={close}
                    className="border-2 border-void px-6 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void transition-all duration-200 hover:bg-void hover:text-acid"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="group inline-flex items-center gap-2.5 border-2 border-void bg-void px-7 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[4px_4px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#3d84f7] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                        </svg>
                        Submitting…
                      </>
                    ) : (
                      <>
                        Submit application
                        <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
