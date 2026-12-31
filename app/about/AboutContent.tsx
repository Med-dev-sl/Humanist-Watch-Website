"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import LoadingSpinner from "@/app/components/loading-spinner";
import PageHero, { PageCta } from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";
import TiltCard from "@/app/components/tilt-card";

type Section = {
  id: string;
  title: string;
  content: string | null;
  image: string | null;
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
      trimmed.length < 80
    ) {
      if (current) blocks.push(current);
      current = { heading: trimmed, body: [] };
    } else if (
      trimmed.endsWith(":") &&
      trimmed.length < 80
    ) {
      if (current) blocks.push(current);
      current = { heading: trimmed.replace(":", ""), body: [] };
    } else {
      if (!current) {
        current = { heading: "", body: [] };
      }
      current.body.push(trimmed);
    }
  }
  if (current) blocks.push(current);

  if (blocks.length === 0) {
    blocks.push({ heading: "", body: lines });
  }

  return blocks;
}

function ImagePanel({
  src,
  alt,
  badge,
  fallbackLabel,
  className = "",
}: {
  src: string | null;
  alt: string;
  badge: string;
  fallbackLabel: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -right-2.5 -top-2.5 h-full w-full border-2 border-void bg-flare" />
      <TiltCard className="relative">
        <div className="border-2 border-void bg-acid p-2.5 shadow-brutal-lg">
          <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-void bg-void">
            {src ? (
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.05]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <>
                <div className="absolute inset-0 bg-grid-dark opacity-80" />
                <div className="absolute -right-10 top-6 h-48 w-48 rounded-full bg-flare/25 blur-3xl" />
                <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-20 w-20 rotate-[-4deg] items-center justify-center border-2 border-bone/20 bg-carbon text-flare">
                    <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21m0 0h15M3 21h15" />
                    </svg>
                  </span>
                  <span className="kicker text-bone/50">{fallbackLabel}</span>
                </div>
              </>
            )}
            <span className="absolute bottom-3 left-3 z-10 border-2 border-void bg-acid px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void">
              {badge}
            </span>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

export default function AboutContent() {
  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => { setOrg(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-bone">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const sections: Section[] = [
    { id: "who-we-are", title: "Who We Are", content: org?.whoWeAre ?? null, image: org?.whoWeAreImage ?? null },
    { id: "mission", title: "Our Mission", content: org?.mission ?? null, image: org?.missionImage ?? null },
    { id: "vision", title: "Our Vision", content: org?.vision ?? null, image: org?.visionImage ?? null },
    { id: "history", title: "Our History", content: org?.history ?? null, image: org?.historyImage ?? null },
    { id: "what-we-do", title: "What We Do", content: org?.whatWeDo ?? null, image: org?.whatWeDoImage ?? null },
  ];

  const whoWeAreSection = sections.find((s) => s.id === "who-we-are");
  const missionSection = sections.find((s) => s.id === "mission");
  const visionSection = sections.find((s) => s.id === "vision");
  const historySection = sections.find((s) => s.id === "history");

  const whoBlocks = formatContent(whoWeAreSection?.content ?? null);
  const missionBlocks = formatContent(missionSection?.content ?? null);
  const visionBlocks = formatContent(visionSection?.content ?? null);
  const historyBlocks = formatContent(historySection?.content ?? null);
  const whatBlocks = formatContent(org?.whatWeDo ?? null);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="02"
        label="About us"
        meta="Kenema · Sierra Leone · Est. 2003"
        title={
          <>
            Know us
            <br />
            <span className="text-flare">better.</span>
          </>
        }
        description="Discover our journey, our mission, and the impact we create together in communities across Sierra Leone."
      />

      {/* Who We Are */}
      {whoBlocks.length > 0 && (
        <section className="relative overflow-hidden border-b-2 border-void bg-bone py-20 sm:py-24 lg:py-28">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
          <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 lg:order-1 lg:col-span-7">
                <Reveal>
                  <SectionLabel tone="light">Who we are</SectionLabel>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="mt-6 text-balance font-display text-[clamp(2.6rem,5.2vw,5rem)] uppercase leading-[0.86] tracking-[0.005em] text-void">
                    A movement rooted
                    <br />
                    in <span className="text-cobalt">community.</span>
                  </h2>
                </Reveal>
                <div className="mt-8 space-y-6">
                  {whoBlocks.map((block, i) => (
                    <Reveal key={i} delay={120 + i * 60}>
                      {block.heading && (
                        <h3 className="mb-2 font-grotesk text-lg font-bold uppercase tracking-[0.06em] text-void">
                          {block.heading}
                        </h3>
                      )}
                      <div className="space-y-3">
                        {block.body.map((p, j) => (
                          <p key={j} className="font-grotesk text-[15px] leading-relaxed text-void/70 sm:text-base">
                            {p}
                          </p>
                        ))}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-5">
                <Reveal direction="left" delay={120}>
                  <ImagePanel
                    src={whoWeAreSection?.image ?? null}
                    alt="Who We Are"
                    badge="Est. 2003 · Kenema"
                    fallbackLabel="Photo coming soon"
                    className="mx-auto max-w-md lg:ml-auto lg:mr-0"
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mission & Vision */}
      {(missionBlocks.length > 0 || visionBlocks.length > 0) && (
        <section className="relative overflow-hidden border-b-2 border-void bg-void py-20 text-bone sm:py-24 lg:py-28">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
          <div className="pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-flare/20 blur-3xl" />
          <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <Reveal>
                  <SectionLabel tone="dark">Our purpose</SectionLabel>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="mt-6 text-balance font-display text-[clamp(3rem,6vw,5.6rem)] uppercase leading-[0.86] text-bone">
                    Mission &amp;
                    <br />
                    <span className="text-acid">vision.</span>
                  </h2>
                </Reveal>
              </div>
              <Reveal direction="left" delay={120}>
                <p className="max-w-sm font-grotesk text-[15px] leading-relaxed text-bone/55">
                  The principles that guide every program, partnership and
                  community conversation we take part in.
                </p>
              </Reveal>
            </div>

            <div className="mt-12 grid gap-7 lg:grid-cols-2">
              {missionBlocks.length > 0 && (
                <Reveal direction="up" delay={80}>
                  <TiltCard className="h-full">
                    <div className="relative flex h-full flex-col border-2 border-void bg-acid p-7 text-void shadow-[9px_9px_0_0_#3d84f7] sm:p-10">
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex h-14 w-14 items-center justify-center border-2 border-void bg-void text-acid">
                          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                          </svg>
                        </span>
                        <span className="font-display text-5xl leading-none text-flare/30">01</span>
                      </div>
                      <h3 className="mt-6 font-display text-3xl uppercase leading-none sm:text-4xl">Our mission</h3>
                      <div className="mt-4 space-y-4">
                        {missionBlocks.map((block, i) => (
                          <div key={i}>
                            {block.heading && (
                              <h4 className="kicker mb-2 text-cobalt">{block.heading}</h4>
                            )}
                            {block.body.map((p, j) => (
                              <p key={j} className="font-grotesk text-[15px] leading-relaxed text-void/70 sm:text-base">
                                {p}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              )}

              {visionBlocks.length > 0 && (
                <Reveal direction="up" delay={160}>
                  <TiltCard className="h-full">
                    <div className="relative flex h-full flex-col border-2 border-void bg-flare p-7 text-void shadow-[9px_9px_0_0_#ffffff] sm:p-10">
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex h-14 w-14 items-center justify-center border-2 border-void bg-void text-acid">
                          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </span>
                        <span className="font-display text-5xl leading-none text-void/20">02</span>
                      </div>
                      <h3 className="mt-6 font-display text-3xl uppercase leading-none sm:text-4xl">Our vision</h3>
                      <div className="mt-4 space-y-4">
                        {visionBlocks.map((block, i) => (
                          <div key={i}>
                            {block.heading && (
                              <h4 className="kicker mb-2 text-void/70">{block.heading}</h4>
                            )}
                            {block.body.map((p, j) => (
                              <p key={j} className="font-grotesk text-[15px] leading-relaxed text-void/80 sm:text-base">
                                {p}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* History */}
      {historyBlocks.length > 0 && (
        <section className="relative overflow-hidden border-b-2 border-void bg-bone py-20 sm:py-24 lg:py-28">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
          <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <Reveal direction="right">
                  <ImagePanel
                    src={historySection?.image ?? null}
                    alt="Our History"
                    badge="Our journey · 2003 → today"
                    fallbackLabel="History photo coming soon"
                    className="mx-auto max-w-md lg:mx-0"
                  />
                </Reveal>
              </div>
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel tone="light">Our history</SectionLabel>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="mt-6 text-balance font-display text-[clamp(2.6rem,5.2vw,5rem)] uppercase leading-[0.86] text-void">
                    Twenty years of
                    <br />
                    <span className="text-cobalt">showing up.</span>
                  </h2>
                </Reveal>
                <div className="mt-8 space-y-6">
                  {historyBlocks.map((block, i) => (
                    <Reveal key={i} delay={120 + i * 60}>
                      {block.heading && (
                        <h3 className="mb-2 font-grotesk text-lg font-bold uppercase tracking-[0.06em] text-void">
                          {block.heading}
                        </h3>
                      )}
                      <div className="space-y-3">
                        {block.body.map((p, j) => (
                          <p key={j} className="font-grotesk text-[15px] leading-relaxed text-void/70 sm:text-base">
                            {p}
                          </p>
                        ))}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* What We Do */}
      {whatBlocks.length > 0 && (
        <section className="relative overflow-hidden border-b-2 border-void bg-void py-20 text-bone sm:py-24 lg:py-28">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-cobalt/30 blur-3xl" />
          <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <Reveal>
                  <SectionLabel tone="dark">Our work</SectionLabel>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="mt-6 text-balance font-display text-[clamp(3rem,6vw,5.6rem)] uppercase leading-[0.86] text-bone">
                    What we
                    <br />
                    <span className="text-flare">do.</span>
                  </h2>
                </Reveal>
              </div>
              <Reveal direction="left" delay={120}>
                <p className="max-w-sm font-grotesk text-[15px] leading-relaxed text-bone/55">
                  HUWASAL works in highly deprived and mostly isolated communities
                  with limited social infrastructures.
                </p>
              </Reveal>
            </div>

            <div className="mt-12 space-y-5">
              {whatBlocks.map((block, i) => {
                const isGenericHeading =
                  !block.heading ||
                  block.heading.toLowerCase().includes("huwasal") ||
                  block.heading.toLowerCase().includes("who we are") ||
                  block.heading.toLowerCase().includes("we are");

                return (
                  <Reveal key={i} delay={i * 70} direction="up">
                    <div className="group border-2 border-bone/20 bg-carbon p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid sm:p-8">
                      <div className="grid items-start gap-5 sm:grid-cols-[auto_1fr] sm:gap-8">
                        <div className="flex h-14 w-14 items-center justify-center border-2 border-void bg-flare font-display text-xl leading-none text-void">
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div>
                          {!isGenericHeading && (
                            <h3 className="mb-2 font-display text-2xl uppercase leading-none text-bone sm:text-3xl">
                              {block.heading}
                            </h3>
                          )}
                          {block.body.map((p, j) => (
                            <p key={j} className="font-grotesk text-[15px] leading-relaxed text-bone/65 sm:text-base">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <PageCta
        kicker="Get involved"
        title={
          <>
            Join us in making
            <br />
            <span className="text-acid">a difference.</span>
          </>
        }
        description="Every helping hand can uplift marginalized communities and shape a better future for all."
        primaryHref="/donate"
        primaryLabel="Donate now"
        secondaryHref="/contact"
        secondaryLabel="Contact us"
      />
    </div>
  );
}
