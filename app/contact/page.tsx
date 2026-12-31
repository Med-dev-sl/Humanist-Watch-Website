"use client";

import Link from "next/link";
import { useState } from "react";
import PageHero from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

const fieldClass =
  "w-full border-2 border-void bg-acid px-4 py-3 font-grotesk text-sm text-void outline-none transition-all duration-200 placeholder:text-void/35 focus:-translate-y-0.5 focus:shadow-[5px_5px_0_0_#3d84f7]";

const labelClass =
  "mb-2 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-void/60";

export default function ContactPage() {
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
        const data = await res.json();
        throw new Error(data.error ?? "Submission failed");
      }
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="08"
        label="Contact"
        meta="Kenema · Sierra Leone"
        title={
          <>
            Let&apos;s
            <br />
            <span className="text-flare">talk.</span>
          </>
        }
        description="Have a question or want to learn more about our work? We'd love to hear from you."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Contact Info */}
            <Reveal direction="right" className="lg:col-span-5">
              <aside className="relative h-full overflow-hidden border-2 border-void bg-void p-7 text-bone shadow-[10px_10px_0_0_#3d84f7] sm:p-9">
                <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-flare/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-cobalt/30 blur-3xl" />

                <div className="relative flex h-full flex-col">
                  <SectionLabel tone="dark">Reach us directly</SectionLabel>
                  <h2 className="mt-5 max-w-sm font-display text-[clamp(2.4rem,4vw,3.6rem)] uppercase leading-[0.88] text-bone">
                    We&apos;re here
                    <br />
                    <span className="text-acid">to listen.</span>
                  </h2>
                  <p className="mt-4 max-w-sm font-grotesk text-sm leading-relaxed text-bone/60">
                    Whether you want to partner, volunteer, or simply learn more about our work, our team is one message away.
                  </p>

                  <div className="mt-9 space-y-4">
                    <a
                      href="https://maps.google.com/?q=29+Swaray+Street,+Kenema,+Sierra+Leone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-4 border-2 border-bone/15 bg-carbon/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-acid"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-void bg-flare text-void">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                      </span>
                      <span>
                        <span className="kicker block text-bone/40">Address</span>
                        <span className="mt-1.5 block font-grotesk text-sm font-bold leading-snug text-bone">
                          29 Swaray Street, Kenema, Sierra Leone
                        </span>
                      </span>
                    </a>

                    <a
                      href="tel:+23278641484"
                      className="group flex items-start gap-4 border-2 border-bone/15 bg-carbon/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-acid"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-void bg-flare text-void">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      </span>
                      <span>
                        <span className="kicker block text-bone/40">Phone</span>
                        <span className="mt-1.5 block font-grotesk text-sm font-bold leading-snug text-bone">
                          +232 78 641 484
                        </span>
                      </span>
                    </a>

                    <a
                      href="mailto:info@huwasal.com"
                      className="group flex items-start gap-4 border-2 border-bone/15 bg-carbon/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-acid"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-void bg-flare text-void">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                      </span>
                      <span>
                        <span className="kicker block text-bone/40">Email</span>
                        <span className="mt-1.5 block font-grotesk text-sm font-bold leading-snug text-bone">
                          info@huwasal.com
                        </span>
                      </span>
                    </a>
                  </div>

                  <div className="mt-auto pt-9">
                    <Link
                      href="/donate"
                      className="group inline-flex items-center gap-2.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid transition-colors hover:text-flare"
                    >
                      <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
                      Support our work instead
                      <svg
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </aside>
            </Reveal>

            {/* Contact Form */}
            <Reveal direction="up" delay={80} className="lg:col-span-7">
              {submitted ? (
                <div className="animate-scale-in flex h-full flex-col items-start justify-center border-2 border-void bg-acid p-8 shadow-brutal sm:p-12">
                  <span className="flex h-16 w-16 items-center justify-center border-2 border-void bg-flare text-void">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </span>
                  <h2 className="mt-6 font-display text-[clamp(2.4rem,4.4vw,3.8rem)] uppercase leading-[0.88] text-void">
                    Message
                    <br />
                    <span className="text-cobalt">sent!</span>
                  </h2>
                  <p className="mt-4 max-w-md font-grotesk text-base leading-relaxed text-void/65">
                    Thank you for reaching out. We will get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="group mt-8 inline-flex items-center gap-2.5 border-2 border-void bg-void px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="relative border-2 border-void bg-acid p-6 shadow-brutal sm:p-9"
                >
                  <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b-2 border-void/15 pb-5">
                    <div>
                      <SectionLabel tone="light">Send a message</SectionLabel>
                      <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] uppercase leading-[0.9] text-void">
                        Start a conversation.
                      </h2>
                    </div>
                    <span className="kicker hidden text-void/40 sm:block">Fields marked * required</span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                        Name <span className="text-flare">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                        Email <span className="text-flare">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+232 XX XXX XXX"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className={labelClass}>
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                        </svg>
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="How can we help?"
                        className={fieldClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-message" className={labelClass}>
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                        </svg>
                        Message <span className="text-flare">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell us about your inquiry..."
                        required
                        className={`${fieldClass} resize-none`}
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="mt-5 border-2 border-void bg-bone px-4 py-3 font-mono text-xs font-bold text-void">
                      {error}
                    </p>
                  )}

                  <div className="mt-7 flex flex-col-reverse items-stretch gap-4 border-t-2 border-void/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-grotesk text-xs leading-relaxed text-void/50">
                      We usually respond within two working days.
                    </p>
                    <button
                      type="submit"
                      disabled={saving}
                      className="group inline-flex items-center justify-center gap-2.5 border-2 border-void bg-void px-7 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-x-0 disabled:hover:translate-y-0"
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
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                          </svg>
                          Send message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
