"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { use } from "react";
import PageHero, { EmptyState, NeoSpinner, PageCta } from "@/app/components/page-hero";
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

export default function EventDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/events/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => { setEvent(data); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-bone">
        <NeoSpinner />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-bone px-4 py-20">
        <EmptyState
          title="Event not found."
          description="The event you are looking for may have been moved or unpublished."
        />
        <Link
          href="/events"
          className="group inline-flex items-center gap-3 border-2 border-void bg-void px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-brutal transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to events
        </Link>
      </div>
    );
  }

  const isPast = event.date ? new Date(event.date) < new Date() : false;
  const displayDate = formatDate(event.date ?? event.createdAt);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="05"
        label="Event detail"
        meta={displayDate || "Community event"}
        backgroundImage={event.image}
        title={event.name}
      >
        <Link
          href="/events"
          className="inline-flex items-center gap-2.5 border-2 border-bone/30 px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          All events
        </Link>
        <span className="inline-flex items-center gap-2 border-2 border-void bg-acid px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void">
          <span className={`inline-block h-1.5 w-1.5 rotate-45 ${isPast ? "bg-flare" : "bg-cobalt"}`} />
          {isPast ? "Past event" : "Upcoming event"}
        </span>
      </PageHero>

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal direction="up" className="lg:col-span-8">
              <article className="border-2 border-void bg-acid p-6 shadow-brutal sm:p-10">
                <div className="mb-6 flex items-center gap-3 border-b-2 border-void/15 pb-5">
                  <SectionLabel tone="light">About this event</SectionLabel>
                </div>
                {event.description ? (
                  <p className="whitespace-pre-line font-grotesk text-base leading-relaxed text-void/70">
                    {event.description}
                  </p>
                ) : (
                  <p className="font-grotesk text-base leading-relaxed text-void/60">
                    No additional details available yet. Check back soon or contact our team to learn more about this event.
                  </p>
                )}
              </article>
            </Reveal>

            <Reveal direction="left" delay={100} className="lg:col-span-4">
              <aside className="space-y-6 lg:sticky lg:top-28">
                <div className="relative overflow-hidden border-2 border-void bg-void p-7 text-bone shadow-[8px_8px_0_0_#3d84f7]">
                  <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-flare/25 blur-3xl" />
                  <div className="relative">
                    <SectionLabel tone="dark">Event details</SectionLabel>
                    <div className="mt-6 space-y-5">
                      <div className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-bone/20 bg-carbon text-flare">
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                          </svg>
                        </span>
                        <div>
                          <p className="kicker text-bone/40">Date</p>
                          <p className="mt-1.5 font-grotesk text-sm font-bold text-bone">{displayDate}</p>
                        </div>
                      </div>
                      {event.location && (
                        <div className="flex items-start gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-bone/20 bg-carbon text-flare">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                          </span>
                          <div>
                            <p className="kicker text-bone/40">Location</p>
                            <p className="mt-1.5 font-grotesk text-sm font-bold text-bone">{event.location}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex flex-col gap-3">
                      <Link
                        href="/events"
                        className="group inline-flex items-center justify-between gap-3 border-2 border-void bg-acid px-5 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                      >
                        See all events
                        <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-between gap-3 border-2 border-bone/30 px-5 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
                      >
                        Ask a question
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        kicker="Join our events"
        title={
          <>
            Show up.
            <br />
            <span className="text-acid">Stand together.</span>
          </>
        }
        description="Be part of our community initiatives and help create lasting change across Sierra Leone."
        primaryHref="/events"
        primaryLabel="View all events"
        secondaryHref="/contact"
        secondaryLabel="Get involved"
      />
    </div>
  );
}
