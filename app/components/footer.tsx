import Image from "next/image";
import Link from "next/link";
import Marquee from "@/app/components/marquee";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs & Projects" },
  { href: "/blog", label: "News & Blog" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

const focusLinks = [
  { href: "/programs", label: "Human Rights & Governance" },
  { href: "/programs", label: "Women & Youth Empowerment" },
  { href: "/programs", label: "Child Protection" },
  { href: "/programs", label: "Climate & Environmental Justice" },
  { href: "/programs", label: "Community Health & WASH" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com/huwasal",
    d: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com/huwasal",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/huwasal",
    d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 1.802c-3.155 0-3.499.013-4.737.069-2.417.11-3.543 1.255-3.653 3.653-.056 1.238-.069 1.582-.069 4.737 0 3.155.013 3.5.069 4.737.11 2.395 1.233 3.543 3.653 3.653 1.238.056 1.582.069 4.737.069 3.155 0 3.5-.013 4.737-.069 2.396-.11 3.543-1.255 3.653-3.653.056-1.238.069-1.582.069-4.737 0-3.154-.013-3.499-.069-4.737-.11-2.395-1.255-3.543-3.653-3.653-1.238-.056-1.582-.069-4.737-.069zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/huwasal",
    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@huwasal",
    d: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

const values = ["Human Rights", "Dignity", "Justice", "Equality", "Opportunity", "Peace"];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-sage/20 blur-3xl" />

      {/* Kinetic values ticker */}
      <div className="relative border-b border-cream/10 py-5">
        <Marquee duration={40} className="mask-fade-x">
          <div className="flex shrink-0 items-center">
            {values.map((value, i) => (
              <span key={value} className="flex items-center">
                <span
                  className={`px-6 font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl ${
                    i % 2 === 0 ? "text-cream" : "text-stroke-cream"
                  }`}
                >
                  {value}
                </span>
                <svg className="h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0l2.6 8.2L23 10l-8.2 2.6L12 21l-2.8-8.4L1 10l8.4-1.8L12 0z" />
                </svg>
              </span>
            ))}
          </div>
        </Marquee>
      </div>

      {/* CTA band */}
      <div className="relative mx-auto max-w-[90rem] px-4 pt-16 sm:px-6 lg:px-10 lg:pt-20">
        <div className="grid items-end gap-8 border-b border-cream/10 pb-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
              <span className="h-px w-8 bg-gold/60" />
              Stand with us
            </span>
            <h2 className="mt-5 max-w-2xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Let&apos;s build a fairer Sierra Leone,{" "}
              <span className="italic text-gold">together.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/donate"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              Donate now
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-cream/20 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto max-w-[90rem] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg ring-2 ring-gold/30 transition-transform duration-500 group-hover:rotate-[-8deg]">
                <Image
                  src="/Huwasal Logo.png"
                  alt="Humanist Watch Salone"
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-xl font-bold text-cream">
                  Humanist Watch <span className="italic text-gold">Salone</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-cream/40">
                  Since 2003 · Kenema
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/55">
              Empowering marginalized communities, promoting human rights, and
              fostering sustainable development across Sierra Leone since 2003.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/10 bg-cream/[0.03] text-cream/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
              Explore
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-sweep text-sm text-cream/60 transition-colors duration-200 hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus areas */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
              Our Focus
            </h3>
            <ul className="space-y-3">
              {focusLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-sweep text-sm text-cream/60 transition-colors duration-200 hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
              Reach us
            </h3>
            <ul className="space-y-4 text-sm text-cream/60">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream/[0.06] text-gold">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </span>
                <span>29 Swaray Street, Kenema, Sierra Leone</span>
              </li>
              <li>
                <a href="mailto:info@huwasal.com" className="flex items-center gap-3 transition-colors hover:text-gold">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream/[0.06] text-gold">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </span>
                  info@huwasal.com
                </a>
              </li>
              <li>
                <a href="tel:+23276582937" className="flex items-center gap-3 transition-colors hover:text-gold">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream/[0.06] text-gold">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </span>
                  +232 76 582 937 / +232 90 582 937
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream/[0.06] text-gold">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                Mon – Fri: 8:00 AM – 5:00 PM
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-cream/10">
        <div className="mx-auto flex max-w-[90rem] flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-cream/40 sm:flex-row sm:px-6 sm:text-left lg:px-10">
          <p>&copy; {new Date().getFullYear()} Humanist Watch Salone. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            Designed with care for the people of Sierra Leone.
          </p>
        </div>
      </div>
    </footer>
  );
}
