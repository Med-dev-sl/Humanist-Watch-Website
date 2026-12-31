"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Marquee from "@/app/components/marquee";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type Beneficiary = {
  id: string;
  name: string;
  slug: string;
  story: string | null;
  description: string | null;
  image: string | null;
  location: string | null;
  age: number | null;
};

const FALLBACK_STORIES: Beneficiary[] = [
  {
    id: "story-1",
    name: "Mariatu Sesay",
    slug: "mariatu-sesay",
    location: "Kenema District",
    age: 32,
    description:
      "A single mother of three who transformed her life through vocational training.",
    story:
      "Mariatu was forced out of school at 14 and faced years of economic hardship. Through HUWASAL's women empowerment program, she received vocational training in tailoring and small business management. Today, she runs a thriving tailoring shop employing three other women, and her children are all enrolled in school.",
    image: null,
  },
  {
    id: "story-2",
    name: "Sahr Lebbie",
    slug: "sahr-lebbie",
    location: "Kailahun District",
    age: 28,
    description:
      "A young farmer leading a community cooperative after war-related displacement.",
    story:
      "Sahr lost both parents during the civil war and grew up in poverty. HUWASAL's youth skills development program gave him training in sustainable agriculture. He now manages a cooperative farm that feeds over 200 families in his chiefdom and trains other young farmers in climate-smart techniques.",
    image: null,
  },
  {
    id: "story-3",
    name: "Fatmata Kamara",
    slug: "fatmata-kamara",
    location: "Freetown",
    age: 45,
    description:
      "A disability rights advocate who campaigns for accessible public spaces.",
    story:
      "Fatmata is a disability rights advocate who lives with a physical disability. HUWASAL supported her to establish a community-based organization that provides mobility aids and advocacy training for persons with disabilities. She has successfully lobbied the local council to make public buildings more accessible.",
    image: null,
  },
  {
    id: "story-4",
    name: "Mohamed Kallon",
    slug: "mohamed-kallon",
    location: "Bombali District",
    age: 19,
    description:
      "A former at-risk youth now mentoring peers and pursuing an education.",
    story:
      "Mohamed was at risk of joining armed groups after dropping out of school. Through HUWASAL's child protection and education initiative, he was reintegrated into school and now dreams of becoming a teacher. He mentors other at-risk youth in his community and has become a peer educator on children's rights.",
    image: null,
  },
  {
    id: "story-5",
    name: "Haja Bangura",
    slug: "haja-bangura",
    location: "Port Loko District",
    age: 54,
    description:
      "A community health worker providing care to hundreds of families.",
    story:
      "Haja lost her husband to Ebola and struggled to feed her six children. HUWASAL enrolled her in a community health program where she trained as a community health worker. She now provides basic health services to over 500 households and is a respected leader in her village's health committee.",
    image: null,
  },
];

const cardTones = [
  "bg-acid text-void",
  "bg-bone text-void",
  "bg-void text-acid",
  "bg-cobalt text-bone",
  "bg-bone text-void",
];

