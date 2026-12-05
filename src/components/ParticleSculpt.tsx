"use client";

import { useEffect, useRef } from "react";

/**
 * ParticleSculpt — the AXON-inspired technology visualisation.
 *
 * A sculptural particle formation (a bent, hollow ring mass) held in real 3D
 * space and drawn to a 2D canvas through a perspective projection: depth-sized
 * points, depth-shaded, sparse gold sparkles, a slow gaze drift that follows
 * the pointer, and a cursor-fluid stir — particles near the pointer are pushed
 * and swirled along its motion, then heal back onto the form on a spring.
 *
 * This is a deliberate lightweight adaptation of the MotionSites "AXON"
 * reference (GPU particle logo + fluid cursor simulation): the same read —
 * a dense, three-dimensional formation that the cursor visibly disturbs —
 * without a WebGL/Three.js simulation, so it costs a few thousand points
 * instead of a few hundred thousand.
 */

type Point = {
  bx: number;
  by: number;
  bz: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  seed: number;
  gold: boolean;
};

type Palette = {
  core: (a: number) => string;
  spark: (a: number) => string;
  additive: boolean;
};

const DARK: Palette = {
  core: (a) => `rgba(233, 219, 185, ${a})`,
  spark: (a) => `rgba(214, 168, 92, ${a})`,
  additive: true,
};

const LIGHT: Palette = {
  core: (a) => `rgba(21, 62, 47, ${a})`,
  spark: (a) => `rgba(162, 118, 42, ${a})`,
  additive: false,
};

/** The sculpted form: a twisted, bent torus with one soft opening. */
function sculpt(u: number, v: number, out: { x: number; y: number; z: number }) {
  const R = 1;
  const r = 0.42;
  const twist = 1.35;
  const vv = v + u * twist;
  const ring = R + r * Math.cos(vv);
  const x = ring * Math.cos(u);
  let y = ring * Math.sin(u);
  let z = r * Math.sin(vv);
  // Bend the ring out of plane and open one side — the AXON silhouette.
  y += 0.34 * Math.sin(u * 2 + 0.6);
  z += 0.22 * Math.sin(u * 3 - 0.4);
  const open = 0.72 + 0.28 * Math.cos(u - 0.9);
  out.x = x * open;
  out.y = y * 0.92;
  out.z = z * 1.15;
}

