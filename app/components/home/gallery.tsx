"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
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
  coverImage: string | null;
  images: GalleryImage[];
};

const tileClasses = [
  "col-span-2 row-span-2 aspect-[4/3] lg:aspect-auto",
  "col-span-1 row-span-1 aspect-square lg:aspect-auto",
  "col-span-1 row-span-1 aspect-square lg:aspect-auto",
  "col-span-2 row-span-1 aspect-[2/1] lg:aspect-auto",
];

export default function GallerySection() {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Gallery[] | null) => {
        if (Array.isArray(data)) setGalleries(data);
      })
      .catch(() => {});
  }, []);

  const allImages = galleries.flatMap((g) => g.images);
  const featured = allImages.slice(0, 4);
  const hasGallery = galleries.length > 0 && featured.length > 0;

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (dir: number) => {
      setActiveIndex((i) => {
        if (i === null || featured.length === 0) return i;
        return (i + dir + featured.length) % featured.length;
      });
    },
    [featured.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, step]);

  if (!hasGallery) return null;

  const activeImage = activeIndex !== null ? featured[activeIndex] : null;

  return (
    <section className="relative overflow-hidden border-b-2 border-void bg-carbon py-20 text-bone sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-acid/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-cobalt/20 blur-3xl" />

      <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="dark">09 / Gallery</SectionLabel>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-6 text-balance font-display text-[clamp(3rem,6.2vw,6rem)] uppercase leading-[0.84] tracking-[0.005em] text-bone">
                Our work,
                <br />
                <span className="text-acid">in frames.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={140} className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-sm font-grotesk text-[15px] leading-relaxed text-bone/55">
              A glimpse into our programs and the communities we serve across
              Sierra Leone — moments of courage, learning and shared progress.
            </p>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-3 border-2 border-void bg-acid px-5 py-3 font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-void shadow-[5px_5px_0_0_#ff5b2e] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#ff5b2e]"
            >
              View full gallery
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[minmax(0,1fr)] grid-cols-2 gap-3 sm:gap-4 lg:h-[34rem] lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          {featured.map((img, i) => (
            <Reveal
              key={img.id}
              delay={i * 80}
              direction="zoom"
              className={`${tileClasses[i] ?? "col-span-1 aspect-square"} relative`}
            >
              <button
                onClick={() => setActiveIndex(i)}
                aria-label={`Open image ${i + 1}: ${img.caption ?? img.alt ?? "Gallery image"}`}
                className="group relative block h-full w-full overflow-hidden border-2 border-bone/20 bg-void p-1.5 text-left transition-all duration-300 hover:border-acid"
              >
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={img.url}
                    alt={img.alt ?? img.caption ?? "Gallery image from Humanist Watch Salone"}
                    fill
                    sizes={i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/85 via-void/5 to-transparent" />

                  <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center border-2 border-void bg-void font-mono text-[10px] font-bold text-acid">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="absolute left-2.5 top-2.5 flex h-8 w-8 translate-y-1 items-center justify-center border-2 border-void bg-acid text-void opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </span>

                  {(img.caption || img.alt) && (
                    <span className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4">
                      <span className="block max-w-sm border-l-4 border-acid bg-void/60 px-3 py-1.5 backdrop-blur-sm">
                        <span className="line-clamp-2 font-grotesk text-sm font-bold leading-snug text-bone">
                          {img.caption ?? img.alt}
                        </span>
                      </span>
                    </span>
                  )}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeImage && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
        >
          <div className="absolute inset-0 animate-fade-in bg-void/90 backdrop-blur-sm" onClick={close} />
          <div className="animate-panel-in relative z-10 w-full max-w-4xl border-2 border-void bg-bone p-2.5 text-void shadow-[10px_10px_0_0_#d9ff43] sm:p-3">
            <div className="flex items-center justify-between border-b-2 border-void px-1 pb-2.5">
              <span className="kicker text-void">
                Frame {String(activeIndex + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
              </span>
              <button
                onClick={close}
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
                src={activeImage.url}
                alt={activeImage.alt ?? activeImage.caption ?? "Gallery image"}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-1 pt-3">
              <p className="max-w-lg font-grotesk text-sm font-bold leading-snug">
                {activeImage.caption ?? activeImage.alt ?? "Humanist Watch Salone"}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center border-2 border-void bg-bone transition-all duration-200 hover:bg-void hover:text-acid"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center border-2 border-void bg-bone transition-all duration-200 hover:bg-void hover:text-acid"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
