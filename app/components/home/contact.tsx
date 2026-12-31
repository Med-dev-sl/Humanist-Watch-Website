"use client";

import { useState } from "react";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

const inputClass =
  "w-full border-2 border-void bg-bone px-4 py-3 font-grotesk text-sm text-void outline-none transition-all duration-200 placeholder:text-void/35 focus:bg-white focus:shadow-[4px_4px_0_0_#3d84f7]";

const contactInfo = [
  {
    label: "Visit us",
    value: "29 Swaray Street, Kenema, Sierra Leone",
    href: null as string | null,
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </>
    ),
  },
  {
    label: "Call us",
    value: "+232 76 582 937 / +232 90 582 937",
    href: "tel:+23276582937",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    ),
  },
  {
    label: "Email us",
    value: "info@huwasal.com",
    href: "mailto:info@huwasal.com",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    ),
  },
  {
    label: "Office hours",
    value: "Mon – Fri: 8:00 AM – 5:00 PM",
    href: null as string | null,
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://facebook.com/huwasal",
    d: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com/huwasal",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/huwasal",
    d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 1.802c-3.155 0-3.499.013-4.737.069-2.417.11-3.543 1.255-3.653 3.653-.056 1.238-.069 1.582-.069 4.737 0 3.155.013 3.5.069 4.737.11 2.395 1.233 3.543 3.653 3.653 1.238.056 1.582.069 4.737.069 3.155 0 3.5-.013 4.737-.069 2.396-.11 3.543-1.255 3.653-3.653.056-1.238.069-1.582.069-4.737 0-3.154-.013-3.499-.069-4.737-.11-2.395-1.255-3.543-3.653-3.653-1.238-.056-1.582-.069-4.737-.069zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Submission failed");
      }
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-b-2 border-void bg-bone py-20 text-void sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />

      <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="light">11 / Contact us</SectionLabel>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-6 text-balance font-display text-[clamp(3rem,6.2vw,6rem)] uppercase leading-[0.84] tracking-[0.005em]">
                Let&apos;s start a
                <br />
                <span className="relative inline-block">
                  <span className="absolute inset-x-[-0.05em] bottom-[0.04em] top-[0.12em] -z-0 rotate-[-1.2deg] bg-flare" />
                  <span className="relative z-10">conversation.</span>
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={140}>
            <p className="max-w-sm font-grotesk text-[15px] leading-relaxed text-void/65">
              Have a question, a partnership idea, or simply want to learn more
              about our work? Reach out — we would love to hear from you.
            </p>
          </Reveal>
        </div>

        <Reveal direction="up" delay={90}>
          <div className="grid border-2 border-void bg-white shadow-brutal-lg lg:grid-cols-12">
            {/* Info panel */}
            <div className="relative overflow-hidden border-b-2 border-void bg-void p-7 text-bone sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r-2 lg:p-12">
              <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-acid/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-flare/20 blur-3xl" />

              <div className="relative">
                <p className="kicker inline-flex items-center gap-2.5 border-2 border-acid/40 px-3 py-1.5 text-acid">
                  <span className="inline-block h-1.5 w-1.5 animate-blink bg-flare" />
                  Talk to our team
                </p>
                <h3 className="mt-5 max-w-sm font-display text-4xl uppercase leading-[0.86] text-bone sm:text-5xl">
                  We&apos;re here to <span className="text-acid">listen.</span>
                </h3>
                <p className="mt-4 max-w-sm font-grotesk text-sm leading-relaxed text-bone/55">
                  Whether you want to volunteer, partner, or simply learn more
                  about our programs, our door is open.
                </p>

                <ul className="mt-9 space-y-2.5">
                  {contactInfo.map((item) => {
                    const content = (
                      <>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-bone/20 bg-bone/[0.04] text-acid transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-void">
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                            {item.icon}
                          </svg>
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-bone/40">
                            {item.label}
                          </span>
                          <span className="mt-1 block font-grotesk text-sm font-bold leading-snug text-bone/90">
                            {item.value}
                          </span>
                        </span>
                      </>
                    );
                    return (
                      <li key={item.label}>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="group flex items-start gap-4 border-2 border-transparent p-2.5 transition-colors duration-300 hover:border-bone/15 hover:bg-bone/[0.03]"
                          >
                            {content}
                          </a>
                        ) : (
                          <div className="group flex items-start gap-4 border-2 border-transparent p-2.5">
                            {content}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 flex items-center gap-3 border-t-2 border-bone/15 pt-7">
                  <span className="kicker text-bone/35">Follow the work</span>
                  <span className="h-px flex-1 bg-bone/10" />
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center border-2 border-bone/20 text-bone/65 transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:bg-acid hover:text-void"
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d={s.d} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form panel */}
            <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
              {submitted ? (
                <div className="flex h-full min-h-[22rem] animate-panel-in flex-col items-center justify-center gap-4 text-center">
                  <div className="relative flex h-20 w-20 items-center justify-center border-2 border-void bg-acid shadow-brutal-sm">
                    <span className="absolute inset-0 animate-ping border-2 border-acid opacity-40" />
                    <svg className="relative h-9 w-9 text-void" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="font-display text-4xl uppercase text-void">Message sent!</h3>
                  <p className="max-w-sm font-grotesk text-sm leading-relaxed text-void/65">
                    Thank you for reaching out. Our team will get back to you as
                    soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 border-2 border-void bg-void px-7 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid transition-all duration-200 hover:bg-acid hover:text-void"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                        Name <span className="text-cobalt">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                        Email <span className="text-cobalt">*</span>
                      </label>
                      <input
                        id="contact-email"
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
                      <label htmlFor="contact-phone" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+232 XX XXX XXX"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="How can we help?"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-message" className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/55">
                        Message <span className="text-cobalt">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell us about your inquiry…"
                        required
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="border-2 border-void bg-flare px-4 py-2.5 font-grotesk text-sm font-bold text-void">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-void/45">
                      We usually respond within 1–2 business days.
                    </p>
                    <button
                      type="submit"
                      disabled={saving}
                      className="group inline-flex items-center gap-3 border-2 border-void bg-void px-7 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {saving ? (
                        <>
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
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
        </Reveal>
      </div>
    </section>
  );
}