export function ParticleSculpt({
  className,
  density = 1,
}: {
  className?: string;
  density?: number;
}) {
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
    let points: Point[] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let start = 0;

    // Pointer state (in canvas pixels) plus its velocity for the fluid stir.
    let px = -9999;
    let py = -9999;
    let pvx = 0;
    let pvy = 0;
    let gazeX = 0;
    let gazeY = 0;
    let gazeTX = 0;
    let gazeTY = 0;

    const build = () => {
      const mobile = width < 720;
      const count = Math.round((mobile ? 1500 : 3200) * density);
      const out = { x: 0, y: 0, z: 0 };
      points = Array.from({ length: count }, (_, i) => {
        const u = Math.random() * Math.PI * 2;
        const v = Math.random() * Math.PI * 2;
        // A shell-biased distribution keeps the surface readable as a form.
        const shell = 0.82 + Math.random() * 0.18;
        sculpt(u, v, out);
        const bx = out.x * shell;
        const by = out.y * shell;
        const bz = out.z * shell;
        return {
          bx,
          by,
          bz,
          x: bx + (Math.random() - 0.5) * 3.2,
          y: by + (Math.random() - 0.5) * 3.2,
          z: bz + (Math.random() - 0.5) * 3.2,
          vx: 0,
          vy: 0,
          vz: 0,
          size: 0.6 + Math.random() * 1.5,
          seed: Math.random() * Math.PI * 2 + i * 0.0007,
          gold: Math.random() < 0.07,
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
      if (points.length === 0) build();
      // Resizing clears the backing store: redraw immediately and keep the
      // loop alive so the formation never shows as a blank canvas.
      draw(performance.now() - (start || 0));
      if (!reduced) startLoop();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = reduced ? 0 : time * 0.00034;

      // Camera gaze: the whole formation drifts against the pointer.
      gazeX += (gazeTX - gazeX) * 0.045;
      gazeY += (gazeTY - gazeY) * 0.045;

      // Continuous orbit and a slow breathing tilt keep the formation alive
      // without the pointer, matching the Agent Wave reference motion. The
      // rates are chosen so the surface visibly streams and re-forms at rest,
      // rather than holding a near-still frame between pointer visits.
      const rotY = 0.62 + t * 3.4 + gazeX * 0.34;
      const rotX = -0.34 + Math.sin(t * 2.0) * 0.1 + gazeY * 0.26;
      const breathe = 1 + Math.sin(t * 2.6) * 0.018;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const scale = Math.min(width, height) * 0.33;
      const camDist = 4.35;
      const cx = width * (width < 720 ? 0.5 : 0.56);
      const cy = height * 0.52;

      // The pointer lives in canvas pixels; project it into the world plane of
      // the formation so the stir force is measured in world units.
      const k0 = scale / camDist;
      const wx = (px - cx) / k0;
      const wy = (py - cy) / k0;
      const stirR = (Math.min(width, height) * 0.15) / k0;
      const stirRadius2 = stirR * stirR;
      const impulseX = (pvx / k0) * 0.012;
      const impulseY = (pvy / k0) * 0.012;

      if (palette.additive) ctx.globalCompositeOperation = "lighter";
      else ctx.globalCompositeOperation = "source-over";

      for (const p of points) {
        // --- fluid stir: push and swirl particles the cursor sweeps through
        if (!reduced) {
          const ddx = p.x - wx;
          const ddy = p.y - wy;
          const d2 = ddx * ddx + ddy * ddy;
          if (d2 < stirRadius2 && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const f = (1 - d / stirR) * 0.05;
            const nx = ddx / d;
            const ny = ddy / d;
            // radial push + tangential swirl from the pointer's own motion
            p.vx += nx * f * 1.2 + -ny * f * 1.6 + impulseX * f * 26;
            p.vy += ny * f * 1.2 + nx * f * 1.6 + impulseY * f * 26;
            p.vz += Math.sin(p.seed + time * 0.001) * f * 1.4;
          }
          // --- heal: spring back onto the sculpted form
          p.vx += (p.bx - p.x) * 0.0125;
          p.vy += (p.by - p.y) * 0.0125;
          p.vz += (p.bz - p.z) * 0.0125;
          p.vx *= 0.9;
          p.vy *= 0.9;
          p.vz *= 0.9;
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
        } else {
          p.x = p.bx;
          p.y = p.by;
          p.z = p.bz;
        }

        // --- continuous particle flow: each point drifts on its own phase so
        // the surface shimmers and re-forms even when the pointer is still.
        // The drift also rides the surface sideways, so the formation reads as
        // a moving field rather than a rotating still image.
        const ox = reduced ? 0 : Math.sin(p.seed * 1.7 + t * 4.6) * 0.05;
        const oy = reduced ? 0 : Math.cos(p.seed * 1.3 + t * 3.8) * 0.05;
        const oz = reduced ? 0 : Math.sin(p.seed * 0.9 + t * 3.2) * 0.06;

        // --- rotate + perspective project
        const x1 = (p.x + ox) * cosY + (p.z + oz) * sinY;
        const z1 = -(p.x + ox) * sinY + (p.z + oz) * cosY;
        const y2 = (p.y + oy) * cosX - z1 * sinX;
        const z2 = (p.y + oy) * sinX + z1 * cosX;

        const zc = z2 + camDist;
        if (zc < 0.2) continue;
        const k = scale / zc;
        const sx = cx + x1 * k * breathe;
        const sy = cy + y2 * k * breathe;

        const depth = Math.min(1, Math.max(0, (3.6 - zc) / 2.6));
        const size = p.size * (0.55 + depth * 1.45) * (width < 720 ? 0.85 : 1);
        const twinkle = reduced ? 1 : 0.72 + 0.28 * Math.sin(time * 0.0034 + p.seed * 3);
        const alpha = (0.16 + depth * 0.62) * twinkle;

        ctx.fillStyle = p.gold
          ? palette.spark(Math.min(0.95, alpha * 1.25))
          : palette.core(alpha);
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (time: number) => {
      if (!start) start = time;
      draw(time - start);
      // Pointer velocity decays between moves so the stir fades out.
      pvx *= 0.86;
      pvy *= 0.86;
      if (running && visible) raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stopLoop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const toLocal = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const onMove = (event: PointerEvent) => {
      const local = toLocal(event);
      if (px > -9000) {
        pvx = local.x - px;
        pvy = local.y - py;
      }
      px = local.x;
      py = local.y;
      gazeTX = (local.x / Math.max(1, width)) * 2 - 1;
      gazeTY = (local.y / Math.max(1, height)) * 2 - 1;
    };

    const onLeave = () => {
      px = -9999;
      py = -9999;
      gazeTX = 0;
      gazeTY = 0;
    };

    resize();
    startLoop();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          start = 0;
          startLoop();
        } else stopLoop();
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
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      stopLoop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      themeObserver.disconnect();
    };
  }, [density]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}