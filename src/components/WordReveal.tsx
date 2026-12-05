"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-linked word-by-word opacity reveal — a statement lights up as the
 * reader scrolls through it (MotionSites type-and-text-motion, technique 10).
 *
 * Words are wrapped at mount into inline spans, so line breaking stays
 * natural and there is no layout shift; opacity is the only animated
 * property. The rest state (no JS, reduced motion) is fully readable.
 */
export function WordReveal({
  text,
  className,
  from = 0.18,
}: {
  text: string;
  className?: string;
  from?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const plain = el.textContent ?? "";

    // Split into word spans once.
    const words = plain.split(/\s+/).filter(Boolean);
    el.textContent = "";
    const spans: HTMLSpanElement[] = [];
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.textContent = word;
      span.style.opacity = reduced ? "1" : String(from);
      span.style.transition = "opacity 120ms linear";
      el.append(span);
      if (index < words.length - 1) el.append(" ");
      spans.push(span);
    });

    if (reduced || typeof IntersectionObserver === "undefined") return;

    const N = spans.length;
    let last = -1;
    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top hits 82% of the viewport, 1 at 45%.
      const p = Math.min(
        1,
        Math.max(0, (0.82 * vh - rect.top) / (0.37 * vh + rect.height * 0.4)),
      );
      if (Math.abs(p - last) < 0.002) return;
      last = p;
      const step = 1 / N;
      spans.forEach((span, i) => {
        const a = i * step;
        const b = a + step;
        const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
        span.style.opacity = (from + (1 - from) * t).toFixed(3);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [from]);

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  );
}
