"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.8, ease: "easeOut" });
    return controls.stop;
  }, [count, inView, value]);

  return (
    <div ref={ref} className="glass-panel rounded-3xl p-5 text-center">
      <motion.p className="font-display text-3xl font-semibold text-white sm:text-4xl">{rounded}</motion.p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}
