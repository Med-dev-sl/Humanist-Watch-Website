"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type EventItem = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  location: string | null;
  date: string | null;
  createdAt: string;
};

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  image: string | null;
  pdfUrl: string | null;
  pdfName: string | null;
  publishedAt: string | null;
  createdAt: string;
};

type NewsItem = {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  dateValue: string | null;
  href: string;
  meta: string;
};

type TabKey = "events" | "blog";

const FALLBACK_EVENTS: EventItem[] = [
  {
    id: "event-1",
    name: "Annual Community Outreach and Health Fair 2026",
    slug: "annual-community-outreach-2026",
    description:
      "Free health screenings, educational resources and support services for communities in the Kailahun district — with mobile clinics, child protection sessions and livelihood demonstrations.",
    image: null,
    location: "Kailahun District, Sierra Leone",
    date: "2026-08-15",
    createdAt: "2026-08-15",
  },
  {
    id: "event-2",
    name: "Women's Empowerment Workshop: Skills for Life",
    slug: "womens-empowerment-workshop-2026",
    description:
      "A three-day intensive workshop on tailoring, soap making and small business management — with mentorship, financial literacy and startup kits.",
    image: null,
    location: "HUWASAL Training Center, Freetown",
    date: "2026-09-20",
    createdAt: "2026-09-20",
  },
  {
    id: "event-3",
    name: "Youth Leadership and Civic Engagement Forum",
    slug: "youth-leadership-forum-2026",
    description:
      "Young leaders from across Sierra Leone gather for training in advocacy, community organising and civic participation.",
    image: null,
    location: "Makeni City, Northern Province",
    date: "2026-10-10",
    createdAt: "2026-10-10",
  },
  {
    id: "event-4",
    name: "Child Rights Awareness Week",
    slug: "child-rights-awareness-week-2026",
    description:
      "A week-long campaign of school visits, community dialogues, radio discussions and legal aid clinics for children and families.",
    image: null,
    location: "Multiple locations across Sierra Leone",
    date: "2026-11-05",
    createdAt: "2026-11-05",
  },
];

const FALLBACK_POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "HUWASAL Annual Report 2025: A Year of Impact",
    slug: "huwasal-annual-report-2025",
    excerpt:
      "Discover how HUWASAL's programs transformed lives across Sierra Leone in 2025, reaching over 10,000 community members.",
    content: null,
    image: null,
    pdfUrl: null,
    pdfName: null,
    publishedAt: "2026-01-15",
    createdAt: "2026-01-15",
  },
  {
    id: "post-2",
    title: "Empowering Women Through Skills Training in Rural Communities",
    slug: "empowering-women-skills-training",
    excerpt:
      "Our livelihood skills program is transforming the lives of women in rural Sierra Leone, one training session at a time.",
    content: null,
    image: null,
    pdfUrl: null,
    pdfName: null,
    publishedAt: "2026-03-10",
    createdAt: "2026-03-10",
  },
  {
    id: "post-3",
    title: "Child Protection: Building Safe Spaces for Vulnerable Children",
    slug: "child-protection-safe-spaces",
    excerpt:
      "HUWASAL's child protection initiatives create safe environments where vulnerable children can learn, grow, and thrive.",
    content: null,
    image: null,
    pdfUrl: null,
    pdfName: null,
    publishedAt: "2026-04-22",
    createdAt: "2026-04-22",
  },
  {
    id: "post-4",
    title: "Promoting Peace and Social Cohesion in Sierra Leone",
    slug: "promoting-peace-social-cohesion",
    excerpt:
      "Through dialogue and community engagement, HUWASAL is building bridges and fostering peace in diverse communities.",
    content: null,
    image: null,
    pdfUrl: null,
    pdfName: null,
    publishedAt: "2026-05-08",
    createdAt: "2026-05-08",
  },
];

const tabs: Record<
  TabKey,
  { label: string; href: string; cta: string; noun: string; empty: string }
