"use client";

import { useEffect, useRef } from "react";

/**
 * High-contrast pointer system — "Forest Signal".
 *
 * Three coordinated layers around the OS pointer position:
 *
 *   1. a solid central dot (Forest Green core on the light theme, Warm Sand on
 *      the dark one) wrapped in the opposing colour, so it reads on any
 *      surface;
 *   2. an opposing-contrast outer ring (double-rimmed: one stroke in the theme
 *      colour, one hairline in the opposing colour) that is legible on light,
 *      dark, image, glass and gradient backgrounds alike;
 *   3. a soft halo that keeps the pointer findable where light and dark
 *      sections meet.
 *
 * Visibility rules (mandatory):
 *   - the native OS pointer is only hidden after this component has actually
 *     mounted and rendered its layers (`html.bloom-cursor-active`); if anything
 *     fails the class is never added and the native pointer stays usable;
 *   - text entry keeps the native I-beam and text selection always works;
 *   - touch devices and coarse pointers never hide the native cursor;
 *   - reduced motion disables easing and the spotlight, never visibility.
 */

const INTERACTIVE =
  "a, button, [role='button'], summary, label, input[type='checkbox'], input[type='radio'], [data-cursor='interactive']";
const TEXT_ENTRY =
  "input, textarea, select, [contenteditable='true'], [data-cursor='text'], .prose p, .prose li, article p, article li, article h2, article h3";

export function CursorAura() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const halo = haloRef.current;
    // Fail closed: without every layer the native pointer is left alone.
    if (!dot || !ring || !halo) return;

    let allowed = false;
    try {
      allowed = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    } catch {
      allowed = false;
    }
    if (!allowed) return;

    let reduced = false;
    try {
      reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduced = false;
    }

    // Only now is it safe to retire the native pointer.
    document.documentElement.classList.add("bloom-cursor-active");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let haloX = targetX;
    let haloY = targetY;
    let scale = 1;
    let targetScale = 1;
    let ringScale = 1;
    let targetRingScale = 1;
    let visible = false;
    let overText = false;
    let pressed = false;
    let raf = 0;

    const place = (el: HTMLElement, x: number, y: number, s: number) => {
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${s.toFixed(3)})`;
    };

    const loop = () => {
      const ringEase = reduced ? 1 : 0.16;
      const haloEase = reduced ? 1 : 0.1;
      place(dot, targetX, targetY, scale);
      ringX += (targetX - ringX) * ringEase;
      ringY += (targetY - ringY) * ringEase;
      place(ring, ringX, ringY, ringScale);
      haloX += (targetX - haloX) * haloEase;
      haloY += (targetY - haloY) * haloEase;
      place(halo, haloX, haloY, 1);
      scale += (targetScale - scale) * (reduced ? 1 : 0.24);
      ringScale += (targetRingScale - ringScale) * (reduced ? 1 : 0.2);

      // The custom layers stay visible everywhere — including over text and
      // form controls, where the native I-beam is also preserved. Over text the
      // halo is dimmed so it never fights legibility.
      const shown = visible;
      dot.style.opacity = shown ? "1" : "0";
      ring.style.opacity = shown ? "1" : "0";
      halo.style.opacity = shown ? (overText ? "0.38" : "0.9") : "0";

      raf =
        Math.abs(targetX - ringX) > 0.2 ||
        Math.abs(targetY - ringY) > 0.2 ||
        Math.abs(targetX - haloX) > 0.4 ||
        Math.abs(targetY - haloY) > 0.4 ||
        Math.abs(targetScale - scale) > 0.005 ||
        Math.abs(targetRingScale - ringScale) > 0.005
          ? requestAnimationFrame(loop)
          : 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        haloX = targetX;
        haloY = targetY;
      }

      const el = event.target as Element | null;
      const interactive = el?.closest?.(INTERACTIVE);
      const textEntry = el?.closest?.(TEXT_ENTRY);
      overText = Boolean(textEntry) && !Boolean(interactive);
      targetScale = pressed ? 1.15 : interactive ? 0.62 : 1;
      targetRingScale = pressed ? 0.82 : interactive ? 1.5 : 1;
      const state = pressed ? "down" : interactive ? "active" : "idle";
      dot.dataset.state = state;
      ring.dataset.state = state;
      halo.dataset.state = state;

      // Cursor-following spotlight inside marked sections (cheap: CSS vars only).
      const zone = el?.closest?.("[data-spotlight]");
      document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((section) => {
        if (section === zone) {
          const rect = section.getBoundingClientRect();
          section.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
          section.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
          section.style.setProperty("--spot-o", "1");
        } else {
          section.style.setProperty("--spot-o", "0");
        }
      });

      wake();
    };

    const onDown = () => {
      pressed = true;
      targetScale = 1.15;
      targetRingScale = 0.82;
      dot.dataset.state = "down";
      ring.dataset.state = "down";
      wake();
    };

    const onUp = () => {
      pressed = false;
      targetScale = 1;
      targetRingScale = 1;
      dot.dataset.state = "idle";
      ring.dataset.state = "idle";
      wake();
    };

    const onLeave = () => {
      visible = false;
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("bloom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
      document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((section) => {
        section.style.removeProperty("--spot-o");
        section.style.removeProperty("--spot-x");
        section.style.removeProperty("--spot-y");
      });
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[95]">
      <div
        ref={haloRef}
        className="bloom-cursor-halo fixed top-0 left-0 h-[72px] w-[72px] rounded-full opacity-0"
      />
      <div
        ref={ringRef}
        className="bloom-cursor-ring fixed top-0 left-0 h-[38px] w-[38px] rounded-full opacity-0"
      />
      <div
        ref={dotRef}
        data-state="idle"
        className="bloom-cursor-dot fixed top-0 left-0 h-[11px] w-[11px] rounded-full opacity-0"
      />
    </div>
  );
}