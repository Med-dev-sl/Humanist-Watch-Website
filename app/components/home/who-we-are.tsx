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
    (l) =>
      !l.toLowerCase().startsWith(heading.toLowerCase()) &&
      l.toLowerCase() !== "our mission" &&
      l.toLowerCase() !== "our vision"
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
    <section className="relative overflow-hidden border-b-2 border-void bg-bone text-void">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />

      {/* Giant background word */}
      <div
        className="pointer-events-none absolute -right-6 top-6 select-none font-display text-[clamp(6rem,17vw,15rem)] uppercase leading-none text-stroke-void-soft"
        aria-hidden="true"
      >
        WHO.
      </div>

      <div className="relative mx-auto max-w-[100rem] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* Copy */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Reveal>
              <SectionLabel tone="light">03 / Who we are</SectionLabel>
            </Reveal>

            <Reveal delay={70}>
              <h2 className="mt-6 text-balance font-display text-[clamp(2.8rem,5.6vw,5.4rem)] uppercase leading-[0.86] tracking-[0.005em]">
                A movement rooted in{" "}
                <span className="relative inline-block">
                  <span className="absolute inset-x-[-0.06em] bottom-[0.06em] top-[0.14em] -z-0 -rotate-1 bg-flare" />
                  <span className="relative z-10">community.</span>
                </span>
              </h2>
            </Reveal>

            <Reveal delay={130}>
              <p className="mt-8 max-w-2xl font-grotesk text-base leading-relaxed text-void/70 sm:text-[17px]">
                {brief}
              </p>
            </Reveal>

            {/* Mission / Vision switcher */}
            <Reveal delay={190}>
              <div className="mt-10 border-2 border-void bg-white shadow-brutal">
                <div className="flex border-b-2 border-void">
                  {tabs.map((t) => {
                    const active = tab === t;
                    return (
                      <button
                        key={t}
                        onClick={() => setTab(t)}
                        aria-pressed={active}
                        className={`relative flex flex-1 items-center justify-center gap-2.5 px-4 py-4 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 sm:text-xs ${
                          active
                            ? "bg-void text-acid"
                            : "bg-bone text-void/55 hover:bg-flare/15 hover:text-void"
                        }`}
                      >
                        <span
                          className={`inline-block h-2 w-2 transition-colors ${
                            active ? "bg-flare" : "bg-void/25"
                          }`}
                        />
                        Our {t}
                        {t === "mission" && (
                          <span className="ml-1 hidden font-mono text-[9px] opacity-50 sm:inline">
                            [M]
                          </span>
                        )}
                        {t === "vision" && (
                          <span className="ml-1 hidden font-mono text-[9px] opacity-50 sm:inline">
                            [V]
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="relative min-h-[9.5rem] p-6 sm:p-8">
                  <span className="pointer-events-none absolute right-4 top-3 select-none font-display text-5xl leading-none text-flare">
                    &ldquo;
                  </span>
                  <p
                    key={tab}
                    className="animate-panel-in max-w-2xl font-grotesk text-[15px] leading-relaxed text-void/80 sm:text-base"
                  >
                    {statement}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 border-2 border-void bg-void px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-acid shadow-[6px_6px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#3d84f7]"
                >
                  Our full story
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 border-b-2 border-void pb-1 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-void transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  Get in touch
                  <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H8m9 0v9" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Collage */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <Reveal direction="left" delay={100}>
              <div className="relative mx-auto w-full max-w-[28rem] pb-10 pl-4 pr-4 sm:pl-8">
                {/* Acid block behind */}
                <div className="absolute -left-1 top-8 h-[72%] w-[74%] border-2 border-void bg-flare sm:left-2" />
                <div className="absolute -right-1 bottom-6 h-28 w-28 rotate-6 border-2 border-void bg-void sm:right-0 sm:h-36 sm:w-36" />

                {/* Main illustration card */}
                <div className="relative rotate-[-2deg] border-2 border-void bg-white p-2.5 shadow-brutal transition-transform duration-500 hover:rotate-0 sm:p-3">
                  <div className="flex items-center justify-between border-b-2 border-void px-1 pb-2.5">
                    <span className="kicker text-void">People at the centre</span>
                    <span className="flex gap-1">
                      <span className="h-2 w-2 bg-void" />
                      <span className="h-2 w-2 bg-flare" />
                      <span className="h-2 w-2 bg-void/25" />
                    </span>
                  </div>
                  <div className="relative mt-2.5 overflow-hidden bg-gradient-to-br from-acid/50 via-bone to-flare/20 p-4 sm:p-6">
                    <Image
                      src="/volunteer.png"
                      alt="Illustration of six community volunteers celebrating together"
                      width={612}
                      height={345}
                      sizes="(max-width: 1024px) 90vw, 30rem"
                      className="h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-3 border-t-2 border-void bg-void px-3 py-2.5 text-bone">
                    <p className="font-grotesk text-xs font-bold uppercase tracking-[0.1em]">
                      Every hand uplifts a community.
                    </p>
                    <span className="font-display text-2xl leading-none text-acid">06</span>
                  </div>
                </div>

                {/* Since 2003 sticker card */}
                <div className="absolute -bottom-1 -left-1 z-10 w-40 rotate-[-4deg] border-2 border-void bg-flare p-4 text-void shadow-brutal-sm sm:-left-4 sm:w-44 sm:p-5">
                  <p className="font-display text-5xl leading-[0.82]">2003</p>
                  <p className="kicker mt-2 text-void/80">Founded in Kenema, Sierra Leone</p>
                </div>

                {/* Advisory card */}
                <div className="absolute -right-3 top-2 z-10 hidden rotate-[4deg] border-2 border-void bg-void px-4 py-3 text-bone shadow-brutal-flare sm:block">
                  <p className="kicker text-acid">Locally governed</p>
                  <p className="mt-1 font-grotesk text-xs font-bold">
                    7-member advisory board
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
