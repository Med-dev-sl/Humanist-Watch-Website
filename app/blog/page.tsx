"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import PageHero, { EmptyState, NeoSpinner } from "@/app/components/page-hero";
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

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then((data) => { setPosts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="04"
        label="News & blog"
        meta="Field notes · Stories · Updates"
        title={
          <>
            News &amp;
            <br />
            <span className="text-flare">stories.</span>
          </>
        }
        description="Stay informed with the latest updates, stories, and insights from HUWASAL."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-void pb-4">
            <Reveal>
              <SectionLabel tone="light">The newsroom</SectionLabel>
            </Reveal>
            <span className="kicker text-void/50">
              {loading ? "Loading stories…" : `${String(posts.length).padStart(2, "0")} post${posts.length === 1 ? "" : "s"}`}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <NeoSpinner />
            </div>
          ) : posts.length === 0 ? (
            <EmptyState
              title="No stories yet."
              description="No blog posts have been published yet. Check back soon for updates from the field."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {posts.map((post, i) => (
                <Reveal key={post.id} delay={i * 70} direction="up" className="h-full">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col border-2 border-void bg-acid shadow-brutal transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_#3d84f7]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-void bg-void">
                      {post.image ? (
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-grid-dark opacity-80" />
                          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-flare/25 blur-3xl" />
                          <span className="absolute -bottom-10 right-2 select-none font-display text-[9rem] uppercase leading-none text-bone/[0.06]">
                            N
                          </span>
                          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-5deg] items-center justify-center border-2 border-void bg-flare text-void transition-transform duration-500 group-hover:rotate-0">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
                            </svg>
                          </span>
                        </>
                      )}
                      {post.pdfUrl && (
                        <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 border-2 border-void bg-acid px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-void">
                          <svg className="h-3 w-3 text-cobalt" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                          </svg>
                          PDF
                        </span>
                      )}
                      <span className="absolute left-3 top-3 z-10 border-2 border-void bg-void px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-acid">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <span className="kicker text-cobalt">
                        {formatDate(post.publishedAt ?? post.createdAt)}
                      </span>
                      <h2 className="mt-3 font-display text-[1.5rem] uppercase leading-[0.98] text-void transition-colors duration-300 group-hover:text-cobalt sm:text-[1.7rem]">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="mt-3 line-clamp-3 font-grotesk text-sm leading-relaxed text-void/65">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="mt-auto flex items-center justify-between border-t-2 border-void/15 pt-4">
                        <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void">
                          Read article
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
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
