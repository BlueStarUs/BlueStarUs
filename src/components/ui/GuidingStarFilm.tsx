"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * "Guiding star" brand film, rebuilt in code from seconds 11–25 of the Blue Stars brand film:
 * a star climbs a rising path, lands as the small star of the logo, and the tagline appears.
 *
 * - Drawn in SVG on a transparent background, so it sits on the Deep Teal band with no box.
 * - Plays once when scrolled into view (about 10 seconds), then offers a replay.
 * - Visitors who ask for reduced motion see the final frame only.
 */

const W = 1600;
const H = 900;

// Logo placement. The traced logo's small star sits at (702, 49) in its 900 × 434 artwork,
// so the climbing star lands exactly where the logo's own star appears.
const LOGO = { x: 440, y: 230, w: 720 };
const LOGO_H = (LOGO.w * 434) / 900;
const LAND = { x: LOGO.x + (LOGO.w * 702) / 900, y: LOGO.y + (LOGO.w * 49) / 900 };

const PATH_D = `M 70 800 C 560 800, 900 720, ${LAND.x.toFixed(1)} ${LAND.y.toFixed(1)}`;
const NODES = [0.18, 0.38, 0.56, 0.72, 0.86];

const DURATION = 10.2; // seconds

// Deterministic background stars (same on server and client).
const STARS = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 70 }, () => ({
    x: rand() * W,
    y: rand() * H * 0.92,
    r: 0.8 + rand() * 1.8,
    o: 0.25 + rand() * 0.5,
    d: rand() * 3,
  }));
})();

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

const STAR_POINTS = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 1 : 0.45;
    pts.push(`${(Math.cos(a) * r).toFixed(3)},${(Math.sin(a) * r).toFixed(3)}`);
  }
  return pts.join(" ");
})();

export function GuidingStarFilm({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const starRef = useRef<SVGGElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const skyRef = useRef<SVGGElement>(null);
  const logoRef = useRef<SVGImageElement>(null);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);
  const wordRefs = useRef<(SVGTSpanElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const [done, setDone] = useState(false);

  // Apply the film's state at time t (seconds) directly to the SVG nodes.
  const render = useCallback((t: number) => {
    const path = pathRef.current;
    if (!path) return;
    const L = path.getTotalLength();

    skyRef.current?.setAttribute("opacity", String(easeOut(seg(t, 0, 1.2))));

    // Climb: 0.6s → 5.4s
    const climb = easeInOut(seg(t, 0.6, 5.4));
    path.style.strokeDasharray = `${L}`;
    path.style.strokeDashoffset = `${L * (1 - climb)}`;
    path.setAttribute("opacity", String(0.9 * (1 - seg(t, 5.9, 7.2)) * seg(t, 0.5, 0.9)));

    const p = path.getPointAtLength(L * climb);
    const arrive = seg(t, 5.4, 6.3);
    const pulse = Math.sin(Math.PI * arrive);
    const starOpacity = seg(t, 0.3, 0.9) * (1 - seg(t, 6.4, 7.3));
    if (starRef.current) {
      starRef.current.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      starRef.current.setAttribute("opacity", String(starOpacity));
    }
    glowRef.current?.setAttribute("r", String(40 + 40 * pulse));

    NODES.forEach((n, i) => {
      const el = nodeRefs.current[i];
      if (!el) return;
      const on = seg(climb, n, n + 0.04);
      el.setAttribute("opacity", String(0.85 * on * (1 - seg(t, 5.9, 7.2))));
    });

    logoRef.current?.setAttribute("opacity", String(easeOut(seg(t, 5.8, 7.4))));

    [7.6, 8.4, 9.2].forEach((start, i) => {
      wordRefs.current[i]?.setAttribute("opacity", String(easeOut(seg(t, start, start + 0.8))));
    });
  }, []);

  const play = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setDone(false);
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      render(t);
      if (t < DURATION) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setDone(true);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [render]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    render(reduce ? DURATION : 0);
    if (reduce) return;

    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [play, render]);

  return (
    <div ref={wrapRef} className={className}>
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full h-auto"
          role="img"
          aria-label="A star climbs a rising path and becomes the star of the Blue Stars logo. Your Potential. Your Path. Your Future."
        >
          <defs>
            <radialGradient id="gsf-glow">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="0.45" stopColor="#8FD2C8" stopOpacity="0.22" />
              <stop offset="1" stopColor="#8FD2C8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gsf-star" x1="-1" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#2FBEBC" />
              <stop offset="1" stopColor="#C8F0EA" />
            </linearGradient>
          </defs>

          <g ref={skyRef} opacity="0">
            {STARS.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" opacity={s.o}>
                <animate
                  attributeName="opacity"
                  values={`${s.o};${s.o * 0.35};${s.o}`}
                  dur={`${3 + s.d}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
          </g>

          <path ref={pathRef} d={PATH_D} fill="none" stroke="#BFE6E0" strokeWidth={2.2} strokeLinecap="round" opacity="0" />

          {NODES.map((n, i) => (
            <NodeDot key={n} at={n} pathD={PATH_D} innerRef={(el) => {
                nodeRefs.current[i] = el;
              }} />
          ))}

          <image
            ref={logoRef}
            href="/images/brand/bluestars-logo-reverse-tagline.svg"
            x={LOGO.x}
            y={LOGO.y}
            width={LOGO.w}
            height={LOGO_H}
            opacity="0"
          />

          <g ref={starRef} opacity="0">
            <circle ref={glowRef} r={40} fill="url(#gsf-glow)" />
            <polygon points={STAR_POINTS} transform="scale(24)" fill="url(#gsf-star)" />
          </g>

          <text
            x={W / 2}
            y={LOGO.y + LOGO_H + 120}
            textAnchor="middle"
            fill="#ffffff"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 52 }}
          >
            <tspan ref={(el) => {
                wordRefs.current[0] = el;
              }} opacity="0">
              Your Potential.{" "}
            </tspan>
            <tspan ref={(el) => {
                wordRefs.current[1] = el;
              }} opacity="0">
              Your Path.{" "}
            </tspan>
            <tspan ref={(el) => {
                wordRefs.current[2] = el;
              }} opacity="0" fill="#8FD2C8">
              Your Future.
            </tspan>
          </text>
        </svg>

        <button
          type="button"
          onClick={play}
          className={`absolute bottom-1 right-1 text-[14px] font-semibold text-white/80 underline underline-offset-4 hover:text-brand-mint transition-opacity ${
            done ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          tabIndex={done ? 0 : -1}
        >
          Replay
        </button>
      </div>
    </div>
  );
}

/** A small node on the path, positioned once on mount. */
function NodeDot({
  at,
  pathD,
  innerRef,
}: {
  at: number;
  pathD: string;
  innerRef: (el: SVGCircleElement | null) => void;
}) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", pathD);
    const pt = p.getPointAtLength(p.getTotalLength() * at);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPos({ x: pt.x, y: pt.y });
  }, [at, pathD]);
  if (!pos) return <circle ref={innerRef} r={0} opacity="0" />;
  return <circle ref={innerRef} cx={pos.x} cy={pos.y} r={4.5} fill="#ffffff" opacity="0" />;
}
