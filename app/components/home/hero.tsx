"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Counter from "@/app/components/counter";
import Magnetic from "@/app/components/magnetic";
import Marquee from "@/app/components/marquee";

const rotatingWords = ["futures.", "power.", "dignity.", "voices."];

const marqueeItems = [
  "Donate",
  "Volunteer",
  "Advocate",
  "Organise",
  "Human Rights",
  "Social Justice",
];

function Star({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0l2.6 8.2L23 10l-8.2 2.6L12 21l-2.8-8.4L1 10l8.4-1.8L12 0z" />
    </svg>
  );
}

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      raf = 0;
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      section.style.setProperty("--px", currentX.toFixed(4));
      section.style.setProperty("--py", currentY.toFixed(4));
      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        raf = requestAnimationFrame(animate);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      targetX = rx - 0.5;
      targetY = ry - 0.5;
      section.style.setProperty("--spot-x", `${(rx * 100).toFixed(1)}%`);
      section.style.setProperty("--spot-y", `${(ry * 100).toFixed(1)}%`);
      if (!raf) raf = requestAnimationFrame(animate);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!raf) raf = requestAnimationFrame(animate);
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-void text-bone"
    >
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-80" />
      <div className="pointer-events-none absolute inset-0 grain opacity-[0.06]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(680px circle at var(--spot-x, 78%) var(--spot-y, 30%), rgba(255,91,46,0.22), transparent 62%)",
        }}
      />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-acid/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[22rem] w-[22rem] rounded-full bg-cobalt/20 blur-3xl" />

      <div className="relative mx-auto max-w-[100rem] px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-20 lg:pt-14">
        {/* Meta row */}
        <div
          className="mb-8 flex animate-fade-up flex-wrap items-center justify-between gap-4 border-b-2 border-bone/15 pb-4 sm:mb-12"
          style={{ animationDelay: "0.05s", animationFillMode: "both" }}
        >
          <span className="kicker flex items-center gap-2.5 text-acid">
            <span className="inline-block h-2 w-2 animate-blink bg-flare" />
            01 / Human rights &amp; development
          </span>
          <span className="kicker hidden text-bone/40 sm:block">
            Kenema · Sierra Leone · Est. 2003
          </span>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          {/* Headline column */}
          <div className="relative z-10 lg:col-span-7">
            <h1 className="text-[clamp(3.7rem,9.2vw,8.6rem)] uppercase">
              <span
                className="block animate-fade-up font-display leading-[0.82] tracking-[0.005em] text-bone"
                style={{ animationDelay: "0.12s", animationFillMode: "both" }}
              >
                Human
              </span>
              <span
                className="flex animate-fade-up items-center gap-3 font-display leading-[0.82] tracking-[0.005em] sm:gap-5"
                style={{ animationDelay: "0.22s", animationFillMode: "both" }}
              >
                <span className="text-acid">Rights,</span>
                <span className="hidden h-[clamp(2.2rem,5vw,4.6rem)] flex-1 border-y-2 border-bone/20 sm:block" />
              </span>
              <span
                className="mt-1 flex animate-fade-up flex-wrap items-baseline gap-x-3 font-display leading-[0.86] tracking-[0.005em] sm:gap-x-5"
                style={{ animationDelay: "0.32s", animationFillMode: "both" }}
              >
                <span className="text-bone">Human</span>
                <span className="relative inline-grid overflow-hidden pb-1 align-bottom">
                  {rotatingWords.map((word, i) => (
                    <span
                      key={word}
                      aria-hidden={i !== wordIndex}
                      className={`col-start-1 row-start-1 text-flare transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        i === wordIndex
                          ? "translate-y-0 rotate-0 opacity-100"
                          : i < wordIndex
                            ? "-translate-y-[110%] -rotate-2 opacity-0"
                            : "translate-y-[110%] rotate-2 opacity-0"
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </h1>

            <p
              className="mt-8 max-w-xl animate-fade-up font-grotesk text-base leading-relaxed text-bone/65 sm:text-[17px]"
              style={{ animationDelay: "0.44s", animationFillMode: "both" }}
            >
              We partner with communities across Sierra Leone to advance human
              rights, gender equality and sustainable development — so every
              woman, child and young person can shape their own future.
            </p>

            <div
              className="mt-9 flex animate-fade-up flex-wrap items-center gap-4 sm:gap-5"
              style={{ animationDelay: "0.54s", animationFillMode: "both" }}
            >
              <Magnetic strength={0.2}>
                <Link
                  href="/donate"
                  className="group inline-flex items-center gap-3 border-2 border-void bg-acid px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-void shadow-[6px_6px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#3d84f7]"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  Support our work
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </Magnetic>

              <Magnetic strength={0.16}>
                <Link
                  href="/programs"
                  className="group inline-flex items-center gap-3 border-2 border-bone/30 px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
                >
                  Explore programs
                  <span className="flex h-6 w-6 items-center justify-center border-2 border-current transition-transform duration-300 group-hover:rotate-45">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H8m9 0v9" />
                    </svg>
                  </span>
                </Link>
              </Magnetic>
            </div>

            <div
              className="mt-11 flex animate-fade-up flex-wrap items-center gap-x-7 gap-y-3 border-t-2 border-bone/10 pt-5"
              style={{ animationDelay: "0.64s", animationFillMode: "both" }}
            >
              {[
                ["10K+", "Lives reached"],
                ["5", "Districts"],
                ["20+", "Years of impact"],
              ].map(([value, label]) => (
                <div key={label} className="flex items-baseline gap-2">
                  <span className="font-display text-2xl leading-none text-acid">{value}</span>
                  <span className="kicker text-bone/45">{label}</span>
                </div>
              ))}
              <a
                href="#impact"
                className="group ml-auto hidden items-center gap-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-bone/45 transition-colors hover:text-acid lg:inline-flex"
              >
                Scroll
                <span className="relative flex h-8 w-5 items-start justify-center border-2 border-bone/25 pt-1 group-hover:border-acid">
                  <span className="h-1.5 w-1 animate-scroll-dot bg-flare" />
                </span>
              </a>
            </div>
          </div>

          {/* Collage column */}
          <div className="relative z-10 lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[26rem] pb-8 sm:max-w-[30rem] lg:max-w-none">
              {/* Backplates */}
              <div
                className="pointer-events-none absolute -left-5 -top-5 h-36 w-36 border-2 border-acid/50 sm:-left-8 sm:h-44 sm:w-44"
                style={{ transform: "translate3d(calc(var(--px, 0) * -30px), calc(var(--py, 0) * -30px), 0)" }}
              />
              <div
                className="pointer-events-none absolute -bottom-2 -right-4 h-40 w-40 bg-cobalt/70 sm:-right-8 sm:h-48 sm:w-48"
                style={{ transform: "translate3d(calc(var(--px, 0) * 34px), calc(var(--py, 0) * 34px), 0) rotate(8deg)" }}
              />

              {/* Main photo card */}
              <div
                className="relative ml-auto w-[92%] rotate-[2.5deg] transition-transform duration-500 hover:rotate-[0.5deg]"
                style={{ transform: "translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 14px), 0)" }}
              >
                <div className="border-2 border-void bg-bone p-2 shadow-brutal-flare sm:p-2.5">
                  <div className="flex items-center justify-between border-b-2 border-void px-1 pb-2">
                    <span className="kicker text-void">kenema_2003.jpg</span>
                    <span className="flex gap-1">
                      <span className="h-2 w-2 bg-flare" />
                      <span className="h-2 w-2 bg-cobalt" />
                      <span className="h-2 w-2 bg-void/25" />
                    </span>
                  </div>
                  <div className="relative mt-2 aspect-[4/5] overflow-hidden bg-carbon">
                    <Image
                      src="/h1.png"
                      alt="HUWASAL team and community members at a training event in Kenema, Sierra Leone"
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 36vw"
                      className="object-cover object-center transition-transform duration-[1200ms] ease-out hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                      <div className="border-2 border-void bg-acid px-3 py-2 text-void">
                        <p className="kicker text-[9px] leading-none">Community first</p>
                        <p className="mt-1 font-grotesk text-xs font-bold leading-none">
                          People-powered change
                        </p>
                      </div>
                      <Link
                        href="/gallery"
                        aria-label="View our gallery"
                        className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-void bg-flare text-void transition-transform duration-300 hover:rotate-45"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H8m9 0v9" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rotating seal */}
              <div
                className="absolute -left-1 top-4 z-20 h-24 w-24 sm:-left-5 sm:top-0 sm:h-28 sm:w-28"
                style={{ transform: "translate3d(calc(var(--px, 0) * -24px), calc(var(--py, 0) * -24px), 0)" }}
              >
                <div className="relative h-full w-full border-2 border-void bg-acid text-void shadow-brutal-sm">
                  <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow" aria-hidden="true">
                    <defs>
                      <path id="hero-seal-path-v2" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
                    </defs>
                    <text className="fill-void font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                      <textPath href="#hero-seal-path-v2" startOffset="0%">
                        Humanist Watch Salone · Est 2003 ·
                      </textPath>
                    </text>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <Star className="h-7 w-7 text-flare" />
                  </span>
                </div>
              </div>

              {/* Floating counter card */}
              <div
                className="absolute -bottom-1 -left-2 z-20 w-44 border-2 border-void bg-bone p-4 text-void shadow-brutal-acid sm:-left-6 sm:w-52 sm:p-5"
                style={{ transform: "translate3d(calc(var(--px, 0) * -18px), calc(var(--py, 0) * -18px), 0)" }}
              >
                <p className="font-display text-[2.6rem] leading-[0.85] text-void sm:text-5xl">
                  <Counter value={10000} suffix="+" />
                </p>
                <p className="kicker mt-2 text-void/60">Lives reached through our programs</p>
              </div>

              {/* Floating tag */}
              <div
                className="absolute -right-2 top-1/2 z-20 hidden items-center gap-2 border-2 border-void bg-flare px-3 py-2 text-void shadow-brutal-sm sm:flex"
                style={{ transform: "translate3d(calc(var(--px, 0) * 28px), calc(var(--py, 0) * 28px), 0) rotate(-4deg)" }}
              >
                <span className="h-2 w-2 animate-blink bg-void" />
                <span className="kicker text-[9px] text-void">Locally led · Rights based</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flare ticker */}
      <div className="relative z-20 border-y-2 border-void bg-flare text-void">
        <Marquee duration={26} className="py-3">
          <div className="flex shrink-0 items-center">
            {marqueeItems.map((item) => (
              <span key={item} className="flex items-center">
                <span className="px-5 font-display text-[clamp(1.8rem,3.6vw,3rem)] uppercase leading-none sm:px-7">
                  {item}
                </span>
                <Star className="h-4 w-4 text-void sm:h-5 sm:w-5" />
              </span>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
