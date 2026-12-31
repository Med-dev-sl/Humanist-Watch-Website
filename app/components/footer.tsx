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

function Star({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0l2.6 8.2L23 10l-8.2 2.6L12 21l-2.8-8.4L1 10l8.4-1.8L12 0z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-void text-bone">
      {/* Kinetic values belt */}
      <div className="relative border-y-2 border-void bg-acid py-4 text-void">
        <Marquee duration={36}>
          <div className="flex shrink-0 items-center">
            {values.map((value, i) => (
              <span key={value} className="flex items-center">
                <span
                  className={`display px-6 text-5xl sm:text-6xl lg:text-7xl ${
                    i % 2 === 0 ? "text-void" : "text-stroke-void"
                  }`}
                >
                  {value}
                </span>
                <Star className="h-5 w-5 text-flare" />
              </span>
            ))}
          </div>
        </Marquee>
      </div>

      {/* CTA band */}
      <div className="relative border-b-2 border-bone/15">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
        <div className="relative mx-auto flex max-w-[100rem] flex-col gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-20">
          <div>
            <span className="kicker inline-flex items-center gap-2.5 border-2 border-acid/40 px-3 py-1.5 text-acid">
              <span className="inline-block h-1.5 w-1.5 animate-blink bg-flare" />
              Make your move
            </span>
            <h2 className="mt-5 max-w-4xl text-balance font-display text-[clamp(2.9rem,7vw,6.4rem)] uppercase leading-[0.88] text-bone">
              Change doesn&apos;t wait.
              <br />
              <span className="text-acid">Neither should you.</span>
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/donate"
              className="group inline-flex items-center gap-3 border-2 border-void bg-acid px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-void shadow-[6px_6px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#3d84f7]"
            >
              Donate now
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border-2 border-bone/30 px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="relative mx-auto max-w-[100rem] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="display text-4xl text-bone">
                HUWASAL<span className="text-acid">.</span>
              </span>
            </Link>
            <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-acid">
              Humanist Watch Salone · Est. 2003
            </p>
            <p className="mt-5 max-w-md font-grotesk text-sm leading-relaxed text-bone/55">
              A community-rooted human rights and development organisation
              working across Sierra Leone to unlock dignity, equality and
              opportunity for all.
            </p>

            <div className="mt-7 space-y-2 font-grotesk text-sm text-bone/75">
              <p className="flex items-start gap-2.5">
                <span className="mt-1 inline-block h-2 w-2 shrink-0 rotate-45 bg-acid" />
                29 Swaray Street, Kenema, Sierra Leone
              </p>
              <p className="flex items-start gap-2.5">
                <span className="mt-1 inline-block h-2 w-2 shrink-0 rotate-45 bg-flare" />
                <a href="mailto:info@huwasal.com" className="transition-colors hover:text-acid">
                  info@huwasal.com
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <span className="mt-1 inline-block h-2 w-2 shrink-0 rotate-45 bg-acid" />
                <a href="tel:+23276582937" className="transition-colors hover:text-acid">
                  +232 76 582 937 / +232 90 582 937
                </a>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center border-2 border-bone/20 text-bone/65 transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:bg-acid hover:text-void"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-2 lg:pl-10">
            <div>
              <h3 className="kicker flex items-center gap-2.5 border-b-2 border-bone/15 pb-3 text-bone/45">
                <span className="h-1.5 w-1.5 bg-acid" />
                Explore
              </h3>
              <ul className="mt-5 space-y-3">
                {quickLinks.map((link, i) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 font-grotesk text-[15px] font-medium text-bone/70 transition-colors hover:text-acid"
                    >
                      <span className="font-mono text-[9px] font-bold text-bone/30 transition-colors group-hover:text-flare">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                      <svg className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="kicker flex items-center gap-2.5 border-b-2 border-bone/15 pb-3 text-bone/45">
                <span className="h-1.5 w-1.5 bg-flare" />
                Focus areas
              </h3>
              <ul className="mt-5 space-y-3">
                {focusLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 font-grotesk text-[15px] font-medium text-bone/70 transition-colors hover:text-acid"
                    >
                      <span className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-acid/60 transition-transform duration-300 group-hover:rotate-[135deg] group-hover:bg-flare" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-2 border-bone/15 bg-bone/[0.03] p-4">
                <p className="kicker text-bone/40">Newsletter</p>
                <p className="mt-2 font-grotesk text-sm leading-relaxed text-bone/65">
                  Stories from the field, straight to your inbox.
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-acid transition-colors hover:text-bone"
                >
                  Get in touch
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Giant outline wordmark */}
      <div className="relative overflow-hidden border-t-2 border-bone/15 py-2" aria-hidden="true">
        <div className="display select-none whitespace-nowrap text-center text-[clamp(4rem,15vw,14rem)] leading-[0.85] text-stroke-bone-soft">
          HUMANIST WATCH SALONE
        </div>
      </div>

      {/* Legal bar */}
      <div className="relative border-t-2 border-bone/15">
        <div className="mx-auto flex max-w-[100rem] flex-col gap-3 px-4 py-5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bone/40 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Humanist Watch Salone. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/about" className="transition-colors hover:text-acid">
              About
            </Link>
            <Link href="/careers" className="transition-colors hover:text-acid">
              Careers
            </Link>
            <Link href="/contact" className="transition-colors hover:text-acid">
              Contact
            </Link>
            <Link href="/login" className="transition-colors hover:text-acid">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
