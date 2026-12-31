"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { use } from "react";
import PageHero, { EmptyState, NeoSpinner, PageCta } from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type Program = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  image: string | null;
  icon: string | null;
};

function formatContent(text: string | null): { heading: string; body: string[] }[] {
  if (!text) return [];
  const blocks: { heading: string; body: string[] }[] = [];
  const lines = text.split("\n").filter(Boolean);
  let current: { heading: string; body: string[] } | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (
      !trimmed.endsWith(".") &&
      !trimmed.endsWith(":") &&
      trimmed === trimmed.toUpperCase() &&
      trimmed.length > 0 &&
      trimmed.length < 100
    ) {
      if (current) blocks.push(current);
      current = { heading: trimmed, body: [] };
    } else if (trimmed.endsWith(":") && trimmed.length < 100) {
      if (current) blocks.push(current);
      current = { heading: trimmed.replace(":", ""), body: [] };
    } else {
      if (!current) current = { heading: "", body: [] };
      current.body.push(trimmed);
    }
  }
  if (current) blocks.push(current);
  if (blocks.length === 0) blocks.push({ heading: "", body: lines });
  return blocks;
}

export default function ProgramDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [program, setProgram] = useState<Program | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/programs/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => { setProgram(data); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-bone">
        <NeoSpinner />
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-bone px-4 py-20">
        <EmptyState
          title="Program not found."
          description="The program you are looking for may have been moved or unpublished."
        />
        <Link
          href="/programs"
          className="group inline-flex items-center gap-3 border-2 border-void bg-void px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-brutal transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to programs
        </Link>
      </div>
    );
  }

  const blocks = formatContent(program.content);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="03"
        label="Program detail"
        meta="Our work · Sierra Leone"
        backgroundImage={program.image}
        title={program.title}
        description={program.description ?? undefined}
      >
        <Link
          href="/programs"
          className="inline-flex items-center gap-2.5 border-2 border-bone/30 px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          All programs
        </Link>
      </PageHero>

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal direction="up" className="lg:col-span-8">
              <article className="border-2 border-void bg-acid p-6 shadow-brutal sm:p-10">
                <div className="mb-8 flex items-center gap-3 border-b-2 border-void/15 pb-5">
                  <span className="kicker inline-flex items-center gap-2.5 border-2 border-void bg-void px-3 py-1.5 text-acid">
                    <span className="inline-block h-1.5 w-1.5 animate-blink bg-flare" />
                    Overview
                  </span>
                  <span className="kicker hidden text-void/45 sm:block">Program brief</span>
                </div>

                <div className="space-y-8">
                  {blocks.length > 0 ? (
                    blocks.map((block, i) => (
                      <div key={i} className={i > 0 ? "border-t-2 border-void/10 pt-8" : ""}>
                        {block.heading && (
                          <h2 className="mb-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] uppercase leading-[0.95] text-void">
                            {block.heading}
                          </h2>
                        )}
                        <div className="space-y-4">
                          {block.body.map((p, j) => (
                            <p key={j} className="font-grotesk text-base leading-relaxed text-void/70">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="font-grotesk text-base leading-relaxed text-void/70">
                      More details about this program are coming soon. Get in touch with our team to learn how you can support this work.
                    </p>
                  )}
                </div>
              </article>
            </Reveal>

            <Reveal direction="left" delay={100} className="lg:col-span-4">
              <aside className="space-y-6 lg:sticky lg:top-28">
                <div className="relative overflow-hidden border-2 border-void bg-void p-7 text-bone shadow-[8px_8px_0_0_#3d84f7]">
                  <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-flare/25 blur-3xl" />
                  <div className="relative">
                    <SectionLabel tone="dark">Get involved</SectionLabel>
                    <h2 className="mt-5 font-display text-3xl uppercase leading-[0.9] text-bone">
                      Back this
                      <br />
                      <span className="text-acid">program.</span>
                    </h2>
                    <p className="mt-4 font-grotesk text-sm leading-relaxed text-bone/60">
                      Your support helps us continue this work and reach more communities across Sierra Leone.
                    </p>
                    <div className="mt-7 flex flex-col gap-3">
                      <Link
                        href="/donate"
                        className="group inline-flex items-center justify-between gap-3 border-2 border-void bg-acid px-5 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                      >
                        Donate now
                        <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-between gap-3 border-2 border-bone/30 px-5 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
                      >
                        Talk to our team
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="border-2 border-void bg-acid p-6 shadow-brutal">
                  <h3 className="kicker text-void/50">At a glance</h3>
                  <ul className="mt-4 space-y-3 font-grotesk text-sm text-void/75">
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rotate-45 bg-flare" />
                      Community-led, rights-based approach
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rotate-45 bg-flare" />
                      Working across Sierra Leone since 2003
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rotate-45 bg-flare" />
                      Open to volunteers, partners and supporters
                    </li>
                  </ul>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        kicker="Support our work"
        title={
          <>
            Keep this work
            <br />
            <span className="text-acid">moving.</span>
          </>
        }
        description="Your support helps us continue these programs and reach more communities in need."
        primaryHref="/donate"
        primaryLabel="Donate now"
        secondaryHref="/programs"
        secondaryLabel="All programs"
      />
    </div>
  );
}
