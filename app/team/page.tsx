"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import PageHero, { EmptyState, NeoSpinner } from "@/app/components/page-hero";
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

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/team")
      .then((r) => r.json())
      .then((data) => { setMembers(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="07"
        label="Our people"
        meta="Kenema · Sierra Leone"
        title={
          <>
            Meet the
            <br />
            <span className="text-flare">team.</span>
          </>
        }
        description="Dedicated individuals working together to empower communities and drive positive change across Sierra Leone."
      />

      <section className="relative overflow-hidden border-b-2 border-void bg-carbon py-16 text-bone sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
        <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-flare/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cobalt/25 blur-3xl" />

        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-bone/15 pb-4">
            <Reveal>
              <SectionLabel tone="dark">The people behind the progress</SectionLabel>
            </Reveal>
            <span className="kicker text-bone/40">
              {loading ? "Loading team…" : `${String(members.length).padStart(2, "0")} team member${members.length === 1 ? "" : "s"}`}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <NeoSpinner />
            </div>
          ) : members.length === 0 ? (
            <EmptyState
              title="No team members yet."
              description="Our team profiles are being updated. Check back soon to meet the people behind the work."
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {members.map((member, i) => {
                const tone = tones[i % tones.length];
                return (
                  <Reveal key={member.id} delay={i * 70} direction="up" className="h-full">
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
                        <h2 className="font-grotesk text-lg font-bold leading-tight text-bone transition-colors duration-300 group-hover:text-acid">
                          {member.name}
                        </h2>
                        {member.bio && (
                          <p className="mt-2 line-clamp-2 font-grotesk text-sm leading-relaxed text-bone/50">
                            {member.bio}
                          </p>
                        )}
                        <div className="mt-auto flex items-center justify-between border-t-2 border-bone/10 pt-4">
                          <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone/70 transition-colors group-hover:text-acid">
                            View profile
                          </span>
                          <span className="flex h-8 w-8 items-center justify-center border-2 border-bone/20 text-bone transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-void">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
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
          )}
        </div>
      </section>
    </div>
  );
}
