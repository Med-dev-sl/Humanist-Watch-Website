"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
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

const FALLBACK_PROGRAMS: Program[] = [
  {
    id: "fallback-1",
    title: "Protection & Empowerment of Vulnerable Populations",
    slug: "protection-and-empowerment",
    description:
      "Protection and empowerment of vulnerable populations including women and girls against human rights abuse and exploitation.",
    content: null,
    image: null,
    icon: "shield",
  },
  {
    id: "fallback-2",
    title: "Economic Security for Women, Youth & Vulnerable Groups",
    slug: "enhancing-economic-security",
    description:
      "Better livelihood opportunities for the less privileged — through skills development, income-generating activities and employability empowerment.",
    content: null,
    image: null,
    icon: "currency",
  },
  {
    id: "fallback-3",
    title: "Supporting Communities for Social Cohesion",
    slug: "social-cohesion",
    description:
      "Building support for communities to interact freely as citizens, manage emerging conflict and shift discriminatory cultural norms.",
    content: null,
    image: null,
    icon: "handshake",
  },
  {
    id: "fallback-4",
    title: "Social Accountability & Citizens' Trust",
    slug: "social-accountability",
    description:
      "Monitoring access to services for citizens and building the momentum for healthy communities and progressive development outcomes.",
    content: null,
    image: null,
    icon: "chart",
  },
  {
    id: "fallback-5",
    title: "Child Protection & Child Personal Development",
    slug: "child-protection",
    description:
      "Community awareness, legal aid and educational support for vulnerable children — creating safe spaces where every child can thrive.",
    content: null,
    image: null,
    icon: "child",
  },
];

const accents = [
  { chip: "bg-gold text-ink", glow: "from-gold/40 via-gold/10 to-transparent", text: "text-gold" },
  { chip: "bg-sage text-cream", glow: "from-sage/45 via-sage/10 to-transparent", text: "text-sage-light" },
  { chip: "bg-coral text-cream", glow: "from-coral/40 via-coral/10 to-transparent", text: "text-coral" },
  { chip: "bg-primary-light text-cream", glow: "from-primary-light/50 via-primary-light/10 to-transparent", text: "text-primary-light" },
  { chip: "bg-gold-light text-ink", glow: "from-gold-light/40 via-gold-light/10 to-transparent", text: "text-gold-light" },
];

function ProgramIcon({ icon, className = "h-7 w-7" }: { icon: string | null; className?: string }) {
  const common = {
    className,
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.5,
    "aria-hidden": true,
  } as const;

  switch (icon) {
    case "shield":
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
        </svg>
      );
    case "currency":
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "handshake":
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
        </svg>
      );
    case "child":
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      );
  }
}