> = {
  events: {
    label: "Events",
    href: "/events",
    cta: "View all events",
    noun: "Event",
    empty: "New community events will be announced soon.",
  },
  blog: {
    label: "News & stories",
    href: "/blog",
    cta: "Read the journal",
    noun: "Story",
    empty: "New stories from the field will be published soon.",
  },
};

function dateParts(value: string | null) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return {
    month: d.toLocaleDateString("en-US", { month: "short" }),
    day: d.toLocaleDateString("en-US", { day: "2-digit" }),
    full: d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
  };
}

function toItems(tab: TabKey, events: EventItem[], posts: BlogPost[]): NewsItem[] {
  if (tab === "events") {
    return events.slice(0, 4).map((e) => ({
      id: e.id,
      title: e.name,
      description: e.description,
      image: e.image,
      dateValue: e.date ?? e.createdAt,
      href: `/events/${e.slug}`,
      meta: e.location ?? "Sierra Leone",
    }));
  }
  return posts.slice(0, 4).map((p) => ({
    id: p.id,
    title: p.title,
    description: p.excerpt ?? p.content?.slice(0, 160) ?? null,
    image: p.image,
    dateValue: p.publishedAt ?? p.createdAt,
    href: `/blog/${p.slug}`,
    meta: p.pdfUrl ? "Report · PDF" : "From the field",
  }));
}

