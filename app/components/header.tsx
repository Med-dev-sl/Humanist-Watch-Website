"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Marquee from "@/app/components/marquee";

const navLinks = [
  { href: "/", label: "Home", index: "01" },
  { href: "/about", label: "About", index: "02" },
  { href: "/programs", label: "Programs", index: "03" },
  { href: "/blog", label: "News", index: "04" },
  { href: "/events", label: "Events", index: "05" },
  { href: "/gallery", label: "Gallery", index: "06" },
  { href: "/careers", label: "Careers", index: "07" },
  { href: "/contact", label: "Contact", index: "08" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com/huwasal", d: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" },
  { label: "X", href: "https://twitter.com/huwasal", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { label: "Instagram", href: "https://instagram.com/huwasal", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 1.802c-3.155 0-3.499.013-4.737.069-2.417.11-3.543 1.255-3.653 3.653-.056 1.238-.069 1.582-.069 4.737 0 3.155.013 3.5.069 4.737.11 2.395 1.233 3.543 3.653 3.653 1.238.056 1.582.069 4.737.069 3.155 0 3.5-.013 4.737-.069 2.396-.11 3.543-1.255 3.653-3.653.056-1.238.069-1.582.069-4.737 0-3.154-.013-3.499-.069-4.737-.11-2.395-1.255-3.543-3.653-3.653-1.238-.056-1.582-.069-4.737-.069zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" },
  { label: "LinkedIn", href: "https://linkedin.com/company/huwasal", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
];

const tickerPhrases = [
  "Human Rights",
  "Gender Equality",
  "Child Protection",
  "Climate Justice",
  "Community Health",
  "Good Governance",
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Top ticker bar */}
      <div
        className={`relative z-40 overflow-hidden border-b-2 border-acid bg-void text-acid transition-all duration-500 ${
          scrolled ? "max-h-0 border-b-0 opacity-0" : "max-h-9 opacity-100"
        }`}
      >
        <Marquee duration={34} pauseOnHover={false} className="py-2">
          <div className="flex shrink-0 items-center">
            <span className="kicker px-4 text-bone/70">29 Swaray Street, Kenema, Sierra Leone</span>
            <span className="kicker px-4 text-acid">info@huwasal.com</span>
            <span className="kicker px-4 text-bone/70">+232 76 582 937</span>
            {tickerPhrases.map((phrase) => (
              <span key={phrase} className="kicker flex items-center gap-4 px-4 text-acid">
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
                {phrase}
              </span>
            ))}
          </div>
        </Marquee>
      </div>

      {/* Main bar */}
      <header
        className={`sticky top-0 z-[100] border-b-2 bg-void text-bone transition-all duration-300 ${
          scrolled ? "border-acid shadow-[0_6px_0_0_rgba(217,255,67,0.18)]" : "border-bone/15"
        }`}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-[100rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Humanist Watch Salone home"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border-2 border-void bg-acid transition-transform duration-300 group-hover:-rotate-6 sm:h-11 sm:w-11">
              <Image
                src="/Huwasal%20Logo.png"
                alt="Humanist Watch Salone logo"
                width={48}
                height={48}
                className="h-full w-full object-cover mix-blend-multiply"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="display text-[1.35rem] tracking-[0.02em] text-bone transition-colors duration-300 group-hover:text-acid sm:text-[1.55rem]">
                HUWASAL<span className="text-acid">.</span>
              </span>
              <span className="mt-1 hidden font-mono text-[8.5px] font-bold uppercase tracking-[0.22em] text-bone/45 sm:block">
                Humanist Watch Salone
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative px-3 py-2 font-grotesk text-[12px] font-bold uppercase tracking-[0.1em] transition-colors duration-200 xl:px-3.5 ${
                    active ? "text-acid" : "text-bone/65 hover:text-bone"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-2 -bottom-[3px] h-[3px] origin-left bg-acid transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/donate"
              className="group relative hidden items-center gap-2 border-2 border-void bg-acid px-5 py-2.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] text-void shadow-[4px_4px_0_0_#ff5b2e] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#ff5b2e] md:inline-flex"
            >
              Donate
              <span className="flex h-5 w-5 items-center justify-center border-2 border-void bg-void text-acid transition-transform duration-300 group-hover:rotate-45">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>

            <button
              onClick={() => setMenuOpen(true)}
              className="group flex h-11 w-11 items-center justify-center border-2 border-bone/30 text-bone transition-colors duration-200 hover:border-acid hover:bg-acid hover:text-void lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span className="flex w-5 flex-col items-end gap-1.5">
                <span className="block h-[2px] w-5 bg-current transition-all duration-300 group-hover:w-3" />
                <span className="block h-[2px] w-3.5 bg-current transition-all duration-300 group-hover:w-5" />
                <span className="block h-[2px] w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-[130] lg:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-void transition-opacity duration-400 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute inset-0 flex flex-col overflow-y-auto bg-void text-bone transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            menuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
          <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-flare/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-acid/10 blur-3xl" />

          <div className="relative flex items-center justify-between border-b-2 border-bone/10 px-5 py-4">
            <span className="display text-2xl text-bone">
              HUWASAL<span className="text-acid">.</span>
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center border-2 border-acid bg-acid text-void transition-transform duration-300 hover:rotate-90"
              aria-label="Close menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="relative flex-1 px-5 py-6" aria-label="Mobile">
            <ul className="flex flex-col">
              {navLinks.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href} className="border-b border-bone/10">
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        transitionDelay: menuOpen ? `${120 + i * 45}ms` : "0ms",
                      }}
                      className={`group flex items-baseline gap-4 py-3 transition-all duration-500 ${
                        menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-acid">
                        {link.index}
                      </span>
                      <span
                        className={`display text-[2.4rem] leading-[0.95] transition-colors duration-200 sm:text-5xl ${
                          active ? "text-acid" : "text-bone group-hover:text-acid"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="ml-auto flex h-8 w-8 -translate-x-2 items-center justify-center border-2 border-bone/20 text-bone/50 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:border-acid group-hover:bg-acid group-hover:text-void group-hover:opacity-100">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H8m9 0v9" />
                        </svg>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/donate"
              onClick={() => setMenuOpen(false)}
              className="mt-7 flex items-center justify-center gap-3 border-2 border-void bg-acid px-6 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.18em] text-void shadow-[6px_6px_0_0_#ff5b2e]"
            >
              Support our work
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </nav>

          <div className="relative border-t-2 border-bone/10 px-5 py-5">
            <div className="kicker mb-3 text-bone/40">Reach us</div>
            <div className="flex flex-col gap-1 font-grotesk text-sm text-bone/80">
              <a href="mailto:info@huwasal.com" className="transition-colors hover:text-acid">
                info@huwasal.com
              </a>
              <a href="tel:+23276582937" className="transition-colors hover:text-acid">
                +232 76 582 937
              </a>
              <span className="text-bone/50">29 Swaray Street, Kenema</span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center border-2 border-bone/20 text-bone/70 transition-all duration-200 hover:border-acid hover:bg-acid hover:text-void"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
