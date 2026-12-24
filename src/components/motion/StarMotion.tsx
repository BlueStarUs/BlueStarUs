"use client";

import React, { useEffect, useId, useRef } from "react";

/**
 * Blue Stars signature motion: a small star travels along a path and "lights" the points it reaches.
 * Shared by the brand film, the process steps, the College Planning roadmap, student journeys,
 * the workbook confirmation and the 404 page.
 *
 * Rules (style sheet): each animation plays once when scrolled into view, lasts a few seconds at most,
 * never loops, and visitors who ask for reduced motion get the finished state straight away.
 */

export const STAR_POINTS = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 1 : 0.45;
    pts.push(`${(Math.cos(a) * r).toFixed(3)},${(Math.sin(a) * r).toFixed(3)}`);
  }
  return pts.join(" ");
})();

export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp = (v: number) => Math.max(0, Math.min(1, v));

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Calls `onEnter` once, the first time `el` is at least `threshold` visible. */
export function observeOnce(el: Element, onEnter: () => void, threshold = 0.35) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        onEnter();
      }
    },
    { threshold }
  );
  io.observe(el);
  return () => io.disconnect();
}

/** Runs a timeline of `duration` ms, calling `frame(t)` with t from 0 to 1. Returns a cancel function. */
export function runTimeline(duration: number, frame: (t: number) => void, done?: () => void) {
  let raf = 0;
  const t0 = performance.now();
  const tick = (now: number) => {
    const t = clamp((now - t0) / duration);
    frame(t);
    if (t < 1) raf = requestAnimationFrame(tick);
    else done?.();
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

/** The travelling star: a soft glow and a small five-point star. */
export function TrailStar({
  size = 9,
  glow = 18,
  from = "#1166B0",
  to = "#2FBEBC",
  id,
}: {
  size?: number;
  glow?: number;
  from?: string;
  to?: string;
  id: string;
}) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={to} stopOpacity="0.45" />
          <stop offset="1" stopColor={to} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fill`} x1="-1" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <circle r={glow} fill={`url(#${id}-glow)`} />
      <polygon points={STAR_POINTS} transform={`scale(${size})`} fill={`url(#${id}-fill)`} />
    </>
  );
}

/**
 * Adds `data-shown="true"` to its element once it scrolls into view (straight away for reduced motion).
 * Pair with CSS such as `.bs-grow` in globals.css.
 */
export function RevealOnce({
  className,
  children,
  threshold = 0.35,
}: {
  className?: string;
  children: React.ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.dataset.shown = "true";
      return;
    }
    return observeOnce(el, () => (el.dataset.shown = "true"), threshold);
  }, [threshold]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface StarTrailProps {
  /** Total travel time in ms. */
  duration?: number;
  /** Wait before starting, in ms (to stagger several trails). */
  delay?: number;
  /** How much each segment between two horizontal points arcs upward (0 = straight). */
  bulge?: number;
  /** Line colour. */
  color?: string;
  threshold?: number;
  starSize?: number;
}

/**
 * Draws a path through every `[data-star-anchor]` inside the parent element (which must be
 * `position: relative`), sends the star along it, and sets `data-reached="true"` on each anchor as the
 * star arrives. Elements marked `[data-star-final]` get `data-reached` when the star finishes.
 * The line sits behind the content, so put anchors on opaque elements (e.g. numbered circles).
 */
export function StarTrail({
  duration = 2400,
  delay = 0,
  bulge = 0.08,
  color = "#9DBFC7",
  threshold = 0.35,
  starSize = 9,
}: StarTrailProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const starRef = useRef<SVGGElement>(null);
  const uid = `st${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const star = starRef.current;
    const parent = svg?.parentElement;
    if (!svg || !path || !star || !parent) return;

    let anchors: HTMLElement[] = [];
    let finals: HTMLElement[] = [];
    let cum: number[] = [];
    let total = 0;
    let progress = 0; // 0..1 of travel already shown
    let state: "idle" | "playing" | "done" = "idle";
    const cancels: Array<() => void> = [];

    const measure = () => {
      anchors = Array.from(parent.querySelectorAll<HTMLElement>("[data-star-anchor]"));
      finals = Array.from(parent.querySelectorAll<HTMLElement>("[data-star-final]"));
      const box = parent.getBoundingClientRect();
      const pts = anchors.map((a) => {
        const r = a.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      if (pts.length < 2) {
        path.setAttribute("d", "");
        total = 0;
        return;
      }
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      cum = [0];
      const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const horizontal = Math.abs(dx) > Math.abs(dy);
        // Arc upward between side-by-side points; keep vertical runs straight so they stay in their gutter.
        const k = horizontal ? bulge : 0;
        let nx = -dy / len;
        let ny = dx / len;
        if (ny > 0) {
          nx = -nx;
          ny = -ny;
        }
        const cx = (a.x + b.x) / 2 + nx * len * k;
        const cy = (a.y + b.y) / 2 + ny * len * k;
        const segD = `Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        probe.setAttribute("d", `M ${a.x} ${a.y} ${segD}`);
        cum.push(cum[i - 1] + probe.getTotalLength());
        d += ` ${segD}`;
      }
      path.setAttribute("d", d);
      total = path.getTotalLength();
    };

    const paint = (p: number) => {
      progress = p;
      if (!total) return;
      const drawn = total * p;
      path.style.strokeDasharray = `${total}`;
      path.style.strokeDashoffset = `${total - drawn}`;
      const pt = path.getPointAtLength(drawn);
      star.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      const fadeIn = clamp(p / 0.06);
      const fadeOut = 1 - clamp((p - 0.94) / 0.06);
      star.setAttribute("opacity", String(state === "done" ? 0 : fadeIn * fadeOut));
      anchors.forEach((a, i) => {
        if (cum[i] !== undefined && cum[i] <= drawn + 0.5) a.dataset.reached = "true";
      });
      if (p >= 1) finals.forEach((f) => (f.dataset.reached = "true"));
    };

    const finish = () => {
      state = "done";
      paint(1);
      star.setAttribute("opacity", "0");
    };

    measure();
    path.style.strokeDasharray = `${total}`;
    path.style.strokeDashoffset = `${total}`;

    const ro = new ResizeObserver(() => {
      measure();
      paint(state === "idle" ? 0 : progress);
      if (state === "done") star.setAttribute("opacity", "0");
    });
    ro.observe(parent);

    if (prefersReducedMotion()) {
      finish();
    } else {
      cancels.push(
        observeOnce(
          parent,
          () => {
            const timer = window.setTimeout(() => {
              state = "playing";
              cancels.push(runTimeline(duration, (t) => paint(easeInOut(t)), finish));
            }, delay);
            cancels.push(() => window.clearTimeout(timer));
          },
          threshold
        )
      );
    }

    return () => {
      ro.disconnect();
      cancels.forEach((c) => c());
    };
  }, [duration, delay, bulge, threshold]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      preserveAspectRatio="none"
    >
      <path ref={pathRef} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <g ref={starRef} opacity="0">
        <TrailStar id={uid} size={starSize} glow={starSize * 2.2} />
      </g>
    </svg>
  );
}

