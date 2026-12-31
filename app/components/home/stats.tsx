"use client";

import Counter from "@/app/components/counter";
import Marquee from "@/app/components/marquee";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Community members reached",
    detail: "Across rights, health & livelihood programs",
  },
  {
    value: 500,
    suffix: "+",
    label: "Women trained in livelihoods",
    detail: "80% now running their own enterprises",
  },
  {
    value: 5,
    suffix: "",
    label: "Districts reached",
    detail: "Community-led action across Sierra Leone",
  },
  {
    value: 20,
    suffix: "+",
    label: "Years of impact",
    detail: "Serving communities since 2003",
  },
];

const tickerWords = [
  "Real people",
  "Real numbers",
  "Real change",
  "Rights based",
  "Community led",
];

export default function Stats() {
  return (
    <section id="impact" className="relative bg-acid text-void">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-60" />

      {/* Top strip */}
      <div className="relative border-b-2 border-void">
        <div className="mx-auto flex max-w-[100rem] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel tone="acid">02 / Impact at a glance</SectionLabel>
          </Reveal>
          <Reveal direction="left" delay={80}>
            <span className="kicker text-void/60">Measured in real lives — not just numbers</span>
          </Reveal>
        </div>
      </div>

      {/* Stat cells */}
      <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 border-x-2 border-void sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 90}
              direction="up"
              className={`border-void ${
                i < stats.length - 1 ? "border-b-2 sm:border-b-2" : ""
              } ${i % 2 === 0 ? "sm:border-r-2" : ""} ${
                i < 2 ? "lg:border-b-2" : "lg:border-b-0"
              } ${i === 1 ? "lg:border-r-2" : ""} ${i === 3 ? "lg:border-r-0" : ""}`}
            >
              <div className="group relative flex h-full flex-col justify-between overflow-hidden p-6 transition-colors duration-500 hover:bg-void hover:text-acid sm:p-8 lg:p-9">
                <div className="pointer-events-none absolute -right-8 -top-8 hidden font-display text-[9rem] leading-none text-current opacity-[0.08] transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2 lg:block">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="relative flex items-center justify-between">
                  <span className="kicker text-current/70">No. {String(i + 1).padStart(2, "0")}</span>
                  <span className="flex h-8 w-8 items-center justify-center border-2 border-current transition-transform duration-500 group-hover:rotate-45">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H8m9 0v9" />
                    </svg>
                  </span>
                </div>

                <div className="relative mt-12">
                  <p className="font-display text-[clamp(4rem,8vw,6.6rem)] leading-[0.8] tracking-tight">
                    <Counter value={stat.value} suffix="" />
                    <span className="text-flare transition-colors duration-500 group-hover:text-flare">
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="mt-5 max-w-[15rem] font-grotesk text-sm font-bold uppercase leading-snug tracking-[0.08em]">
                    {stat.label}
                  </p>
                  <p className="mt-2 max-w-[16rem] font-grotesk text-sm leading-relaxed text-current/60">
                    {stat.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Bottom ticker */}
      <div className="relative mt-8 border-y-2 border-void bg-void text-acid">
        <Marquee duration={30} className="py-3">
          <div className="flex shrink-0 items-center">
            {tickerWords.map((word) => (
              <span key={word} className="flex items-center gap-5 px-5 sm:px-6">
                <span className="font-display text-xl uppercase leading-none sm:text-2xl">{word}</span>
                <span className="inline-block h-2.5 w-2.5 rotate-45 bg-flare" />
              </span>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
