"use client";

import { useEffect } from "react";

/**
 * Site-wide magnetic hover for every button on the public site.
 *
 * Covers real <button> elements (form submits, icon buttons such as the theme
 * toggle and back-to-top, dropdown triggers, the chat launcher) and every
 * button-styled anchor — ButtonLink variants, the header CTA, the liquid-metal
 * nav pills, the brand lockup — detected from computed style so no class list
 * has to be kept in sync. Plain text links are left alone; anything can opt in
 * with `data-magnetic` or out with `data-no-magnetic`.
 *
 * The pull target is measured against the button's resting centre (current
 * offset removed), so the offset stays at full strength instead of decaying as
 * the button chases the pointer. Every touched button keeps its own spring, so
 * one that is left mid-pull always settles back even when the pointer jumps
 * straight onto another.
 *
 * Uses the independent `translate` property so existing transform-based hover
 * and entrance effects are never overwritten.
 */
const CANDIDATE = "button, a[href], [data-magnetic]";

/** Divisor applied to the pointer's distance from the resting centre. */
const STRENGTH = 2.1;
const MAX_OFFSET = 16;
/** Full-width rows (accordion headers, filters) only drift horizontally. */
const WIDE_WIDTH = 480;
const WIDE_MAX_X = 6;
/** Anything taller than this is a card or a panel, not a button. */
const MAX_HEIGHT = 120;
const MIN_WIDTH = 32;
const MIN_HEIGHT = 28;
const EASE = 0.2;

type Tracked = {
  el: HTMLElement;
  x: number;
  y: number;
  tx: number;
  ty: number;
  maxX: number;
  hover: boolean;
};

/** A link counts as a button when it is a pill, or rounded with its own fill or border. */
function isButtonStyled(link: HTMLElement) {
  const style = getComputedStyle(link);
  const radius = parseFloat(style.borderTopLeftRadius);
  if (!Number.isFinite(radius) || radius >= 999) return true;
  if (radius < 6) return false;
  const bg = style.backgroundColor.match(/[\d.]+/g);
  const bgAlpha = bg && bg.length >= 4 ? Number(bg[3]) : bg ? 1 : 0;
  const borderAlpha = (() => {
    const match = style.borderTopColor.match(/[\d.]+/g);
    return match && match.length >= 4 ? Number(match[3]) : match ? 1 : 0;
  })();
  const filled = style.backgroundImage !== "none" || bgAlpha > 0.02;
  const bordered = parseFloat(style.borderTopWidth) > 0 && borderAlpha > 0.05;
  return filled || bordered;
}

export function MagneticButtons() {
  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const tracks = new WeakMap<HTMLElement, Tracked>();
    const settling = new Set<Tracked>();
    let hover: Tracked | null = null;
    let raf = 0;

    const apply = (track: Tracked) => {
      track.el.style.translate =
        track.x === 0 && track.y === 0 ? "" : `${track.x.toFixed(2)}px ${track.y.toFixed(2)}px`;
    };

    const step = () => {
      raf = 0;
      for (const track of settling) {
        track.x += (track.tx - track.x) * EASE;
        track.y += (track.ty - track.y) * EASE;
        // Snap once inside a tenth of a pixel: the geometric easing never
        // quite reaches zero on its own, which would leave faint residue.
        if (Math.abs(track.tx - track.x) < 0.1 && Math.abs(track.ty - track.y) < 0.1) {
          track.x = track.tx;
          track.y = track.ty;
        }
        apply(track);
        // Parked on its target: idle until the next pointer move re-wakes it.
        if (track.x === track.tx && track.y === track.ty) settling.delete(track);
      }
      if (settling.size > 0) raf = requestAnimationFrame(step);
    };

    const wake = (track: Tracked) => {
      settling.add(track);
      if (!raf) raf = requestAnimationFrame(step);
    };

    const release = (track: Tracked) => {
      track.tx = 0;
      track.ty = 0;
      if (track.x !== 0 || track.y !== 0) wake(track);
      else settling.delete(track);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const el = target?.closest<HTMLElement>(CANDIDATE);
      if (!el) return;
      if (el.closest("[data-no-magnetic]") || el.closest("#mobile-navigation")) return;

      const rect = el.getBoundingClientRect();
      if (rect.width < MIN_WIDTH || rect.height < MIN_HEIGHT || rect.height > MAX_HEIGHT) return;
      const optedIn = el.hasAttribute("data-magnetic");
      if (!optedIn && el.tagName !== "BUTTON" && !isButtonStyled(el)) return;

      let track = tracks.get(el);
      if (!track) {
        track = {
          el,
          x: 0,
          y: 0,
          tx: 0,
          ty: 0,
          maxX: rect.width > WIDE_WIDTH ? WIDE_MAX_X : MAX_OFFSET,
          hover: true,
        };
        tracks.set(el, track);
      }
      // Entering a different control must let the previous one go, or it keeps
      // whatever offset it held when the pointer left it and never settles back.
      if (hover && hover !== track) {
        hover.hover = false;
        release(hover);
      }
      track.hover = true;
      hover = track;
    };

    const onMove = (event: PointerEvent) => {
      const track = hover;
      if (!track) return;
      // The rect includes the applied offset; remove it to aim at the resting
      // centre so the pull does not weaken as the button follows the pointer.
      const rect = track.el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - track.x;
      const cy = rect.top + rect.height / 2 - track.y;
      const clamp = (value: number, max: number) => Math.max(-max, Math.min(max, value));
      // Sub-half-pixel pulls are imperceptible; keeping them at exactly zero
      // lets the control rest cleanly instead of sitting on a stray offset.
      const tidy = (value: number) => (Math.abs(value) < 0.5 ? 0 : value);
      track.tx = tidy(clamp((event.clientX - cx) / STRENGTH, track.maxX));
      track.ty = tidy(clamp((event.clientY - cy) / STRENGTH, MAX_OFFSET));
      wake(track);
    };

    const onOut = (event: PointerEvent) => {
      const track = hover;
      if (!track) return;
      const next = event.relatedTarget as Node | null;
      if (next && track.el.contains(next)) return;
      track.hover = false;
      hover = null;
      release(track);
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });

    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      if (raf) cancelAnimationFrame(raf);
      for (const track of settling) {
        track.el.style.translate = "";
      }
      settling.clear();
    };
  }, []);

  return null;
}
