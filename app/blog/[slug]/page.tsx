"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { use } from "react";
import PageHero, { EmptyState, NeoSpinner, PageCta } from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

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

function formatDate(date: string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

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
      trimmed.length < 100
    ) {
      if (current) blocks.push(current);
      current = { heading: trimmed, body: [] };
    } else if (trimmed.endsWith(":") && trimmed.length < 100) {
      if (current) blocks.push(current);
      current = { heading: trimmed.replace(":", ""), body: [] };
    } else {
      if (!current) current = { heading: "", body: [] };
      current.body.push(trimmed);
    }
  }
  if (current) blocks.push(current);
  if (blocks.length === 0) blocks.push({ heading: "", body: lines });
  return blocks;
}

export default function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/blog/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => { setPost(data); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-bone">
        <NeoSpinner />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-bone px-4 py-20">
        <EmptyState
          title="Story not found."
          description="The article you are looking for may have been moved or unpublished."
        />
        <Link
          href="/blog"
          className="group inline-flex items-center gap-3 border-2 border-void bg-void px-6 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-brutal transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to blog
        </Link>
      </div>
    );
  }

  const blocks = formatContent(post.content);
  const published = formatDate(post.publishedAt ?? post.createdAt);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="04"
        label="News & blog"
        meta={published || "From the field"}
        backgroundImage={post.image}
        title={post.title}
        description={post.excerpt ?? undefined}
      >
        <Link
          href="/blog"
          className="inline-flex items-center gap-2.5 border-2 border-bone/30 px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          All stories
        </Link>
        {published && (
          <span className="inline-flex items-center gap-2 border-2 border-bone/20 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bone/60">
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
            {published}
          </span>
        )}
      </PageHero>

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal direction="up" className="lg:col-span-8">
              <article className="border-2 border-void bg-acid p-6 shadow-brutal sm:p-10">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b-2 border-void/15 pb-5">
                  <SectionLabel tone="light">The full story</SectionLabel>
                  <span className="kicker text-void/45">HUWASAL · Newsroom</span>
                </div>

                <div className="space-y-8">
                  {blocks.length > 0 ? (
                    blocks.map((block, i) => (
                      <div key={i} className={i > 0 ? "border-t-2 border-void/10 pt-8" : ""}>
                        {block.heading && (
                          <h2 className="mb-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] uppercase leading-[0.95] text-void">
                            {block.heading}
                          </h2>
                        )}
                        <div className="space-y-4">
                          {block.body.map((p, j) => (
                            <p key={j} className="font-grotesk text-base leading-relaxed text-void/70">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="font-grotesk text-base leading-relaxed text-void/60">
                      This story is still being written. Check back soon for the full update.
                    </p>
                  )}
                </div>

                {post.pdfUrl && (
                  <div className="mt-10 flex flex-col gap-5 border-2 border-void bg-bone p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-void bg-flare text-void">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <p className="kicker text-void/50">Download attachment</p>
                        <p className="mt-1 truncate font-grotesk text-sm font-bold text-void">
                          {post.pdfName || "Attached PDF"}
                        </p>
                      </div>
                    </div>
                    <a
                      href={post.pdfUrl}
                      download={post.pdfName || true}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex shrink-0 items-center justify-center gap-2.5 border-2 border-void bg-void px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-acid shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Download PDF
                    </a>
                  </div>
                )}
              </article>
            </Reveal>

            <Reveal direction="left" delay={100} className="lg:col-span-4">
              <aside className="space-y-6 lg:sticky lg:top-28">
                <div className="relative overflow-hidden border-2 border-void bg-void p-7 text-bone shadow-[8px_8px_0_0_#3d84f7]">
                  <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-flare/25 blur-3xl" />
                  <div className="relative">
                    <SectionLabel tone="dark">Keep reading</SectionLabel>
                    <h2 className="mt-5 font-display text-3xl uppercase leading-[0.9] text-bone">
                      More from
                      <br />
                      <span className="text-acid">the field.</span>
                    </h2>
                    <p className="mt-4 font-grotesk text-sm leading-relaxed text-bone/60">
                      Updates, stories and announcements from our teams and partners across Sierra Leone.
                    </p>
                    <div className="mt-7 flex flex-col gap-3">
                      <Link
                        href="/blog"
                        className="group inline-flex items-center justify-between gap-3 border-2 border-void bg-acid px-5 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void shadow-[5px_5px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#3d84f7]"
                      >
                        All stories
                        <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-between gap-3 border-2 border-bone/30 px-5 py-3.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
                      >
                        Contact our team
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="border-2 border-void bg-acid p-6 shadow-brutal">
                  <h3 className="kicker text-void/50">Share the story</h3>
                  <p className="mt-3 font-grotesk text-sm leading-relaxed text-void/65">
                    Know someone who should read this? Send them the link and help amplify the work.
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        kicker="Stay connected"
        title={
          <>
            Stay close
            <br />
            <span className="text-acid">to the work.</span>
          </>
        }
        description="Follow our journey and be part of the change in communities across Sierra Leone."
        primaryHref="/blog"
        primaryLabel="More news"
        secondaryHref="/contact"
        secondaryLabel="Talk to us"
      />
    </div>
  );
}
