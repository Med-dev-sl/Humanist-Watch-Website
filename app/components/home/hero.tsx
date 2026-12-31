"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Counter from "@/app/components/counter";
import Magnetic from "@/app/components/magnetic";
import Marquee from "@/app/components/marquee";

const rotatingWords = ["potential.", "futures.", "dignity.", "possibility."];

const tickerItems = [
  "Human Rights",
  "Gender Equality",
  "Child Protection",
  "Climate Justice",
  "Peace Building",
  "Community Health",
  "Good Governance",
  "Youth Empowerment",
];

function Star() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0 text-ink" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
    }, 2800);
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
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;
      section.style.setProperty("--px", currentX.toFixed(4));
      section.style.setProperty("--py", currentY.toFixed(4));
      if (Math.abs(targetX - currentX) > 0.0008 || Math.abs(targetY - currentY) > 0.0008) {
        raf = requestAnimationFrame(animate);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      targetX = rx - 0.5;
      targetY = ry - 0.5;
      section.style.setProperty("--spot-x", `${(rx * 100).toFixed(2)}%`);
      section.style.setProperty("--spot-y", `${(ry * 100).toFixed(2)}%`);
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
      className="relative isolate overflow-hidden bg-cream pb-4 pt-8 sm:pt-12 lg:pt-10"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots-ink opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />
      <div className="pointer-events-none absolute -right-32 -top-24 -z-10 h-[30rem] w-[30rem] animate-blob rounded-full bg-gold/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[24rem] w-[24rem] animate-blob rounded-full bg-sage/20 blur-3xl [animation-delay:-6s]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(620px circle at var(--spot-x, 75%) var(--spot-y, 25%), rgba(232,163,61,0.16), transparent 62%)",
        }}
      />

      <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          {/* Copy */}
          <div className="relative z-10 lg:col-span-7">
            <div
              className="mb-7 inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-ink/10 bg-white/70 py-1.5 pl-2 pr-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/70 shadow-sm backdrop-blur"
              style={{ animationDelay: "0.05s", animationFillMode: "both" }}
            >
              <span className="flex h-6 items-center gap-1 rounded-full bg-ink px-2.5 text-[10px] font-black tracking-[0.12em] text-gold">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                Est. 2003
              </span>
              Humanist Watch Salone
            </div>

            <h1 className="font-heading text-[clamp(2.9rem,7.4vw,6.3rem)] font-bold leading-[0.94] tracking-[-0.035em] text-ink">
              <span
                className="block animate-fade-up"
                style={{ animationDelay: "0.12s", animationFillMode: "both" }}
              >
                Defending rights.
              </span>
              <span
                className="mt-1 flex animate-fade-up flex-wrap items-baseline gap-x-3 text-[clamp(2.6rem,6.6vw,5.7rem)] sm:gap-x-4"
                style={{ animationDelay: "0.24s", animationFillMode: "both" }}
              >
                <span>Unlocking</span>
                <span className="relative inline-grid overflow-hidden pb-1 align-bottom">
                  {rotatingWords.map((word, i) => (
                    <span
                      key={word}
                      aria-hidden={i !== wordIndex}
                      className={`col-start-1 row-start-1 italic transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        i === wordIndex
                          ? "translate-y-0 rotate-0 text-coral opacity-100"
                          : i < wordIndex
                            ? "-translate-y-[110%] -rotate-2 text-coral opacity-0"
                            : "translate-y-[110%] rotate-2 text-coral opacity-0"
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </h1>

            <p
              className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-ink-soft/85 sm:text-lg"
              style={{ animationDelay: "0.36s", animationFillMode: "both" }}
            >
              We partner with communities across Sierra Leone to advance human
              rights, gender equality and sustainable development — so every
              woman, child and young person can shape their own future.
            </p>

            <div
              className="mt-9 flex animate-fade-up flex-wrap items-center gap-3 sm:gap-4"
              style={{ animationDelay: "0.48s", animationFillMode: "both" }}
            >
              <Magnetic strength={0.2}>
                <Link
                  href="/donate"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream shadow-card transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                  <svg
                    className="relative z-10 h-4 w-4 text-gold transition-colors duration-300 group-hover:text-ink"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                    Support our work
                  </span>
                </Link>
              </Magnetic>

              <Magnetic strength={0.16}>
                <Link
                  href="/programs"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-ink/20 bg-white/40 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-white"
                >
                  Explore programs
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink/5 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-gold">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </Link>
              </Magnetic>
            </div>

            <div
              className="mt-9 flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50"
              style={{ animationDelay: "0.6s", animationFillMode: "both" }}
            >
              {["Community-led", "Rights-based", "Sierra Leone wide"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <svg className="h-3.5 w-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>

            <a
              href="#impact"
              className="group mt-12 hidden items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45 transition-colors hover:text-ink lg:inline-flex"
            >
              <span className="relative flex h-9 w-6 items-start justify-center rounded-full border border-ink/25 pt-1.5">
                <span className="h-1.5 w-1.5 animate-scroll-dot rounded-full bg-gold" />
              </span>
              Scroll to explore
              <span className="h-px w-10 origin-left bg-ink/20 transition-transform duration-500 group-hover:scale-x-150" />
            </a>
          </div>

          {/* Visual collage */}
          <div className="relative z-10 lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[28rem] sm:max-w-[32rem] lg:max-w-none">
              {/* Backdrop shapes */}
              <div
                className="pointer-events-none absolute -right-5 -top-6 h-40 w-40 rounded-[2rem] bg-sage/25 sm:-right-8 sm:h-52 sm:w-52"
                style={{ transform: "translate3d(calc(var(--px, 0) * -26px), calc(var(--py, 0) * -26px), 0)" }}
              />
              <div
                className="pointer-events-none absolute -bottom-8 -left-3 h-44 w-44 rounded-full border border-dashed border-ink/25 sm:-left-8"
                style={{ transform: "translate3d(calc(var(--px, 0) * 22px), calc(var(--py, 0) * 22px), 0)" }}
              />
              <div
                className="pointer-events-none absolute -bottom-4 right-10 h-20 w-20 rounded-2xl bg-gold/70 sm:h-28 sm:w-28"
                style={{ transform: "translate3d(calc(var(--px, 0) * 34px), calc(var(--py, 0) * 34px), 0) rotate(12deg)" }}
              />

              {/* Main photo */}
              <div
                className="group relative ml-auto w-[92%]"
                style={{ transform: "translate3d(calc(var(--px, 0) * 16px), calc(var(--py, 0) * 16px), 0)" }}
              >
                <div className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem] border-[6px] border-paper bg-ink shadow-soft">
                  <Image
                    src="/h1.png"
                    alt="HUWASAL team and community members at a training event in Kenema, Sierra Leone"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 36vw"
                    className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                    <div className="rounded-2xl border border-white/15 bg-ink/45 px-4 py-3 text-cream backdrop-blur-md">
                      <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        Kenema, Sierra Leone
                      </p>
                      <p className="mt-1 font-heading text-lg font-semibold leading-tight text-cream">
                        People-powered change
                      </p>
                    </div>
                    <Link
                      href="/gallery"
                      aria-label="View our gallery"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-all duration-300 hover:rotate-[-45deg] hover:bg-cream"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Spinning seal */}
              <div
                className="absolute -left-1 top-6 z-20 h-24 w-24 rounded-full bg-gold text-ink shadow-gold sm:-left-4 sm:-top-6 sm:h-28 sm:w-28"
                style={{ transform: "translate3d(calc(var(--px, 0) * -20px), calc(var(--py, 0) * -20px), 0)" }}
              >
                <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow" aria-hidden="true">
                  <defs>
                    <path id="hero-seal-path" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                  </defs>
                  <text className="fill-ink text-[10px] font-black uppercase tracking-[0.14em]">
                    <textPath href="#hero-seal-path" startOffset="0%">
                      Humanist Watch Salone · Since 2003 ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center">
                  <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </span>
              </div>

              {/* Floating card: lives reached */}
              <div
                className="absolute -bottom-5 left-0 z-20 w-[10.5rem] animate-float-soft rounded-2xl border border-ink/10 bg-paper/95 p-4 shadow-card backdrop-blur sm:w-44"
                style={{ animationDelay: "-2s" }}
              >
                <p className="font-heading text-2xl font-bold leading-none text-ink sm:text-3xl">
                  <Counter value={10000} suffix="+" />
                </p>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/50">
                  Lives reached through our programs
                </p>
              </div>

              {/* Floating card: community first */}
              <div
                className="absolute -right-1 top-1/3 z-20 hidden items-center gap-3 rounded-2xl border border-ink/10 bg-paper/95 p-3 pr-4 shadow-card backdrop-blur sm:flex"
                style={{ transform: "translate3d(calc(var(--px, 0) * -28px), calc(var(--py, 0) * -28px), 0)" }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage text-cream">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                  </svg>
                </span>
                <span>
                  <span className="block text-xs font-bold text-ink">Community first</span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                    Led by local voices
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values ticker */}
      <div className="relative z-20 -mb-2 mt-2 pb-8">
        <div className="-mx-2 -rotate-[1.3deg] scale-[1.03] border-y-2 border-ink bg-gold py-3.5">
          <Marquee duration={30}>
            <div className="flex shrink-0 items-center">
              {tickerItems.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-6 px-6 text-xs font-black uppercase tracking-[0.2em] text-ink sm:text-sm"
                >
                  {item}
                  <Star />
                </span>
              ))}
            </div>
          </Marquee>
        </div>
      </div>
    </section>
  );
}
