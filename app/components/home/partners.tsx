"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Marquee from "@/app/components/marquee";
import Reveal from "@/app/components/reveal";

type Partner = {
  id: string;
  name: string;
  logo: string | null;
  website: string | null;
};

const FALLBACK_PARTNERS: Partner[] = [
  { id: "p1", name: "UNICEF Sierra Leone", logo: null, website: "https://www.unicef.org/sierraleone" },
  { id: "p2", name: "UNDP Sierra Leone", logo: null, website: "https://www.undp.org/sierra-leone" },
  { id: "p3", name: "Oxfam International", logo: null, website: "https://www.oxfam.org" },
  { id: "p4", name: "ActionAid Sierra Leone", logo: null, website: "https://sierraleone.actionaid.org" },
  { id: "p5", name: "Plan International", logo: null, website: "https://plan-international.org/sierra-leone" },
  { id: "p6", name: "World Vision Sierra Leone", logo: null, website: "https://www.wvi.org/sierra-leone" },
  { id: "p7", name: "Christian Aid", logo: null, website: "https://www.christianaid.org.uk" },
  { id: "p8", name: "Save the Children", logo: null, website: "https://www.savethechildren.net" },
  { id: "p9", name: "IRC Sierra Leone", logo: null, website: "https://www.rescue.org/country/sierra-leone" },
  { id: "p10", name: "Sierra Leone Red Cross", logo: null, website: "https://www.redcross.sl" },
];

function Star({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0l2.6 8.2L23 10l-8.2 2.6L12 21l-2.8-8.4L1 10l8.4-1.8L12 0z" />
    </svg>
  );
}

export default function Partners() {
  const [partners, setPartners] = useState<Partner[]>(FALLBACK_PARTNERS);

  useEffect(() => {
    fetch("/api/partners")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Partner[] | null) => {
        if (Array.isArray(data) && data.length > 0) setPartners(data);
      })
      .catch(() => {});
  }, []);

  const renderPartner = (partner: Partner, i: number, variant: "outline" | "solid") => (
    <a
      key={`${partner.id}-${variant}-${i}`}
      href={partner.website ?? "#"}
      target={partner.website ? "_blank" : undefined}
      rel={partner.website ? "noopener noreferrer" : undefined}
      className="group/logo flex h-20 shrink-0 items-center gap-7 px-5 sm:h-24 sm:gap-9 sm:px-8"
    >
      {partner.logo ? (
        <span
          className={`flex h-14 w-36 shrink-0 items-center justify-center border-2 border-void px-3 transition-transform duration-300 group-hover/logo:-rotate-2 sm:h-16 sm:w-40 ${
            variant === "outline" ? "bg-bone" : "bg-void"
          }`}
        >
          <Image
            src={partner.logo}
            alt={partner.name}
            width={150}
            height={56}
            className="max-h-12 w-auto max-w-[140px] object-contain"
          />
        </span>
      ) : (
        <span
          className={`whitespace-nowrap font-display text-[clamp(1.8rem,3.2vw,2.6rem)] uppercase leading-none transition-colors duration-300 ${
            variant === "outline"
              ? "text-stroke-bone-soft group-hover/logo:text-acid"
              : "text-void group-hover/logo:text-flare"
          }`}
        >
          {partner.name}
        </span>
      )}
      <Star
        className={`h-4 w-4 shrink-0 transition-transform duration-500 group-hover/logo:rotate-90 sm:h-5 sm:w-5 ${
          variant === "outline" ? "text-flare" : "text-void"
        }`}
      />
    </a>
  );

  return (
    <section className="relative overflow-hidden border-b-2 border-void bg-void py-16 text-bone sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />

      <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <span className="kicker inline-flex items-center gap-2.5 border-2 border-acid/40 px-3 py-1.5 text-acid">
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-flare" />
              08 / Partners &amp; allies
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5.2vw,5rem)] uppercase leading-[0.84] tracking-[0.005em] text-bone">
              Stronger <span className="text-acid">together.</span>
            </h2>
          </Reveal>
          <Reveal direction="left" delay={100} className="max-w-sm">
            <p className="font-grotesk text-[15px] leading-relaxed text-bone/55">
              We collaborate with local and international organisations to drive
              sustainable change across Sierra Leone.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Row 1: outlined names on dark */}
      <Reveal delay={100} className="relative mt-12">
        <div className="border-y-2 border-bone/15 py-2">
          <Marquee duration={44} className="mask-fade-x">
            <div className="flex shrink-0 items-center">
              {partners.map((partner, i) => renderPartner(partner, i, "outline"))}
            </div>
          </Marquee>
        </div>
      </Reveal>

      {/* Row 2: solid names on light, tilted */}
      <Reveal direction="left" delay={160} className="relative mt-8">
        <div className="border-y-2 border-void bg-bone py-2 text-void">
          <Marquee duration={38} reverse className="mask-fade-x">
            <div className="flex shrink-0 items-center">
              {partners.map((partner, i) => renderPartner(partner, i, "solid"))}
            </div>
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
