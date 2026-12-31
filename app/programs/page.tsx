"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import PageHero, { EmptyState, NeoSpinner } from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type Program = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  image: string | null;
  icon: string | null;
};

const iconMap: Record<string, React.ReactNode> = {
  shield: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  currency: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  handshake: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
    </svg>
  ),
  chart: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  child: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
};

function getIcon(icon: string | null): React.ReactNode {
  if (icon && iconMap[icon]) return iconMap[icon];
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  );
}

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/programs")
      .then((r) => r.json())
      .then((data) => { setPrograms(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="03"
        label="Programs & projects"
        meta="Rights · Livelihoods · Protection"
        title={
          <>
            Programs &amp;
            <br />
            <span className="text-flare">projects.</span>
          </>
        }
        description="Discover our initiatives that empower marginalized communities and drive sustainable change across Sierra Leone."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-void pb-4">
            <Reveal>
              <SectionLabel tone="light">What we do</SectionLabel>
            </Reveal>
            <span className="kicker text-void/50">
              {loading ? "Loading programs…" : `${String(programs.length).padStart(2, "0")} active program${programs.length === 1 ? "" : "s"}`}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <NeoSpinner />
            </div>
          ) : programs.length === 0 ? (
            <EmptyState
              title="No programs yet."
              description="No programs have been published yet. Check back soon for updates on our work across Sierra Leone."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {programs.map((program, i) => (
                <Reveal key={program.id} delay={i * 70} direction="up" className="h-full">
                  <Link
                    href={`/programs/${program.slug}`}
                    className="group flex h-full flex-col border-2 border-void bg-acid shadow-brutal transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_#3d84f7]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-void bg-void">
                      {program.image ? (
                        <Image
                          src={program.image}
                          alt={program.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-grid-dark opacity-80" />
                          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-flare/25 blur-3xl" />
                          <span className="absolute inset-0 flex items-center justify-center font-display text-[6rem] leading-none text-bone/[0.08]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-5deg] items-center justify-center border-2 border-void bg-flare text-void transition-transform duration-500 group-hover:rotate-0">
                            {getIcon(program.icon)}
                          </span>
                        </>
                      )}
                      <span className="absolute left-3 top-3 border-2 border-void bg-acid px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-void">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-void bg-void text-acid">
                          {getIcon(program.icon)}
                        </span>
                        <span className="kicker text-cobalt">Program</span>
                      </div>
                      <h2 className="font-display text-[1.7rem] uppercase leading-[0.95] text-void transition-colors duration-300 group-hover:text-cobalt sm:text-3xl">
                        {program.title}
                      </h2>
                      {program.description && (
                        <p className="mt-3 line-clamp-4 font-grotesk text-sm leading-relaxed text-void/65">
                          {program.description}
                        </p>
                      )}
                      <div className="mt-auto flex items-center justify-between border-t-2 border-void/15 pt-4">
                        <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void">
                          Explore program
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center border-2 border-void bg-void text-acid transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-flare group-hover:text-void">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
