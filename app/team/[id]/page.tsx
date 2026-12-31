"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { use } from "react";
import PageHero, { EmptyState, NeoSpinner, PageCta } from "@/app/components/page-hero";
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

function initials(name: string) {
  return name
    .split(" ")
    .filter((part) => !part.endsWith("."))
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");
}

export default function MemberDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [member, setMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/team/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => { setMember(data); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-bone">
        <NeoSpinner />
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-bone px-4 py-20">
        <EmptyState
          title="Team member not found."
          description="The profile you are looking for may have been moved or updated."
        />
        <Link
          href="/team"
          className="group inline-flex items-center gap-3 border-2 border-void bg-void px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-brutal transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to team
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="07"
        label="Our people"
        meta="Team member"
        backgroundImage={member.image}
        title={member.name}
        description={member.role}
      >
        <Link
          href="/team"
          className="inline-flex items-center gap-2.5 border-2 border-bone/30 px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          All team members
        </Link>
      </PageHero>

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal direction="right" className="lg:col-span-4">
              <div className="relative mx-auto max-w-sm lg:sticky lg:top-28 lg:max-w-none">
                <div className="absolute -left-2.5 -top-2.5 h-full w-full border-2 border-void bg-flare" />
                <div className="relative border-2 border-void bg-acid p-2.5 shadow-brutal-lg sm:p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-void bg-void text-bone">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-grid-dark opacity-80" />
                        <div className="absolute -right-10 top-6 h-48 w-48 rounded-full bg-flare/25 blur-3xl" />
                        <span className="absolute inset-0 flex items-center justify-center font-display text-8xl leading-none text-bone sm:text-9xl">
                          {initials(member.name)}
                        </span>
                        <span className="pointer-events-none absolute -bottom-14 -right-10 h-44 w-44 rounded-full border-2 border-bone/15" />
                        <span className="pointer-events-none absolute -bottom-6 -right-4 h-28 w-28 rounded-full border-2 border-bone/15" />
                      </>
                    )}
                    <span className="absolute bottom-3 left-3 right-3 flex items-center gap-2 border-2 border-void bg-acid px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-void">
                      <span className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-flare" />
                      <span className="truncate">{member.role}</span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={80} className="lg:col-span-8">
              <article className="border-2 border-void bg-acid p-6 shadow-brutal sm:p-10">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b-2 border-void/15 pb-5">
                  <SectionLabel tone="light">Biography</SectionLabel>
                  <span className="kicker text-void/45">HUWASAL · Team</span>
                </div>

                <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] uppercase leading-[0.9] text-void">
                  {member.name}
                </h2>
                <p className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-cobalt">
                  <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
                  {member.role}
                </p>

                <div className="mt-8 border-t-2 border-void/10 pt-8">
                  {member.bio ? (
                    <p className="whitespace-pre-line font-grotesk text-base leading-relaxed text-void/70">
                      {member.bio}
                    </p>
                  ) : (
                    <p className="font-grotesk text-base leading-relaxed text-void/55">
                      No biography available yet.
                    </p>
                  )}
                </div>

                {member.email && (
                  <div className="mt-8 flex flex-col gap-4 border-t-2 border-void/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="kicker text-void/45">Get in touch</p>
                      <p className="mt-1.5 font-grotesk text-sm font-bold text-void">{member.email}</p>
                    </div>
                    <a
                      href={`mailto:${member.email}`}
                      className="group inline-flex items-center justify-center gap-2.5 border-2 border-void bg-void px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                      Email
                    </a>
                  </div>
                )}
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        kicker="Work with us"
        title={
          <>
            Be part of
            <br />
            <span className="text-acid">the team.</span>
          </>
        }
        description="We are always looking for passionate people committed to dignity, equality and opportunity for all."
        primaryHref="/careers"
        primaryLabel="See open roles"
        secondaryHref="/team"
        secondaryLabel="Meet the team"
      />
    </div>
  );
}
