"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import PageHero, { EmptyState, NeoSpinner } from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type Job = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  location: string | null;
  type: string;
  deadline: string | null;
  createdAt: string;
};

function typeBadge(type: string) {
  const styles: Record<string, string> = {
    "full-time": "bg-void text-acid",
    "part-time": "bg-flare text-void",
    contract: "bg-cobalt text-acid",
    internship: "bg-bone text-void",
  };
  const labels: Record<string, string> = {
    "full-time": "Full Time",
    "part-time": "Part Time",
    contract: "Contract",
    internship: "Internship",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 border-2 border-void px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${
        styles[type] ?? "bg-bone text-void"
      }`}
    >
      <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
      {labels[type] ?? type}
    </span>
  );
}

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => r.json())
      .then((data) => {
        setJobs(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="07"
        label="Careers"
        meta="Open roles · Kenema, Sierra Leone"
        title={
          <>
            Join our
            <br />
            <span className="text-flare">team.</span>
          </>
        }
        description="Help us empower communities and defend rights across Sierra Leone. Explore current opportunities below."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-void pb-4">
            <Reveal>
              <SectionLabel tone="light">Open positions</SectionLabel>
            </Reveal>
            <span className="kicker text-void/50">
              {loading
                ? "Loading opportunities…"
                : `${String(jobs.length).padStart(2, "0")} open role${jobs.length === 1 ? "" : "s"}`}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <NeoSpinner />
            </div>
          ) : jobs.length === 0 ? (
            <EmptyState
              title="No open positions."
              description="There are no job openings at the moment. Check back later, or send us a speculative application."
            />
          ) : (
            <div className="space-y-5">
              {jobs.map((job, i) => {
                const isOpen = expanded === job.id;
                return (
                  <Reveal key={job.id} delay={i * 70} direction="up">
                    <div
                      className={`border-2 border-void bg-acid transition-all duration-300 ${
                        isOpen
                          ? "shadow-[10px_10px_0_0_#3d84f7]"
                          : "shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_#3d84f7]"
                      }`}
                    >
                      <button
                        onClick={() => setExpanded(isOpen ? null : job.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-7"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            {typeBadge(job.type)}
                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-void/40">
                              Role {String(i + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <h2 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] uppercase leading-[0.92] text-void">
                            {job.title}
                          </h2>
                          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-cobalt">
                            {job.location && (
                              <span className="inline-flex items-center gap-1.5">
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                                {job.location}
                              </span>
                            )}
                            {job.deadline && (
                              <span className="inline-flex items-center gap-1.5 text-void/55">
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Apply by{" "}
                                {new Date(job.deadline).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </span>
                            )}
                          </div>
                          {job.description && (
                            <p className="mt-3 max-w-3xl font-grotesk text-sm leading-relaxed text-void/65 sm:text-base">
                              {job.description}
                            </p>
                          )}
                        </div>
                        <span
                          className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-void transition-all duration-300 ${
                            isOpen ? "rotate-180 bg-flare text-void" : "bg-void text-acid"
                          }`}
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                          </svg>
                        </span>
                      </button>

                      {isOpen && job.content && (
                        <div className="border-t-2 border-void p-5 sm:p-7">
                          <div className="border-2 border-void bg-bone p-5 sm:p-6">
                            <h3 className="kicker text-void/50">Full description</h3>
                            <p className="mt-3 whitespace-pre-wrap font-grotesk text-sm leading-relaxed text-void/75 sm:text-base">
                              {job.content}
                            </p>
                          </div>
                          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-void/45">
                              Posted{" "}
                              {new Date(job.createdAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </p>
                            <a
                              href={`mailto:careers@huwasal.com?subject=Application for ${encodeURIComponent(job.title)}`}
                              className="group inline-flex items-center justify-center gap-2.5 border-2 border-void bg-void px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                            >
                              Apply now
                              <svg
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.4}
                                aria-hidden="true"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                              </svg>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden border-t-2 border-void bg-void py-16 text-bone sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-flare/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-cobalt/25 blur-3xl" />
        <div className="relative mx-auto flex max-w-[100rem] flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <SectionLabel tone="dark">Speculative applications</SectionLabel>
            <h2 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.6rem,5.6vw,5rem)] uppercase leading-[0.86] text-bone">
              Don&apos;t see
              <br />
              <span className="text-acid">a fit?</span>
            </h2>
            <p className="mt-5 max-w-xl font-grotesk text-sm leading-relaxed text-bone/60 sm:text-base">
              We&apos;re always looking for passionate individuals. Send us your resume and we&apos;ll keep you in mind for future opportunities.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="mailto:careers@huwasal.com"
              className="group inline-flex items-center gap-3 border-2 border-void bg-acid px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-void shadow-[6px_6px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#3d84f7]"
            >
              Send open application
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.6}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 border-2 border-bone/30 px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
            >
              About HUWASAL
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
