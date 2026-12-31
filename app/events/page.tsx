"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import PageHero, { EmptyState, NeoSpinner } from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type Event = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  location: string | null;
  date: string | null;
  createdAt: string;
};

function formatDate(date: string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function dateParts(date: string | null) {
  if (!date) return null;
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return null;
  return {
    day: d.toLocaleDateString("en-US", { day: "2-digit" }),
    month: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    year: d.getFullYear(),
  };
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/events")
      .then((r) => r.json())
      .then((data) => { setEvents(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="05"
        label="Events"
        meta="Gather · Learn · Act"
        title={
          <>
            Events &amp;
            <br />
            <span className="text-flare">activities.</span>
          </>
        }
        description="Discover our community events, workshops, and outreach activities across Sierra Leone."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-void pb-4">
            <Reveal>
              <SectionLabel tone="light">What&apos;s happening</SectionLabel>
            </Reveal>
            <span className="kicker text-void/50">
              {loading ? "Loading events…" : `${String(events.length).padStart(2, "0")} event${events.length === 1 ? "" : "s"}`}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <NeoSpinner />
            </div>
          ) : events.length === 0 ? (
            <EmptyState
              title="No events yet."
              description="No events have been published yet. Check back soon for community gatherings, workshops and outreach days."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {events.map((event, i) => {
                const parts = dateParts(event.date ?? event.createdAt);
                return (
                  <Reveal key={event.id} delay={i * 70} direction="up" className="h-full">
                    <Link
                      href={`/events/${event.slug}`}
                      className="group flex h-full flex-col border-2 border-void bg-acid shadow-brutal transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_#3d84f7]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-void bg-void">
                        {event.image ? (
                          <Image
                            src={event.image}
                            alt={event.name}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        ) : (
                          <>
                            <div className="absolute inset-0 bg-grid-dark opacity-80" />
                            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-flare/25 blur-3xl" />
                            <span className="absolute -bottom-10 right-2 select-none font-display text-[9rem] uppercase leading-none text-bone/[0.06]">
                              {(event.name || "E").slice(0, 1)}
                            </span>
                            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-5deg] items-center justify-center border-2 border-void bg-flare text-void transition-transform duration-500 group-hover:rotate-0">
                              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                              </svg>
                            </span>
                          </>
                        )}
                        {parts && (
                          <span className="absolute left-3 top-3 z-10 flex flex-col items-center border-2 border-void bg-acid px-2.5 py-1.5 leading-none text-void">
                            <span className="font-display text-2xl leading-none">{parts.day}</span>
                            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em]">{parts.month}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cobalt">
                          <span className="inline-flex items-center gap-1.5">
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                            </svg>
                            {formatDate(event.date ?? event.createdAt)}
                          </span>
                          {event.location && (
                            <span className="inline-flex items-center gap-1.5 text-void/55">
                              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                              </svg>
                              {event.location}
                            </span>
                          )}
                        </div>

                        <h2 className="font-display text-[1.5rem] uppercase leading-[0.98] text-void transition-colors duration-300 group-hover:text-cobalt sm:text-[1.7rem]">
                          {event.name}
                        </h2>

                        {event.description && (
                          <p className="mt-3 line-clamp-3 font-grotesk text-sm leading-relaxed text-void/65">
                            {event.description}
                          </p>
                        )}

                        <div className="mt-auto flex items-center justify-between border-t-2 border-void/15 pt-4">
                          <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void">
                            View event
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center border-2 border-void bg-void text-acid transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-flare group-hover:text-void">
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
