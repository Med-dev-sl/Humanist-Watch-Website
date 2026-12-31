"use client";

import Counter from "@/app/components/counter";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Community members reached",
    detail: "Across rights, health & livelihood programs",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    ),
  },
  {
    value: 500,
    suffix: "+",
    label: "Women trained in livelihoods",
    detail: "80% now running their own enterprises",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
  {
    value: 5,
    suffix: "",
    label: "Districts reached",
    detail: "Community-led action across Sierra Leone",
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </>
    ),
  },
  {
    value: 20,
    suffix: "+",
    label: "Years of impact",
    detail: "Serving communities since 2003",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
];

export default function Stats() {
  return (
    <section id="impact" className="relative bg-cream pb-6 pt-10 sm:pb-10 sm:pt-14">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
        <Reveal direction="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-cream shadow-soft sm:rounded-[2.5rem] sm:px-10 lg:px-14 lg:py-12">
            <div className="pointer-events-none absolute inset-0 bg-dots-cream opacity-50" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-sage/25 blur-3xl" />

            <div className="relative mb-8 flex flex-wrap items-center justify-between gap-4">
              <SectionLabel tone="dark">Impact at a glance</SectionLabel>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cream/40">
                Measured in real lives
              </span>
            </div>

            <div className="relative grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-0">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`group relative px-0 sm:px-6 lg:px-8 ${
                    i > 0 ? "lg:border-l lg:border-cream/10" : "lg:pl-0"
                  } ${i === 1 ? "sm:border-l sm:border-cream/10 lg:border-l" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                        {stat.icon}
                      </svg>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cream/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-5 font-heading text-5xl font-bold leading-none tracking-tight text-cream sm:text-[3.5rem]">
                    <Counter value={stat.value} suffix="" />
                    <span className="text-gold">{stat.suffix}</span>
                  </p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-cream/90">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 max-w-[15rem] text-sm leading-relaxed text-cream/50">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