export default function Programs() {
  const [programs, setPrograms] = useState<Program[]>(FALLBACK_PROGRAMS);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetch("/api/programs")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Program[] | null) => {
        if (Array.isArray(data) && data.length > 0) {
          setPrograms(data.slice(0, 5));
          setActiveIndex(0);
        }
      })
      .catch(() => {});
  }, []);

  const count = programs.length;
  const active = programs[Math.min(activeIndex, count - 1)] ?? FALLBACK_PROGRAMS[0];
  const accent = accents[activeIndex % accents.length];
  const description =
    active.description || (active.content ? active.content.slice(0, 220) : "");

  const go = (dir: number) => {
    setActiveIndex((i) => (i + dir + count) % count);
  };

  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-ink py-20 text-cream sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-dots-cream opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 animate-blob rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] animate-blob rounded-full bg-sage/20 blur-3xl [animation-delay:-7s]" />

      <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="dark">What we do</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-balance font-heading text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.02em] text-cream">
                Programs that move{" "}
                <span className="italic text-gold">communities</span> forward.
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={160} className="lg:max-w-sm">
            <p className="text-[15px] leading-relaxed text-cream/55">
              HUWASAL works in highly deprived and often isolated communities —
              turning local insight into lasting change across Sierra Leone.
            </p>
            <Link
              href="/programs"
              className="group mt-5 inline-flex items-center gap-2.5 rounded-full border border-cream/20 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink"
            >
              View all programs
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </Reveal>
        </div>

        {/* Explorer */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* List */}
          <div className="lg:col-span-5">
            <Reveal direction="right">
              <ul className="border-t border-cream/10" role="tablist" aria-label="Programs">
                {programs.map((program, i) => {
                  const isActive = i === activeIndex;
                  const a = accents[i % accents.length];
                  return (
                    <li key={program.id} className="border-b border-cream/10">
                      <button
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIndex(i)}
                        onMouseEnter={() => setActiveIndex(i)}
                        className="group flex w-full items-center gap-4 py-4 text-left sm:gap-5 sm:py-5"
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-black tracking-wider transition-all duration-500 sm:h-9 sm:w-9 ${
                            isActive
                              ? "bg-gold text-ink"
                              : "border border-cream/15 text-cream/40 group-hover:border-cream/40 group-hover:text-cream"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`flex-1 font-heading text-lg font-semibold leading-snug transition-all duration-500 sm:text-[1.35rem] ${
                            isActive
                              ? "translate-x-1 text-cream"
                              : "text-cream/45 group-hover:translate-x-1 group-hover:text-cream/80"
                          }`}
                        >
                          {program.title}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                            isActive
                              ? `${a.text} translate-x-0 opacity-100`
                              : "-translate-x-2 text-cream/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }`}
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </span>
                      </button>

                      {/* Mobile active description */}
                      {isActive && (
                        <p className="animate-panel-in pb-5 pl-12 pr-2 text-sm leading-relaxed text-cream/55 sm:pl-14 lg:hidden">
                          {description}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Progress bars */}
              <div className="mt-7 flex items-center gap-2">
                {programs.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Show program ${i + 1}`}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === activeIndex ? "w-10 bg-gold" : "w-4 bg-cream/15 hover:bg-cream/35"
                    }`}
                  />
                ))}
                <span className="ml-auto text-[11px] font-bold uppercase tracking-[0.2em] text-cream/35">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7">
            <Reveal direction="left" delay={90}>
              <div
                key={active.id}
                className="animate-panel-in relative overflow-hidden rounded-[2rem] border border-cream/10 bg-cream/[0.04] p-3 backdrop-blur-sm sm:rounded-[2.5rem] sm:p-4"
              >
                <div className="relative h-56 overflow-hidden rounded-[1.5rem] sm:h-64 lg:h-72 sm:rounded-[1.9rem]">
                  {active.image ? (
                    <>
                      <Image
                        src={active.image}
                        alt={active.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                    </>
                  ) : (
                    <>
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${accent.glow} to-ink`}
                      />
                      <div className="absolute inset-0 bg-dots-cream opacity-40" />
                      <div
                        className={`absolute -right-8 -top-10 select-none font-heading text-[11rem] font-bold leading-none text-cream/[0.05] sm:text-[14rem]`}
                      >
                        {String(activeIndex + 1).padStart(2, "0")}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`flex h-24 w-24 items-center justify-center rounded-[2rem] shadow-2xl transition-transform duration-700 group-hover:scale-105 sm:h-28 sm:w-28 ${accent.chip}`}
                        >
                          <ProgramIcon icon={active.icon} className="h-11 w-11 sm:h-12 sm:w-12" />
                        </span>
                      </div>
                      <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/10 sm:h-60 sm:w-60" />
                      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cream/10 sm:h-80 sm:w-80" />
                    </>
                  )}

                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-cream/15 bg-ink/50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/80 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    Focus area {String(activeIndex + 1).padStart(2, "0")}
                  </div>

                  <span
                    className={`absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl shadow-lg sm:h-12 sm:w-12 ${accent.chip}`}
                  >
                    <ProgramIcon icon={active.icon} className="h-6 w-6" />
                  </span>
                </div>

                <div className="px-3 pb-4 pt-6 sm:px-6 sm:pb-6 sm:pt-7">
                  <h3 className="max-w-xl font-heading text-2xl font-semibold leading-tight text-cream sm:text-[1.9rem]">
                    {active.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-cream/60">
                    {description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-5">
                    <Link
                      href={`/programs/${active.slug}`}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
                    >
                      Explore this program
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => go(-1)}
                        aria-label="Previous program"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => go(1)}
                        aria-label="Next program"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
