"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { STATS } from "@/lib/constants";

function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const parsed = value.match(/^(\d+)(\+|%|x)?$/i);
  const numeric = parsed ? parseInt(parsed[1], 10) : NaN;
  const suffix = parsed?.[2] ?? "";
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || isNaN(numeric)) return;
    const duration = 1800;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(numeric * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, numeric]);

  if (isNaN(numeric)) return <span ref={ref}>{value}</span>;

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsShowcase() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-14 sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent-glow)_0%,_transparent_65%)] opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="group relative text-center">
              <p className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                <AnimatedNumber value={stat.value} />
              </p>
              <div className="mx-auto mt-3 h-1 w-8 rounded-full bg-gradient-to-r from-accent-light to-accent-secondary opacity-60 transition-all duration-300 group-hover:w-14 group-hover:opacity-100" />
              <p className="mt-3 text-sm font-medium text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
