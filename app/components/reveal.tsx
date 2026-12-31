"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "up" | "down" | "left" | "right" | "zoom" | "fade" | "blur" | "skew";

const hiddenTransform: Record<Direction, string> = {
  up: "translate3d(0, 44px, 0)",
  down: "translate3d(0, -44px, 0)",
  left: "translate3d(56px, 0, 0)",
  right: "translate3d(-56px, 0, 0)",
  zoom: "scale(0.9)",
  fade: "none",
  blur: "translate3d(0, 26px, 0)",
  skew: "translate3d(0, 40px, 0) skewY(2.5deg)",
};

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 800,
  className = "",
  once = true,
}: {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : hiddenTransform[direction],
        filter: visible ? "none" : direction === "blur" ? "blur(12px)" : "none",
        transitionProperty: "opacity, transform, filter",
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        willChange: visible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
