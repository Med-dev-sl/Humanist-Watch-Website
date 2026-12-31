"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { EmptyState, NeoSpinner } from "@/app/components/page-hero";
import PageHero from "@/app/components/page-hero";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

type GalleryImage = {
  id: string;
  url: string;
  alt: string | null;
  caption: string | null;
  order: number;
};

type Gallery = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  images: GalleryImage[];
};

export default function GalleryPage() {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<{ url: string; alt: string | null; caption: string | null } | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setGalleries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  const totalImages = galleries.reduce((sum, g) => sum + g.images.length, 0);

  return (
    <div className="bg-bone text-void">
      <PageHero
        index="09"
        label="Gallery"
        meta="Moments from the field"
        title={
          <>
            Our work,
            <br />
            <span className="text-flare">in frames.</span>
          </>
        }
        description="Browse through images from our programs, community outreach, and events across Sierra Leone."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-void pb-4">
            <Reveal>
              <SectionLabel tone="light">Photo archive</SectionLabel>
            </Reveal>
            <span className="kicker text-void/50">
              {loading
                ? "Loading gallery…"
                : `${String(totalImages).padStart(2, "0")} image${totalImages === 1 ? "" : "s"} · ${String(galleries.length).padStart(2, "0")} collection${galleries.length === 1 ? "" : "s"}`}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <NeoSpinner />
            </div>
          ) : galleries.length === 0 || totalImages === 0 ? (
            <EmptyState
              title="No gallery images yet."
              description="We are gathering photos from our programs and events. Check back soon to see our work in frames."
            />
          ) : (
            <div className="space-y-16 sm:space-y-20">
              {galleries.map((gallery, gi) => (
                <div key={gallery.id}>
                  <Reveal direction="up">
                    <div className="flex flex-col gap-3 border-l-4 border-flare pl-4 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <span className="kicker text-cobalt">
                          Collection {String(gi + 1).padStart(2, "0")}
                        </span>
                        <h2 className="mt-1.5 font-display text-[clamp(2rem,4vw,3.4rem)] uppercase leading-[0.92] text-void">
                          {gallery.title}
                        </h2>
                      </div>
                      {gallery.description && (
                        <p className="max-w-md font-grotesk text-sm leading-relaxed text-void/65">
                          {gallery.description}
                        </p>
                      )}
                    </div>
                  </Reveal>

                  {gallery.images.length > 0 && (
                    <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
                      {gallery.images.map((img, i) => (
                        <Reveal
                          key={img.id}
                          delay={(i % 6) * 60}
                          direction="zoom"
                        >
                          <button
                            onClick={() => setLightbox({ url: img.url, alt: img.alt, caption: img.caption })}
                            aria-label={`Open image: ${img.caption ?? img.alt ?? "Gallery image"}`}
                            className="group relative block w-full border-2 border-void bg-acid p-1.5 text-left shadow-brutal-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#3d84f7] sm:p-2"
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-void bg-void">
                              <Image
                                src={img.url}
                                alt={img.alt ?? img.caption ?? "Gallery image from Humanist Watch Salone"}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                              <span className="absolute left-2.5 top-2.5 flex h-8 w-8 items-center justify-center border-2 border-void bg-void font-mono text-[10px] font-bold text-acid">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="absolute right-2.5 top-2.5 flex h-8 w-8 translate-y-1 items-center justify-center border-2 border-void bg-acid text-void opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                              </span>

                              {img.caption && (
                                <span className="absolute inset-x-2.5 bottom-2.5 block">
                                  <span className="line-clamp-2 block border-l-4 border-flare bg-void/65 px-2.5 py-1.5 font-grotesk text-xs font-bold leading-snug text-bone backdrop-blur-sm">
                                    {img.caption}
                                  </span>
                                </span>
                              )}
                            </div>
                          </button>
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
        >
          <div
            className="absolute inset-0 animate-fade-in bg-void/90 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          />
          <div
            className="animate-panel-in relative z-10 w-full max-w-4xl border-2 border-void bg-bone p-2.5 text-void shadow-[10px_10px_0_0_#3d84f7] sm:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-void px-1 pb-2.5">
              <span className="kicker text-void">Gallery frame</span>
              <button
                onClick={() => setLightbox(null)}
                className="flex h-9 w-9 items-center justify-center border-2 border-void bg-bone text-void transition-all duration-300 hover:rotate-90 hover:bg-flare"
                aria-label="Close lightbox"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="relative mt-2.5 aspect-[16/10] w-full overflow-hidden border-2 border-void bg-void">
              <Image
                src={lightbox.url}
                alt={lightbox.alt ?? lightbox.caption ?? "Gallery image"}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            {lightbox.caption && (
              <p className="px-1 pt-3 font-grotesk text-sm font-bold leading-snug text-void">
                {lightbox.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
