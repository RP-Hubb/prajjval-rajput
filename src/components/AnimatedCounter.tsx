"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, animate, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
}

/**
 * Animated counter leaf component using Framer Motion's useMotionValue.
 * Animates integer numbers into view and respects user motion preferences.
 */
export function AnimatedCounter({
  value,
  duration = 1.6,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const count = useMotionValue(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      count.set(value);
      if (ref.current) {
        ref.current.textContent = String(value);
      }
      return;
    }

    const controls = animate(count, value, {
      duration,
      ease: [0.16, 1, 0.3, 1], // snappy brutalist ease-out
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = String(Math.round(latest));
        }
      },
    });

    return () => controls.stop();
  }, [isInView, value, duration, count, prefersReducedMotion]);

  return (
    <span
      ref={ref}
      className={`font-mono font-bold tabular-nums ${className}`}
      aria-label={String(value)}
    >
      {prefersReducedMotion ? value : 0}
    </span>
  );
}
