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

const avatarTones = [
  "from-gold/70 via-cream to-coral/30",
  "from-sage/50 via-sage-light to-cream",
  "from-coral/40 via-cream to-gold/40",
  "from-primary-light/40 via-cream to-sage/40",
  "from-gold-light/60 via-cream to-sage/30",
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
    <section className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-coral/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-sage/[0.1] blur-3xl" />

      <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>Impact stories</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-balance font-heading text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.02em] text-ink">
                Real people. <span className="italic text-coral">Real change.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={140} className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-ink-soft/75">
              Behind every statistic is a person, a family, a future reshaped.
              Meet some of the people whose lives have been transformed through
              our programs.
            </p>
            <p className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              Tap a story to read more
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={120} className="relative mt-12">
        <Marquee duration={58} className="mask-fade-x-soft">
          <div className="flex items-stretch gap-5 pr-5 sm:gap-6 sm:pr-6">
            {stories.map((story, i) => (
              <button
                key={`${story.id}-${i}`}
                onClick={() => setSelected(story)}
                className="group/card relative w-[280px] shrink-0 rounded-[1.75rem] border border-ink/10 bg-paper p-2 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-card sm:w-[340px]"
              >
                <div
                  className={`relative h-44 w-full overflow-hidden rounded-[1.3rem] bg-gradient-to-br sm:h-48 ${
                    avatarTones[i % avatarTones.length]
                  }`}
                >
                  {story.image ? (
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="340px"
                      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-dots-ink opacity-30" />
                      <span className="absolute -bottom-6 right-2 select-none font-heading text-[9rem] font-bold leading-none text-ink/10 transition-transform duration-700 group-hover/card:-translate-y-1">
                        {story.name.charAt(0)}
                      </span>
                      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white/60 font-heading text-3xl font-bold text-ink/70 backdrop-blur-sm transition-transform duration-500 group-hover/card:scale-110">
                        {story.name.charAt(0)}
                      </span>
                    </>
                  )}

                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/70 backdrop-blur">
                    <svg className="h-3 w-3 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {story.location ?? "Sierra Leone"}
                  </span>
                </div>

                <div className="flex flex-col p-4 sm:p-5">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-heading text-xl font-bold text-ink">{story.name}</h3>
                    {story.age != null && (
                      <span className="text-xs font-semibold text-ink/40">{story.age} yrs</span>
                    )}
                  </div>
                  {story.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft/70">
                      {story.description}
                    </p>
                  )}
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors group-hover/card:text-coral">
                    Read story
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 transition-all duration-300 group-hover/card:translate-x-1 group-hover/card:bg-coral group-hover/card:text-cream">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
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
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Story of ${selected.name}`}
        >
          <div
            className="absolute inset-0 animate-fade-in bg-ink/65 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <div className="animate-panel-in relative z-10 max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-ink/10 bg-paper shadow-soft">
            <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-gold/60 via-cream to-sage/40 sm:h-52">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={selected.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-cover"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-dots-ink opacity-30" />
                  <span className="absolute -bottom-8 right-4 select-none font-heading text-[12rem] font-bold leading-none text-ink/10">
                    {selected.name.charAt(0)}
                  </span>
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink backdrop-blur transition-all duration-300 hover:rotate-90 hover:bg-paper"
                aria-label="Close story"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  {selected.location ?? "Sierra Leone"}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-heading text-3xl font-bold text-ink">{selected.name}</h3>
                {selected.age != null && (
                  <span className="text-sm font-semibold text-ink/45">{selected.age} years old</span>
                )}
              </div>
              {selected.description && (
                <p className="mt-2 text-sm font-semibold leading-relaxed text-coral">
                  {selected.description}
                </p>
              )}
              {selected.story ? (
                <div className="mt-5 rounded-2xl border-l-2 border-gold bg-cream/70 p-5">
                  <p className="text-[15px] leading-relaxed text-ink-soft/85">{selected.story}</p>
                </div>
              ) : (
                <p className="mt-5 text-[15px] leading-relaxed text-ink-soft/75">
                  More details about this story will be shared soon.
                </p>
              )}
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/40">
                  Every story starts with support
                </p>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-ink px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-primary"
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
