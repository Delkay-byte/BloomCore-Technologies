"use client";

import { useEffect, useRef } from "react";

/**
 * ParticleWave — the cinematic background stage for the Agent Wave hero
 * composition: a slow, flowing dune-like particle wave (layered ribbons +
 * drifting speckles) over the deep-forest canvas.
 *
 * Adapted from the MotionSites "Agent Wave" reference, whose hero is a single
 * full-bleed wave of fine particles behind bottom-anchored type. Deliberately
 * 2D canvas: no WebGL is needed to carry the composition, and it keeps the
 * hero cheap on the low-end devices this site actually serves.
 *
 * Runs only while visible, stops when the tab is hidden, and draws a single
 * static frame under reduced motion.
 */

type Palette = {
  ridgeFar: string;
  ridgeMid: string;
  ridgeNear: string;
  crest: string;
  speck: string;
  speckBright: string;
};

const DARK: Palette = {
  ridgeFar: "rgba(216, 193, 154, 0.13)",
  ridgeMid: "rgba(216, 193, 154, 0.22)",
  ridgeNear: "rgba(241, 233, 214, 0.32)",
  crest: "rgba(255, 251, 240, 0.62)",
  speck: "rgba(241, 233, 214, 0.6)",
  speckBright: "rgba(255, 253, 246, 0.95)",
};

const LIGHT: Palette = {
  ridgeFar: "rgba(18, 59, 44, 0.11)",
  ridgeMid: "rgba(18, 59, 44, 0.18)",
  ridgeNear: "rgba(18, 59, 44, 0.28)",
  crest: "rgba(18, 59, 44, 0.45)",
  speck: "rgba(18, 59, 44, 0.55)",
  speckBright: "rgba(18, 59, 44, 0.85)",
};

type Speck = { x: number; y: number; r: number; a: number; drift: number; bright: boolean };

export function ParticleWave({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let reduced = false;
    try {
      reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduced = false;
    }

    let palette = document.documentElement.getAttribute("data-theme") === "light" ? LIGHT : DARK;
    let width = 0;
    let height = 0;
    let specks: Speck[] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let start = 0;

    // Cursor ripple: where the pointer lifts the wave, and how strongly. The
    // strength eases in and out so the swell arrives and leaves smoothly.
    let pokeX = -99999;
    let pokeTarget = 0;
    let poke = 0;

    const seedSpecks = () => {
      const count = Math.round(Math.min(520, Math.max(180, (width * height) / 4200)));
      specks = Array.from({ length: count }, () => {
        const band = Math.random();
        return {
          x: Math.random() * width,
          // Spread across the open band of the hero, densest in the wave.
          y: height * (0.1 + band * 0.72),
          r: Math.random() < 0.12 ? 1.6 : 0.9,
          a: 0.25 + Math.random() * 0.7,
          drift: 0.1 + Math.random() * 0.5,
          bright: Math.random() < 0.16,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedSpecks();
      // Resizing clears the backing store: redraw immediately and keep the
      // loop alive so the wave never shows as a blank canvas.
      draw(performance.now() - (start || 0));
      if (!reduced) startLoop();
    };

    const ridgeY = (x: number, t: number, base: number, amp: number, freq: number, speed: number) =>
      base +
      amp *
        (Math.sin(x * freq + t * speed) +
          0.55 * Math.sin(x * freq * 1.9 - t * speed * 0.7) +
          0.3 * Math.sin(x * freq * 0.5 + t * speed * 0.35));

    /** The swell the cursor raises: a lift under the pointer with soft troughs either side. */
    const ripple = (x: number) => {
      if (poke < 0.01) return 0;
      const sigma = Math.max(60, width * 0.075);
      const dx = x - pokeX;
      const lift = Math.exp(-(dx * dx) / (2 * sigma * sigma));
      const side = Math.abs(dx) - sigma * 2.1;
      const trough = Math.exp(-(side * side) / (2 * sigma * 0.9 * (sigma * 0.9))) * 0.32;
      return poke * height * 0.075 * (lift - trough);
    };

    const drawRidge = (
      t: number,
      base: number,
      amp: number,
      freq: number,
      speed: number,
      fill: string,
      crestColor: string | null,
      rippleScale: number,
    ) => {
      const step = 14;
      ctx.beginPath();
      ctx.moveTo(-step, height + step);
      for (let x = -step; x <= width + step; x += step) {
        ctx.lineTo(x, ridgeY(x, t, base, amp, freq, speed) - ripple(x) * rippleScale);
      }
      ctx.lineTo(width + step, height + step);
      ctx.closePath();
      const gradient = ctx.createLinearGradient(0, base - amp * 1.6, 0, height);
      gradient.addColorStop(0, fill);
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fill();

      if (crestColor) {
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = ridgeY(x, t, base, amp, freq, speed) - ripple(x) * rippleScale;
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = crestColor;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    };

    const draw = (time: number) => {
      // Idle motion tuned to read clearly at rest: the wave undulates and the
      // speckles stream on their own, matching the Agent Wave reference where
      // the field never waits for the pointer.
      const t = time * 0.00045;
      // Ease the cursor swell in and out so it arrives and leaves smoothly.
      poke += (pokeTarget - poke) * 0.07;
      ctx.clearRect(0, 0, width, height);

      // Three ribbons — far, mid and near — give the wave its depth.
      drawRidge(t, height * 0.52, height * 0.15, 0.0032, 1, palette.ridgeFar, null, 0.6);
      drawRidge(t * 1.15, height * 0.64, height * 0.12, 0.0026, 1.35, palette.ridgeMid, palette.crest, 0.85);
      drawRidge(t * 1.35, height * 0.78, height * 0.1, 0.0021, 1.7, palette.ridgeNear, palette.crest, 1);

      // Drifting speckles — the fine particle grain of the reference wave.
      for (const s of specks) {
        const drift = reduced ? 0 : time * 0.00006 * s.drift * 60;
        const x = (s.x + drift * 12) % (width + 40);
        const y = s.y + Math.sin((x + t * 900) * 0.004 + s.drift * 6) * 7 - ripple(x) * 0.75;
        ctx.globalAlpha = s.a;
        ctx.fillStyle = s.bright ? palette.speckBright : palette.speck;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      if (!start) start = time;
      draw(time - start + 1600);
      if (running && visible) raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reduced || running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stopLoop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    startLoop();

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    // Pointer raises the wave where it moves; leaving the page lets it settle.
    const onPointerMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      pokeX = event.clientX - rect.left;
      pokeTarget = 1;
    };
    const onPointerLeave = () => {
      pokeTarget = 0;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          start = 0;
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (visible) {
        start = 0;
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const themeObserver = new MutationObserver(() => {
      palette = document.documentElement.getAttribute("data-theme") === "light" ? LIGHT : DARK;
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      stopLoop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}