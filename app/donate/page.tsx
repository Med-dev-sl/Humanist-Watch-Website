"use client";

import { useState } from "react";
import Link from "next/link";
import PageHero from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

const fieldClass =
  "w-full border-2 border-void bg-acid px-4 py-3 font-grotesk text-sm text-void outline-none transition-all duration-200 placeholder:text-void/35 focus:-translate-y-0.5 focus:shadow-[5px_5px_0_0_#3d84f7]";

const labelClass =
  "mb-2 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-void/60";

const impacts = [
  {
    title: "100% to Community",
    text: "Your donations go directly to funding our programs and community initiatives.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Tax Deductible",
    text: "All donations are tax-deductible. You will receive a receipt for your records.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l3 3m0 0l3-3m-3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z" />
      </svg>
    ),
  },
  {
    title: "Secure & Safe",
    text: "Your payment information is processed securely and never stored.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
];

export default function DonatePage() {
  const [form, setForm] = useState({ name: "", email: "", amount: "", message: "", anonymous: false });
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const target = e.target as HTMLInputElement;
    const value = target.type === "checkbox" ? target.checked : target.value;
    setForm({ ...form, [target.name]: value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const numAmount = parseFloat(form.amount);
    if (!form.amount || isNaN(numAmount) || numAmount <= 0) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.anonymous ? "" : form.name,
          email: form.anonymous ? "" : form.email,
          amount: numAmount,
          message: form.message || undefined,
          anonymous: form.anonymous,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Submission failed");
      }
      setSubmitted(true);
      setForm({ name: "", email: "", amount: "", message: "", anonymous: false });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="10"
        label="Donate"
        meta="Every contribution counts"
        title={
          <>
            Fuel the
            <br />
            <span className="text-flare">work.</span>
          </>
        }
        description="Your contribution helps us empower marginalized communities, defend human rights, and build a better future for all in Sierra Leone."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Donation Form */}
            <Reveal direction="up" className="lg:col-span-7">
              {submitted ? (
                <div className="animate-scale-in flex h-full flex-col items-start justify-center border-2 border-void bg-acid p-8 shadow-brutal sm:p-12">
                  <span className="flex h-16 w-16 items-center justify-center border-2 border-void bg-flare text-void">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </span>
                  <h2 className="mt-6 font-display text-[clamp(2.4rem,4.4vw,3.8rem)] uppercase leading-[0.88] text-void">
                    Thank
                    <br />
                    <span className="text-cobalt">you!</span>
                  </h2>
                  <p className="mt-4 max-w-md font-grotesk text-base leading-relaxed text-void/65">
                    Your generous donation has been received. A confirmation has been sent to your email. Together, we are making a difference.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="group mt-8 inline-flex items-center gap-2.5 border-2 border-void bg-void px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                  >
                    Make another donation
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="relative border-2 border-void bg-acid p-6 shadow-brutal sm:p-9"
                >
                  <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b-2 border-void/15 pb-5">
                    <div>
                      <SectionLabel tone="light">Donation form</SectionLabel>
                      <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] uppercase leading-[0.9] text-void">
                        Make a donation.
                      </h2>
                    </div>
                    <span className="kicker hidden text-void/40 sm:block">Secure · One-time gift</span>
                  </div>

                  <p className="mb-5 font-grotesk text-sm leading-relaxed text-void/60">
                    Every contribution counts. Choose your amount and leave a message.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, anonymous: !form.anonymous })}
                      aria-pressed={form.anonymous}
                      className={`inline-flex items-center gap-2 border-2 border-void px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-all duration-200 ${
                        form.anonymous
                          ? "bg-void text-acid shadow-[4px_4px_0_0_#3d84f7]"
                          : "bg-bone text-void hover:-translate-y-0.5 hover:shadow-brutal-sm"
                      }`}
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                      </svg>
                      {form.anonymous ? "Anonymous Donation" : "Stay Anonymous"}
                    </button>
                    <span className="font-grotesk text-xs text-void/50">
                      {form.anonymous ? "Your name will not be displayed" : "Your name will be shown"}
                    </span>
                  </div>

                  <div className="mt-6 space-y-5">
                    {!form.anonymous && (
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="donate-name" className={labelClass}>
                            <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                            </svg>
                            Name
                          </label>
                          <input
                            id="donate-name"
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={fieldClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="donate-email" className={labelClass}>
                            <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                            </svg>
                            Email
                          </label>
                          <input
                            id="donate-email"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className={fieldClass}
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor="donate-amount" className={labelClass}>
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Amount <span className="text-flare">*</span>
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-xl leading-none text-void/50">
                          $
                        </span>
                        <input
                          id="donate-amount"
                          type="number"
                          name="amount"
                          value={form.amount}
                          onChange={handleChange}
                          placeholder="0.00"
                          min="1"
                          step="0.01"
                          required
                          className={`${fieldClass} pl-10 font-display text-2xl tracking-wide`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="donate-message" className={labelClass}>
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                        </svg>
                        Message (optional)
                      </label>
                      <textarea
                        id="donate-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Leave a note of encouragement..."
                        className={`${fieldClass} resize-none`}
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="mt-5 border-2 border-void bg-bone px-4 py-3 font-mono text-xs font-bold text-void">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={saving}
                    className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 border-2 border-void bg-void px-8 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-acid shadow-[6px_6px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#3d84f7] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-x-0 disabled:hover:translate-y-0"
                  >
                    {saving ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                        </svg>
                        Processing…
                      </>
                    ) : (
                      <>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Donate now
                      </>
                    )}
                  </button>
                </form>
              )}
            </Reveal>

            {/* Side panel */}
            <Reveal direction="left" delay={100} className="lg:col-span-5">
              <div className="flex h-full flex-col gap-6">
                <div className="relative overflow-hidden border-2 border-void bg-void p-7 text-bone shadow-[10px_10px_0_0_#3d84f7] sm:p-9">
                  <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
                  <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-flare/25 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-cobalt/30 blur-3xl" />
                  <div className="relative">
                    <SectionLabel tone="dark">Why give</SectionLabel>
                    <h2 className="mt-5 max-w-sm font-display text-[clamp(2.4rem,4vw,3.6rem)] uppercase leading-[0.88] text-bone">
                      Small gift,
                      <br />
                      <span className="text-acid">real impact.</span>
                    </h2>
                    <p className="mt-4 max-w-sm font-grotesk text-sm leading-relaxed text-bone/60">
                      Every contribution strengthens community-led programs across Sierra Leone — from education and protection to livelihoods and human rights.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        href="/programs"
                        className="inline-flex items-center gap-2.5 border-2 border-void bg-acid px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#3d84f7]"
                      >
                        See our programs
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2.5 border-2 border-bone/30 px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
                      >
                        Ask a question
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="grid flex-1 gap-4 sm:grid-cols-1">
                  {impacts.map((item, i) => (
                    <Reveal key={item.title} delay={140 + i * 70} direction="up">
                      <div className="flex items-start gap-4 border-2 border-void bg-acid p-5 shadow-brutal-sm transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-void bg-flare text-void">
                          {item.icon}
                        </span>
                        <div>
                          <h3 className="font-display text-xl uppercase leading-none text-void">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 font-grotesk text-sm leading-relaxed text-void/60">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
