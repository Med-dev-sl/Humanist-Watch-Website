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
  { block: "bg-acid", ink: "text-void", ring: "border-acid", label: "text-acid", glow: "from-acid/30" },
  { block: "bg-flare", ink: "text-void", ring: "border-flare", label: "text-flare", glow: "from-flare/30" },
  { block: "bg-cobalt", ink: "text-bone", ring: "border-cobalt", label: "text-cobalt", glow: "from-cobalt/40" },
  { block: "bg-bone", ink: "text-void", ring: "border-bone", label: "text-bone", glow: "from-bone/20" },
  { block: "bg-acid", ink: "text-void", ring: "border-acid", label: "text-acid", glow: "from-acid/30" },
];

function ProgramIcon({ icon, className = "h-7 w-7" }: { icon: string | null; className?: string }) {
  const common = {
    className,
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.6,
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
      className="relative overflow-hidden border-y-2 border-void bg-carbon py-20 text-bone sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-acid/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-cobalt/20 blur-3xl" />

      <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="dark">04 / What we do</SectionLabel>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-6 text-balance font-display text-[clamp(3rem,6.4vw,6.2rem)] uppercase leading-[0.84] tracking-[0.005em] text-bone">
                Five fronts.
                <br />
                <span className="text-acid">One fight.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={140} className="max-w-sm">
            <p className="font-grotesk text-[15px] leading-relaxed text-bone/55">
              HUWASAL works in highly deprived and often isolated communities —
              turning local insight into lasting change across Sierra Leone.
            </p>
            <Link
              href="/programs"
              className="group mt-5 inline-flex items-center gap-3 border-2 border-bone/25 px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:bg-acid hover:text-void"
            >
              View all programs
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </Reveal>
        </div>

        {/* Explorer */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* List */}
          <div className="lg:col-span-6">
            <Reveal direction="right">
              <ul className="border-t-2 border-bone/15" role="tablist" aria-label="Programs">
                {programs.map((program, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <li key={program.id} className="border-b-2 border-bone/15">
                      <button
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIndex(i)}
                        onMouseEnter={() => setActiveIndex(i)}
                        className={`group relative flex w-full items-start gap-4 py-5 text-left transition-colors duration-300 sm:gap-6 sm:py-6 ${
                          isActive ? "bg-bone/[0.035]" : ""
                        }`}
                      >
                        <span
                          className={`absolute bottom-0 left-0 top-0 w-1 transition-all duration-500 ${
                            isActive ? "bg-acid" : "bg-transparent"
                          }`}
                        />
                        <span
                          className={`pl-3 font-display text-3xl leading-none transition-colors duration-300 sm:pl-4 sm:text-4xl ${
                            isActive ? "text-acid" : "text-bone/25 group-hover:text-bone/55"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block font-grotesk text-base font-bold leading-snug transition-all duration-300 sm:text-lg ${
                              isActive
                                ? "text-bone"
                                : "text-bone/45 group-hover:translate-x-1 group-hover:text-bone/85"
                            }`}
                          >
                            {program.title}
                          </span>
                          {isActive && (
                            <span className="mt-3 block animate-panel-in font-grotesk text-sm leading-relaxed text-bone/55 lg:hidden">
                              {program.description ||
                                (program.content ? program.content.slice(0, 220) : "")}
                            </span>
                          )}
                        </span>
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border-2 transition-all duration-300 ${
                            isActive
                              ? "rotate-45 border-acid bg-acid text-void"
                              : "border-bone/20 text-bone/40 group-hover:border-bone/50 group-hover:text-bone"
                          }`}
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Progress */}
              <div className="mt-7 flex items-center gap-2">
                {programs.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Show program ${i + 1}`}
                    className={`h-1.5 transition-all duration-500 ${
                      i === activeIndex ? "w-12 bg-acid" : "w-5 bg-bone/15 hover:bg-bone/35"
                    }`}
                  />
                ))}
                <span className="ml-auto font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-bone/35">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Preview panel */}
          <div className="lg:col-span-6">
            <Reveal direction="left" delay={90}>
              <div
                key={active.id}
                className="animate-panel-in relative border-2 border-bone/20 bg-void shadow-[10px_10px_0_0_rgba(217,255,67,0.85)]"
              >
                {/* Window chrome */}
                <div className="flex items-center justify-between border-b-2 border-bone/20 px-4 py-3">
                  <span className="kicker text-acid">
                    Focus_{String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 bg-flare" />
                    <span className="h-2.5 w-2.5 bg-acid" />
                    <span className="h-2.5 w-2.5 bg-bone/30" />
                  </span>
                </div>

                {/* Visual */}
                <div className="relative h-60 overflow-hidden border-b-2 border-bone/20 bg-carbon sm:h-72">
                  {active.image ? (
                    <>
                      <Image
                        src={active.image}
                        alt={active.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-void/85 via-void/10 to-transparent" />
                    </>
                  ) : (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${accent.glow} via-carbon to-carbon`} />
                      <div className="absolute inset-0 bg-grid-dark opacity-80" />
                      <div
                        className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[12rem] leading-none text-bone/[0.06] sm:text-[15rem]"
                        aria-hidden="true"
                      >
                        {String(activeIndex + 1).padStart(2, "0")}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`flex h-24 w-24 rotate-[-4deg] items-center justify-center border-2 border-void shadow-brutal-sm transition-transform duration-700 hover:rotate-0 sm:h-28 sm:w-28 ${accent.block} ${accent.ink}`}
                        >
                          <ProgramIcon icon={active.icon} className="h-12 w-12 sm:h-14 sm:w-14" />
                        </span>
                      </div>
                    </>
                  )}

                  <span
                    className={`absolute left-4 top-4 flex h-11 w-11 items-center justify-center border-2 border-void shadow-brutal-sm ${accent.block} ${accent.ink}`}
                  >
                    <ProgramIcon icon={active.icon} className="h-6 w-6" />
                  </span>
                </div>

                {/* Copy */}
                <div className="p-6 sm:p-8">
                  <h3 className="font-grotesk text-xl font-bold leading-snug text-bone sm:text-2xl">
                    {active.title}
                  </h3>
                  <p className="mt-3.5 font-grotesk text-[15px] leading-relaxed text-bone/60">
                    {description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t-2 border-bone/15 pt-6">
                    <Link
                      href={`/programs/${active.slug}`}
                      className="group inline-flex items-center gap-3 border-2 border-void bg-acid px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                    >
                      Explore this program
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => go(-1)}
                        aria-label="Previous program"
                        className="flex h-11 w-11 items-center justify-center border-2 border-bone/25 text-bone/70 transition-all duration-200 hover:border-acid hover:bg-acid hover:text-void"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => go(1)}
                        aria-label="Next program"
                        className="flex h-11 w-11 items-center justify-center border-2 border-bone/25 text-bone/70 transition-all duration-200 hover:border-acid hover:bg-acid hover:text-void"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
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
