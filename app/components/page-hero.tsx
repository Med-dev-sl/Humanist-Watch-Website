import Image from "next/image";
import Link from "next/link";
import Reveal from "@/app/components/reveal";
import SectionLabel from "@/app/components/section-label";

export default function PageHero({
  index,
  label,
  title,
  description,
  meta,
  backgroundImage,
  children,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  meta?: string;
  backgroundImage?: string | null;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b-2 border-void bg-void text-bone">
      {backgroundImage && (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-void via-void/85 to-void/70" />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-80" />
      <div className="pointer-events-none absolute inset-0 grain opacity-[0.06]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[26rem] w-[26rem] rounded-full bg-flare/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[22rem] w-[22rem] rounded-full bg-cobalt/30 blur-3xl" />

      <div className="relative mx-auto max-w-[100rem] px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-bone/15 pb-4">
            <SectionLabel tone="dark">
              {index} / {label}
            </SectionLabel>
            {meta && <span className="kicker hidden text-bone/40 sm:block">{meta}</span>}
          </div>
        </Reveal>

        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Reveal delay={60}>
              <h1 className="text-balance font-display text-[clamp(2.7rem,5.8vw,5.6rem)] uppercase leading-[0.86] tracking-[0.005em] text-bone">
                {title}
              </h1>
            </Reveal>
            {description && (
              <Reveal delay={120}>
                <p className="mt-6 max-w-2xl font-grotesk text-base leading-relaxed text-bone/65 sm:text-[17px]">
                  {description}
                </p>
              </Reveal>
            )}
            {children && (
              <Reveal delay={180}>
                <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>
              </Reveal>
            )}
          </div>
          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <span
              aria-hidden="true"
              className="display select-none text-[10rem] leading-none text-stroke-bone opacity-40"
            >
              {index}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageCta({
  kicker = "Make your move",
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  kicker?: string;
  title: React.ReactNode;
  description?: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t-2 border-void bg-void py-16 text-bone sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-flare/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-cobalt/25 blur-3xl" />

      <div className="relative mx-auto flex max-w-[100rem] flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div>
          <SectionLabel tone="dark">{kicker}</SectionLabel>
          <h2 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.6rem,5.6vw,5rem)] uppercase leading-[0.86] text-bone">
            {title}
          </h2>
          {description && (
            <p className="mt-5 max-w-xl font-grotesk text-sm leading-relaxed text-bone/60 sm:text-base">
              {description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="group inline-flex items-center gap-3 border-2 border-void bg-acid px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-void shadow-[6px_6px_0_0_#3d84f7] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#3d84f7]"
          >
            {primaryLabel}
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.6}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-3 border-2 border-bone/30 px-7 py-4 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-bone transition-all duration-200 hover:border-acid hover:text-acid"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function NeoSpinner() {
  return (
    <span className="relative flex h-12 w-12 items-center justify-center border-2 border-void bg-acid shadow-brutal-sm">
      <span className="h-6 w-6 animate-spin border-2 border-void border-t-flare" />
    </span>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="relative border-2 border-void bg-acid p-10 text-center shadow-brutal sm:p-16">
      <span className="kicker inline-flex items-center gap-2 border-2 border-void bg-bone px-3 py-1.5 text-void">
        Nothing here yet
      </span>
      <h2 className="mt-5 font-display text-3xl uppercase leading-none text-void sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-md font-grotesk text-sm leading-relaxed text-void/65">{description}</p>
    </div>
  );
}
