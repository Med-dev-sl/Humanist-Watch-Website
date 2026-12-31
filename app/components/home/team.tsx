"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  image: string | null;
  email: string | null;
};

const FALLBACK_TEAM: TeamMember[] = [
  {
    id: "team-1",
    name: "Dr. Fatmata Kamara",
    role: "Executive Director",
    bio: "Founding Executive Director with over 20 years of experience in human rights advocacy and community development.",
    image: null,
    email: null,
  },
  {
    id: "team-2",
    name: "Mohamed Sesay",
    role: "Programs Director",
    bio: "Oversees the design, implementation and monitoring of all HUWASAL programs across Sierra Leone.",
    image: null,
    email: null,
  },
  {
    id: "team-3",
    name: "Hawa Bangura",
    role: "Finance & Admin Manager",
    bio: "Certified accountant ensuring transparency, accountability and compliance across all organisational activities.",
    image: null,
    email: null,
  },
  {
    id: "team-4",
    name: "Alhaji Koroma",
    role: "Field Operations Coordinator",
    bio: "Coordinates field operations across five districts, building trust with communities and local leaders.",
    image: null,
    email: null,
  },
];

const tones = [
  { bg: "bg-acid", ink: "text-void", shadow: "hover:shadow-[10px_10px_0_0_#ffffff]" },
  { bg: "bg-flare", ink: "text-void", shadow: "hover:shadow-[10px_10px_0_0_#3d84f7]" },
  { bg: "bg-cobalt", ink: "text-bone", shadow: "hover:shadow-[10px_10px_0_0_#1d4ed8]" },
  { bg: "bg-bone", ink: "text-void", shadow: "hover:shadow-[10px_10px_0_0_#f4f7fb]" },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter((part) => !part.endsWith("."))
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");
}

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>(FALLBACK_TEAM);

  useEffect(() => {
    fetch("/api/team")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: TeamMember[] | null) => {
        if (Array.isArray(data) && data.length > 0) setMembers(data);
      })
      .catch(() => {});
  }, []);

  const shown = members.slice(0, 4);

  return (
    <section className="relative overflow-hidden border-b-2 border-void bg-carbon py-20 text-bone sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-acid/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-flare/15 blur-3xl" />

      <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="dark">07 / Our people</SectionLabel>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-6 text-balance font-display text-[clamp(3rem,6.2vw,6rem)] uppercase leading-[0.84] tracking-[0.005em] text-bone">
                The people behind
                <br />
                the <span className="text-acid">progress.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={140} className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-sm font-grotesk text-[15px] leading-relaxed text-bone/55">
              Dedicated professionals and community advocates working tirelessly
              to empower communities across Sierra Leone.
            </p>
            <Link
              href="/team"
              className="group inline-flex items-center gap-3 border-2 border-bone/25 px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:bg-acid hover:text-void"
            >
              View full team
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {shown.map((member, i) => {
            const tone = tones[i % tones.length];
            return (
              <Reveal key={member.id} delay={i * 90} direction="up">
                <Link
                  href={`/team/${member.id}`}
                  className={`group flex h-full flex-col border-2 border-bone/20 bg-void p-2.5 transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-acid ${tone.shadow}`}
                >
                  <div className={`relative aspect-[4/5] w-full overflow-hidden border-2 border-void ${tone.bg} ${tone.ink}`}>
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-grid-light opacity-40 mix-blend-overlay" />
                        <span className="absolute inset-0 flex items-center justify-center font-display text-7xl leading-none tracking-tight transition-transform duration-700 ease-out group-hover:scale-110 sm:text-8xl">
                          {initials(member.name)}
                        </span>
                        <span className="pointer-events-none absolute -bottom-14 -right-10 h-40 w-40 rounded-full border-2 border-current opacity-15" />
                        <span className="pointer-events-none absolute -bottom-6 -right-4 h-24 w-24 rounded-full border-2 border-current opacity-15" />
                      </>
                    )}

                    <span className="absolute left-2.5 top-2.5 flex h-8 w-8 items-center justify-center border-2 border-void bg-void font-mono text-[10px] font-bold text-acid">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute right-2.5 top-2.5 flex h-9 w-9 translate-y-1 items-center justify-center border-2 border-void bg-void text-acid opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H8m9 0v9" />
                      </svg>
                    </span>
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 inline-flex w-fit max-w-[calc(100%-1.25rem)] items-center gap-1.5 border-2 border-void bg-bone px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-void">
                      <span className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-flare" />
                      <span className="truncate">{member.role}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                    <h3 className="font-grotesk text-lg font-bold leading-tight text-bone transition-colors duration-300 group-hover:text-acid">
                      {member.name}
                    </h3>
                    {member.bio && (
                      <p className="mt-2 line-clamp-2 font-grotesk text-sm leading-relaxed text-bone/50">
                        {member.bio}
                      </p>
                    )}
                    <div className="mt-5 flex items-center justify-between border-t-2 border-bone/15 pt-3.5">
                      <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-bone/55 transition-colors group-hover:text-bone">
                        View profile
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center border-2 border-bone/20 text-bone transition-all duration-300 group-hover:translate-x-1 group-hover:border-acid group-hover:bg-acid group-hover:text-void">
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