export default function Stories() {
  const [stories, setStories] = useState<Beneficiary[]>(FALLBACK_STORIES);
  const [selected, setSelected] = useState<Beneficiary | null>(null);

  useEffect(() => {
    fetch("/api/beneficiaries")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Beneficiary[] | null) => {
        if (Array.isArray(data) && data.length > 0) setStories(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section className="relative overflow-hidden border-b-2 border-void bg-flare py-20 text-void sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
      <div className="pointer-events-none absolute -right-10 top-4 select-none font-display text-[clamp(6rem,16vw,14rem)] uppercase leading-none text-stroke-void-soft" aria-hidden="true">
        STORIES.
      </div>

      <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="flare">05 / Impact stories</SectionLabel>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-6 text-balance font-display text-[clamp(3rem,6.6vw,6.4rem)] uppercase leading-[0.84] tracking-[0.005em]">
                Real people.
                <br />
                <span className="text-bone">Real change.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={140} className="max-w-sm">
            <p className="font-grotesk text-[15px] font-medium leading-relaxed text-void/80">
              Behind every statistic is a person, a family, a future reshaped.
              Meet some of the people whose lives have been transformed through
              our programs.
            </p>
            <p className="mt-4 inline-flex items-center gap-2.5 border-2 border-void bg-void px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-acid">
              <span className="inline-block h-1.5 w-1.5 animate-blink bg-acid" />
              Tap a story to read more
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={100} className="relative mt-12">
        <Marquee duration={56} className="mask-fade-x-soft">
          <div className="flex items-stretch gap-5 py-4 pr-5 sm:gap-7 sm:pr-7">
            {stories.map((story, i) => (
              <button
                key={`${story.id}-${i}`}
                onClick={() => setSelected(story)}
                className={`group/card relative w-[280px] shrink-0 border-2 border-void p-2.5 text-left shadow-brutal-lg transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:shadow-[14px_14px_0_0_#0b1f38] sm:w-[330px] ${
                  i % 2 === 0 ? "rotate-[1.4deg]" : "rotate-[-1.4deg]"
                } ${i % 2 === 0 ? "bg-bone text-void" : "bg-void text-bone"}`}
              >
                <div className="relative h-44 w-full overflow-hidden border-2 border-void sm:h-48">
                  {story.image ? (
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="330px"
                      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                    />
                  ) : (
                    <>
                      <div className={`absolute inset-0 ${cardTones[i % cardTones.length]}`} />
                      <div className="absolute inset-0 bg-grid-light opacity-40 mix-blend-overlay" />
                      <span className="absolute -bottom-7 -right-1 select-none font-display text-[10rem] leading-none opacity-15 transition-transform duration-700 group-hover/card:-translate-y-1">
                        {story.name.charAt(0)}
                      </span>
                      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-6deg] items-center justify-center border-2 border-void bg-bone font-display text-3xl text-void transition-transform duration-500 group-hover/card:rotate-0 group-hover/card:scale-110">
                        {story.name.charAt(0)}
                      </span>
                    </>
                  )}
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 border-2 border-void bg-bone px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-void">
                    <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
                    {story.location ?? "Sierra Leone"}
                  </span>
                </div>

                <div className="flex flex-col p-3 pt-4 sm:p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[1.65rem] uppercase leading-none">
                      {story.name}
                    </h3>
                    {story.age != null && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-50">
                        {story.age} yrs
                      </span>
                    )}
                  </div>
                  {story.description && (
                    <p className="mt-2.5 line-clamp-2 font-grotesk text-sm leading-relaxed opacity-65">
                      {story.description}
                    </p>
                  )}
                  <span
                    className={`mt-5 flex items-center justify-between border-t-2 pt-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] ${
                      i % 2 === 0 ? "border-void/15" : "border-bone/20"
                    }`}
                  >
                    Read story
                    <span className="flex h-8 w-8 items-center justify-center border-2 border-current transition-all duration-300 group-hover/card:translate-x-1 group-hover/card:border-void group-hover/card:bg-flare group-hover/card:text-void">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Marquee>
      </Reveal>

      {/* Story modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Story of ${selected.name}`}
        >
          <div
            className="absolute inset-0 animate-fade-in bg-void/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <div className="animate-panel-in relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto border-2 border-void bg-bone text-void shadow-[10px_10px_0_0_#ffffff]">
            <div className="relative h-44 w-full overflow-hidden border-b-2 border-void bg-acid sm:h-52">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={selected.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 576px"
                  className="object-cover"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-grid-light opacity-50" />
                  <span className="absolute -bottom-10 right-3 select-none font-display text-[13rem] leading-none text-void/15">
                    {selected.name.charAt(0)}
                  </span>
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 -rotate-6 border-2 border-void bg-void px-5 py-3 font-display text-4xl uppercase text-acid">
                    {selected.name.split(" ")[0]}
                  </span>
                </>
              )}
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border-2 border-void bg-bone text-void transition-all duration-300 hover:rotate-90 hover:bg-flare"
                aria-label="Close story"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 border-2 border-void bg-void px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-acid">
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
                {selected.location ?? "Sierra Leone"}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-4xl uppercase leading-none sm:text-5xl">
                  {selected.name}
                </h3>
                {selected.age != null && (
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-void/50">
                    {selected.age} years old
                  </span>
                )}
              </div>
              {selected.description && (
                <p className="mt-3 font-grotesk text-sm font-bold leading-relaxed text-cobalt">
                  {selected.description}
                </p>
              )}
              {selected.story ? (
                <div className="mt-5 border-2 border-void bg-white p-5">
                  <p className="font-grotesk text-[15px] leading-relaxed text-void/80">
                    {selected.story}
                  </p>
                </div>
              ) : (
                <p className="mt-5 font-grotesk text-[15px] leading-relaxed text-void/65">
                  More details about this story will be shared soon.
                </p>
              )}
              <div className="mt-6 flex items-center justify-between gap-4 border-t-2 border-void/15 pt-5">
                <p className="kicker text-void/45">Every story starts with support</p>
                <button
                  onClick={() => setSelected(null)}
                  className="border-2 border-void bg-void px-5 py-2.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid transition-all duration-200 hover:bg-acid hover:text-void"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
