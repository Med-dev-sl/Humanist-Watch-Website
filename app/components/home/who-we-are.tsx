"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type OrgData = {
  whoWeAre: string | null;
  mission: string | null;
  vision: string | null;
};

const FALLBACK_WHO_WE_ARE =
  "Humanist Watch Salone (HUWASAL) is a human rights and development organisation committed to empowering marginalized groups — including women, youth, children, and persons with different abilities — to determine their own choices and influence social change. Established in 2003 and registered in Sierra Leone, we work through grassroots initiatives to promote equality, good governance and sustainable development.";

const FALLBACK_MISSION =
  "To empower marginalized communities by promoting human rights, social and environmental justice, and sustainable development — creating a society where everyone can realise their full potential and participate in decisions that shape their lives.";

const FALLBACK_VISION =
  "A poverty-free Sierra Leone where women, children, youth and persons with different abilities are empowered to reach their full potential and meaningfully contribute to development in their communities.";

function extractBrief(text: string): string {
  const lines = text.split("\n").filter(Boolean);
  const start = lines.findIndex(
    (l) => l.toLowerCase().includes("who we are") || l.toLowerCase().includes("huwasal")
  );
  const relevant = start >= 0 ? lines.slice(start + 1) : lines;
  const joined = relevant.join(" ").trim();
  return joined.length > 360 ? joined.slice(0, 360).trimEnd() + "…" : joined;
}

function extractStatement(text: string | null, heading: string, fallback: string): string {
  if (!text) return fallback;
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const filtered = lines.filter(
    (l) => !l.toLowerCase().startsWith(heading.toLowerCase()) && l.toLowerCase() !== "our mission" && l.toLowerCase() !== "our vision"
  );
  const joined = filtered.join(" ").replace(/\s+/g, " ").trim();
  if (!joined) return fallback;
  return joined.length > 420 ? joined.slice(0, 420).trimEnd() + "…" : joined;
}

const tabs = ["mission", "vision"] as const;
type Tab = (typeof tabs)[number];

export default function WhoWeAre() {
  const [org, setOrg] = useState<OrgData | null>(null);
  const [tab, setTab] = useState<Tab>("mission");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setOrg(data);
      })
      .catch(() => {});
  }, []);

  const brief = org?.whoWeAre ? extractBrief(org.whoWeAre) : FALLBACK_WHO_WE_ARE;
  const mission = extractStatement(org?.mission ?? null, "mission", FALLBACK_MISSION);
  const vision = extractStatement(org?.vision ?? null, "vision", FALLBACK_VISION);
  const statement = tab === "mission" ? mission : vision;

  return (
    <section className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-gold/[0.09] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sage/[0.12] blur-3xl" />

      <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          {/* Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel>Who we are</SectionLabel>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-6 text-balance font-heading text-[clamp(2.4rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
                A movement rooted in{" "}
                <span className="relative inline-block italic text-coral">
                  community.
                  <svg
                    className="absolute -bottom-2 left-0 h-3 w-full text-gold"
                    viewBox="0 0 200 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8.5C38 2.5 78 2 112 6.5c28 3.7 56 3 86-2.5"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft/80 sm:text-[17px]">
                {brief}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 rounded-3xl border border-ink/10 bg-white/70 p-5 shadow-sm backdrop-blur sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {tabs.map((t) => {
                    const active = tab === t;
                    return (
                      <button
                        key={t}
                        onClick={() => setTab(t)}
                        aria-pressed={active}
                        className={`relative rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                          active
                            ? "bg-ink text-cream shadow-sm"
                            : "text-ink/50 hover:bg-ink/5 hover:text-ink"
                        }`}
                      >
                        {active && (
                          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gold align-middle" />
                        )}
                        Our {t}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 min-h-[7.5rem] sm:min-h-[6.5rem]">
                  <p
                    key={tab}
                    className="animate-panel-in text-[15px] leading-relaxed text-ink-soft/85"
                  >
                    {statement}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary"
                >
                  Our full story
                  <svg className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="link-sweep inline-flex items-center gap-2 px-2 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-ink"
                >
                  Get in touch
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="lg:col-span-6">
            <Reveal direction="left" delay={120}>
              <div className="relative mx-auto w-full max-w-[34rem]">
                <div className="pointer-events-none absolute -right-6 -top-8 h-36 w-36 rounded-full border border-dashed border-ink/20 sm:h-44 sm:w-44" />
                <div className="pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-3xl bg-gold/80 sm:h-32 sm:w-32" />

                <div className="group relative overflow-hidden rounded-[2.5rem] border border-ink/10 bg-gradient-to-br from-sage-light via-paper to-gold/30 p-6 shadow-soft sm:p-9">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gold/25 blur-2xl" />
                  <div className="pointer-events-none absolute left-6 top-6 flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                    People at the centre
                  </div>

                  <div className="relative mt-10 mx-auto w-full">
                    <Image
                      src="/volunteer.png"
                      alt="Illustration of six community volunteers celebrating together"
                      width={612}
                      height={345}
                      sizes="(max-width: 1024px) 90vw, 34rem"
                      className="h-auto w-full drop-shadow-sm transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="relative mt-4 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
                    <p className="max-w-[16rem] font-heading text-lg font-semibold leading-snug text-ink sm:text-xl">
                      Every helping hand uplifts a community.
                    </p>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-500 group-hover:rotate-[-45deg]">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Since 2003 card */}
                <div className="absolute -bottom-7 -left-2 z-10 w-40 rounded-2xl border border-ink/10 bg-paper p-4 shadow-card sm:-left-8 sm:w-44 sm:p-5">
                  <p className="font-heading text-4xl font-bold leading-none text-ink sm:text-[2.75rem]">
                    2003
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/50">
                    Founded in Kenema, Sierra Leone
                  </p>
                </div>

                {/* Advisory card */}
                <div className="absolute -right-3 -top-5 z-10 hidden animate-float-soft items-center gap-3 rounded-2xl border border-ink/10 bg-ink px-4 py-3 text-cream shadow-card sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-xs font-bold">7-member advisory board</span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-cream/50">
                      Locally governed
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