/** Confirmation mark: the star traces a tick inside a circle (used after the workbook form). */
export function StarTick({ className }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);
  const starRef = useRef<SVGGElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const uid = `tk${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const path = pathRef.current;
    const star = starRef.current;
    const ring = ringRef.current;
    if (!path || !star || !ring) return;
    const L = path.getTotalLength();
    const ringL = 2 * Math.PI * 25;
    const paint = (t: number) => {
      const r = easeOut(clamp(t / 0.35));
      ring.style.strokeDasharray = `${ringL}`;
      ring.style.strokeDashoffset = `${ringL * (1 - r)}`;
      const k = easeInOut(clamp((t - 0.3) / 0.6));
      path.style.strokeDasharray = `${L}`;
      path.style.strokeDashoffset = `${L * (1 - k)}`;
      const pt = path.getPointAtLength(L * k);
      star.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      star.setAttribute("opacity", String(clamp((t - 0.3) / 0.08) * (1 - clamp((t - 0.88) / 0.12))));
    };
    if (prefersReducedMotion()) {
      paint(1);
      return;
    }
    paint(0);
    return runTimeline(1500, paint);
  }, []);

  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
      <circle ref={ringRef} cx="28" cy="28" r="25" fill="none" stroke="#1166B0" strokeOpacity="0.25" strokeWidth="2.5" transform="rotate(-90 28 28)" />
      <path ref={pathRef} d="M16 29 L24.5 37 L40.5 20" fill="none" stroke="#1166B0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <g ref={starRef} opacity="0">
        <TrailStar id={uid} size={4.5} glow={9} />
      </g>
    </svg>
  );
}