export default function Newsroom() {
  const [tab, setTab] = useState<TabKey>("events");
  const [events, setEvents] = useState<EventItem[]>(FALLBACK_EVENTS);
  const [posts, setPosts] = useState<BlogPost[]>(FALLBACK_POSTS);

  useEffect(() => {
    fetch("/api/events")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: EventItem[] | null) => {
        if (Array.isArray(data) && data.length > 0) setEvents(data);
      })
      .catch(() => {});

    fetch("/api/blog")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: BlogPost[] | null) => {
        if (Array.isArray(data) && data.length > 0) setPosts(data);
      })
      .catch(() => {});
  }, []);

  const items = toItems(tab, events, posts);
  const featured = items[0] ?? null;
  const rest = items.slice(1);
  const config = tabs[tab];
  const featuredDate = featured ? dateParts(featured.dateValue) : null;

  return (
    <section className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-16 h-96 w-96 rounded-full bg-gold/[0.08] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-sage/[0.1] blur-3xl" />

      <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>Newsroom</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-balance font-heading text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.02em] text-ink">
                Gather with us. <span className="italic text-coral">Stay inspired.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="left" delay={140} className="flex flex-col items-start gap-4 lg:items-end">
            <div className="relative grid grid-cols-2 rounded-full border border-ink/10 bg-white/70 p-1.5 shadow-sm backdrop-blur">
              <span
                className="absolute inset-y-1.5 left-1.5 rounded-full bg-ink shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: "calc(50% - 6px)",
                  transform: tab === "events" ? "translateX(0)" : "translateX(100%)",
                }}
              />
              {(Object.keys(tabs) as TabKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  aria-pressed={tab === key}
                  className={`relative z-10 rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 sm:px-7 ${
                    tab === key ? "text-cream" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {tabs[key].label}
                </button>
              ))}
            </div>
            <Link
              href={config.href}
              className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-ink"
            >
              {config.cta}
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 transition-all duration-300 group-hover:border-gold group-hover:bg-gold">
                <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          </Reveal>
        </div>

        <div key={tab} className="mt-12 grid animate-panel-in gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Featured */}
          <div className="lg:col-span-7">
            {featured ? (
              <Reveal>
                <Link
                  href={featured.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-cream/60 p-2.5 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-ink/20 hover:shadow-card sm:rounded-[2.5rem]"
                >
                  <div className="relative h-60 w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-sage-light via-cream to-gold/40 sm:h-72 sm:rounded-[2rem] lg:h-80">
                    {featured.image ? (
                      <Image
                        src={featured.image}
                        alt={featured.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-dots-ink opacity-35" />
                        <span className="absolute -bottom-10 right-4 select-none font-heading text-[13rem] font-bold leading-none text-ink/[0.07] sm:text-[16rem]">
                          {tab === "events" ? "E" : "N"}
                        </span>
                        <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-ink text-gold shadow-xl transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6">
                          {tab === "events" ? (
                            <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                            </svg>
                          ) : (
                            <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                            </svg>
                          )}
                        </span>
                      </>
                    )}

                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/75 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cream backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      Featured {config.noun.toLowerCase()}
                    </span>

                    {featuredDate && (
                      <div className="absolute bottom-4 right-4 flex flex-col items-center rounded-2xl bg-paper/95 px-4 py-2.5 text-center shadow-lg backdrop-blur">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-coral">
                          {featuredDate.month}
                        </span>
                        <span className="font-heading text-2xl font-bold leading-none text-ink">
                          {featuredDate.day}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-6 sm:pb-5 sm:pt-7">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/45">
                      {featuredDate && <span>{featuredDate.full}</span>}
                      <span className="hidden h-1 w-1 rounded-full bg-ink/25 sm:block" />
                      <span>{featured.meta}</span>
                    </div>
                    <h3 className="mt-4 max-w-2xl font-heading text-2xl font-bold leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-primary sm:text-[2rem]">
                      {featured.title}
                    </h3>
                    {featured.description && (
                      <p className="mt-3 line-clamp-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft/70">
                        {featured.description}
                      </p>
                    )}
                    <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5">
                      <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
                        {tab === "events" ? "View event details" : "Read the full story"}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-gold group-hover:text-ink">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ) : (
              <div className="flex h-full min-h-[20rem] items-center justify-center rounded-[2.5rem] border border-dashed border-ink/15 text-sm text-ink/50">
                {config.empty}
              </div>
            )}
          </div>

          {/* List */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col">
              {rest.map((item, i) => {
                const dp = dateParts(item.dateValue);
                return (
                  <Reveal key={item.id} direction="left" delay={100 + i * 90}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-4 border-b border-ink/10 py-5 first:border-t first:border-ink/10 sm:gap-5 sm:py-6"
                    >
                      <span className="flex w-10 shrink-0 flex-col items-center text-center sm:w-12">
                        {dp ? (
                          <>
                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-coral">
                              {dp.month}
                            </span>
                            <span className="font-heading text-2xl font-bold leading-none text-ink">
                              {dp.day}
                            </span>
                          </>
                        ) : (
                          <span className="font-heading text-2xl font-bold text-ink/30">
                            {String(i + 2).padStart(2, "0")}
                          </span>
                        )}
                      </span>

                      <span className="hidden h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-gold/40 via-cream to-sage/30 sm:block">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt=""
                            width={56}
                            height={56}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center font-heading text-lg font-bold text-ink/30">
                            {item.title.charAt(0)}
                          </span>
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                          {item.meta}
                        </span>
                        <span className="mt-1 block font-heading text-lg font-semibold leading-snug text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary">
                          {item.title}
                        </span>
                      </span>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/50 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-gold">
                        <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </Link>
                  </Reveal>
                );
              })}

              {/* Small quote / callout card */}
              <Reveal direction="left" delay={100 + rest.length * 90} className="mt-auto pt-8">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-ink p-6 text-cream">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/20 blur-2xl" />
                  <div className="pointer-events-none absolute inset-0 bg-dots-cream opacity-30" />
                  <p className="relative font-heading text-xl font-semibold leading-snug">
                    &ldquo;Every helping hand can uplift a community and shape a
                    better future for all.&rdquo;
                  </p>
                  <div className="relative mt-5 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cream/45">
                      Humanist Watch Salone
                    </span>
                    <Link
                      href={config.href}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-light"
                    >
                      Explore
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
