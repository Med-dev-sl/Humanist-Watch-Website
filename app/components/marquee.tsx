"use client";

import { ReactNode } from "react";

export default function Marquee({
  children,
  duration = 32,
  reverse = false,
  pauseOnHover = true,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`group/marquee relative flex overflow-hidden ${
        pauseOnHover ? "hover:[&_[data-marquee-track]]:[animation-play-state:paused]" : ""
      } ${className}`}
    >
      <div
        data-marquee-track
        className="flex w-max shrink-0"
        style={{
          animation: `marquee-x ${duration}s linear infinite${reverse ? " reverse" : ""}`,
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
