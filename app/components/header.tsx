"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home", full: "Home" },
  { href: "/about", label: "About", full: "About Us" },
  { href: "/programs", label: "Programs", full: "Programs & Projects" },
  { href: "/blog", label: "News", full: "News & Blog" },
  { href: "/events", label: "Events", full: "Events" },
  { href: "/gallery", label: "Gallery", full: "Gallery" },
  { href: "/careers", label: "Careers", full: "Careers" },
  { href: "/contact", label: "Contact", full: "Contact Us" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com/huwasal", d: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" },
  { label: "X", href: "https://twitter.com/huwasal", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { label: "Instagram", href: "https://instagram.com/huwasal", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 1.802c-3.155 0-3.499.013-4.737.069-2.417.11-3.543 1.255-3.653 3.653-.056 1.238-.069 1.582-.069 4.737 0 3.155.013 3.5.069 4.737.11 2.395 1.233 3.543 3.653 3.653 1.238.056 1.582.069 4.737.069 3.155 0 3.5-.013 4.737-.069 2.396-.11 3.543-1.255 3.653-3.653.056-1.238.069-1.582.069-4.737 0-3.154-.013-3.499-.069-4.737-.11-2.395-1.255-3.543-3.653-3.653-1.238-.056-1.582-.069-4.737-.069zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" },
  { label: "LinkedIn", href: "https://linkedin.com/company/huwasal", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      {/* Top utility bar */}
      <div
        className={`relative z-40 overflow-hidden bg-ink text-cream/70 transition-all duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-[90rem] items-center justify-between gap-4 px-4 text-[11px] font-medium tracking-wide sm:px-6">
          <div className="flex items-center gap-4">
            <a
              href="mailto:info@huwasal.com"
              className="flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              <span className="hidden sm:inline">info@huwasal.com</span>
            </a>
            <span className="hidden h-3 w-px bg-cream/15 sm:block" />
            <a
              href="tel:+23276582937"
              className="flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <span className="hidden sm:inline">+232 76 582 937</span>
            </a>
            <span className="hidden h-3 w-px bg-cream/15 md:block" />
            <span className="hidden items-center gap-1.5 md:flex">
              <svg className="h-3.5 w-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              29 Swaray Street, Kenema, Sierra Leone
            </span>
          </div>

          <div className="hidden items-center gap-1 sm:flex">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-6 w-6 items-center justify-center rounded-full text-cream/60 transition-all duration-300 hover:bg-cream/10 hover:text-gold"
              >
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky floating header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "pt-2.5" : "pt-3 sm:pt-4"
        }`}
      >
        <div className="mx-auto max-w-[90rem] px-3 sm:px-5">
          <div
            className={`flex items-center justify-between rounded-full pl-3 pr-2 transition-all duration-500 sm:pl-4 sm:pr-3 ${
              scrolled
                ? "h-16 border border-ink/10 bg-paper/85 shadow-card backdrop-blur-xl"
                : "h-16 border border-transparent bg-paper/50 backdrop-blur-md sm:h-[4.5rem] sm:bg-transparent sm:backdrop-blur-none"
            }`}
          >
            <Link href="/" className="group flex items-center gap-2.5 sm:gap-3" aria-label="Humanist Watch Salone home">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-ink/10 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
                <Image
                  src="/Huwasal%20Logo.png"
                  alt="Humanist Watch Salone logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                  priority
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-[17px] font-bold tracking-tight text-ink sm:text-[19px]">
                  Humanist Watch <span className="italic text-gold">Salone</span>
                </span>
                <span className="mt-0.5 hidden text-[9px] font-bold uppercase tracking-[0.28em] text-ink/45 sm:block">
                  Rights · Dignity · Development
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative rounded-full px-3 py-2 text-[13px] font-semibold transition-all duration-300 xl:px-3.5 xl:text-sm ${
                        active
                          ? "bg-ink/[0.06] text-ink"
                          : "text-ink/65 hover:bg-ink/[0.04] hover:text-ink"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold transition-all duration-300 ${
                          active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              <Link
                href="/donate"
                className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-ink px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-gold transition-transform duration-400 ease-out group-hover:translate-y-0" />
                <svg
                  className="relative z-10 h-4 w-4 text-gold transition-colors duration-300 group-hover:text-ink"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                  Donate
                </span>
              </Link>

              <button
                onClick={() => setMenuOpen(true)}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink transition-all duration-300 hover:border-ink/25 hover:bg-white lg:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
              >
                <span className="flex w-5 flex-col items-end gap-1.5">
                  <span className="block h-0.5 w-5 rounded-full bg-current transition-all duration-300 group-hover:w-3.5" />
                  <span className="block h-0.5 w-3.5 rounded-full bg-gold transition-all duration-300 group-hover:w-5" />
                  <span className="block h-0.5 w-5 rounded-full bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <div
        className={`fixed inset-0 z-[70] lg:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-ink text-cream shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-sage/25 blur-3xl" />

          <div className="relative flex items-center justify-between px-6 pb-5 pt-6">
            <span className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
                <Image
                  src="/Huwasal%20Logo.png"
                  alt=""
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-heading text-lg font-bold text-cream">
                Humanist Watch <span className="italic text-gold">Salone</span>
              </span>
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream transition-all duration-300 hover:rotate-90 hover:border-gold hover:text-gold"
              aria-label="Close menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="relative flex-1 px-6 py-4" aria-label="Mobile">
            {navLinks.map((link, i) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 border-b border-cream/10 py-3.5"
                  style={
                    menuOpen
                      ? {
                          animation: `fade-up 0.5s cubic-bezier(0.22,1,0.36,1) ${0.08 + i * 0.05}s both`,
                        }
                      : { opacity: 0 }
                  }
                >
                  <span className="w-6 text-[11px] font-bold tracking-widest text-gold/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-heading text-2xl font-semibold transition-all duration-300 group-hover:translate-x-1.5 sm:text-3xl ${
                      active ? "text-gold" : "text-cream group-hover:text-gold"
                    }`}
                  >
                    {link.full}
                  </span>
                  <svg
                    className="ml-auto h-4 w-4 -translate-x-2 text-gold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              );
            })}
          </nav>

          <div className="relative space-y-4 px-6 pb-8 pt-4">
            <Link
              href="/donate"
              onClick={() => setMenuOpen(false)}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:bg-gold-light"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              Support our work
            </Link>
            <div className="flex flex-col gap-1.5 text-sm text-cream/55">
              <a href="mailto:info@huwasal.com" className="transition-colors hover:text-gold">
                info@huwasal.com
              </a>
              <a href="tel:+23276582937" className="transition-colors hover:text-gold">
                +232 76 582 937
              </a>
              <span>29 Swaray Street, Kenema, Sierra Leone</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
