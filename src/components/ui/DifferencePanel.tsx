import React from "react";
import Image from "next/image";
import Link from "next/link";
import { RevealOnce, STAR_POINTS } from "@/components/motion/StarMotion";

/**
 * Figures are taken from Blue Stars' published acceptance-rate comparison
 * (blog: "11x Higher Than Stanford's Own Admission Rate"). Update both together.
 */
const ROWS = [
  { college: "Stanford", logo: "/images/colleges/stanford.webp", ours: 45, official: 4, multiple: 11 },
  { college: "Princeton", logo: "/images/colleges/princeton.webp", ours: 43, official: 4, multiple: 11 },
  { college: "Dartmouth", logo: "/images/colleges/dartmouth.webp", ours: 50, official: 6, multiple: 8 },
  { college: "Columbia", logo: "/images/colleges/columbia.webp", ours: 42, official: 6, multiple: 7 },
  { college: "Brown", logo: "/images/colleges/brown.webp", ours: 28, official: 6, multiple: 5 },
];

/** Bars share one scale so the gap between the two rates is honest. */
const SCALE_MAX = 66;
const pct = (n: number) => `${(n / SCALE_MAX) * 100}%`;
const TOP_MULTIPLE = Math.max(...ROWS.map((r) => r.multiple));

/**
 * TODO(Amy): the review notes ask for the years covered and the number of applicants (N) per college
 * under this chart. Those come from the source of the published comparison, not from the outcomes workbook,
 * so `CHART_NOTE` below says only what is certain until Amy supplies them.
 */
export const CHART_NOTE =
  "Blue Stars rate: the share of Blue Stars applicants admitted to each college, from Dr. Morgenstern\u2019s published comparison. Official rate: the college\u2019s published admit rate.";

/** Data-led panel for "Why Choose Blue Stars": glowing bars compare Blue Stars results with official rates. */
export function DifferencePanel() {
  return (
    <div className="relative overflow-hidden rounded-[10px] bg-brand-deepTeal text-white p-6 sm:p-9">
      <div className="relative z-10">
        <p className="text-[15px] font-semibold !text-brand-mint mb-4">Data driven, not guesswork</p>

        <h3 className="font-display !text-white font-semibold leading-[1.05] mb-4">
          <span className="block text-[48px] sm:text-[60px] !text-brand-mint">Up to {TOP_MULTIPLE}&times;</span>
          <span className="relative mt-1 inline-block text-[26px] sm:text-[34px]">
            the official admit rate
          </span>
        </h3>

        <p className="mt-5 text-[16px] leading-[1.6] !text-white/85 max-w-[460px] mb-6">
          Blue Stars students&rsquo; acceptance rate compared with each college&rsquo;s published rate, at selected
          colleges.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-white/90 mb-6">
          <span className="inline-flex items-center gap-2.5">
            <span className="h-2.5 w-9 rounded-full bg-brand-mint" aria-hidden="true" />
            Blue Stars students
          </span>
          <span className="inline-flex items-center gap-2.5">
            <span className="h-2.5 w-9 rounded-full bg-white/40" aria-hidden="true" />
            College&rsquo;s official rate
          </span>
        </div>

        {/* Bars grow once when the chart scrolls into view; a small star marks the end of each Blue Stars bar. */}
        <RevealOnce>
        <ul className="rounded-[10px] bg-white/[0.06] px-4 sm:px-6 divide-y divide-white/10">
          {ROWS.map((r, ri) => (
            <li
              key={r.college}
              className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[152px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 sm:gap-x-5 py-4 sm:py-3.5"
            >
              <span className="sr-only">
                {r.college}: Blue Stars students {r.ours}% accepted versus an official rate of {r.official}%, about{" "}
                {r.multiple} times higher.
              </span>

              <span aria-hidden="true" className="flex items-center gap-3 min-w-0">
                <span className="relative block h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-white/30">
                  <Image src={r.logo} alt="" fill sizes="40px" className="object-contain p-1.5" />
                </span>
                <span className="text-[15px] sm:text-[16px] font-semibold text-white font-sans truncate">{r.college}</span>
              </span>

              <div aria-hidden="true" className="order-last col-span-2 space-y-2 sm:order-none sm:col-span-1 sm:space-y-1.5">
                <div className="relative h-2.5 rounded-full bg-white/10">
                  <div
                    className="bs-grow absolute inset-y-0 left-0 rounded-full bg-brand-mint"
                    style={{ "--w": pct(r.ours), "--d": `${ri * 0.12}s` } as React.CSSProperties}
                  >
                    <svg viewBox="-1 -1 2 2" className="bs-grow-star absolute -right-[7px] top-1/2 -mt-[7px] w-[14px] h-[14px]">
                      <polygon points={STAR_POINTS} fill="#ffffff" />
                    </svg>
                  </div>
                  <span
                    className="bs-grow-label absolute top-1/2 -translate-y-1/2 pl-2 text-[13px] font-semibold text-white"
                    style={{ "--w": pct(r.ours), "--d": `${ri * 0.12}s` } as React.CSSProperties}
                  >
                    {r.ours}%
                  </span>
                </div>
                <div className="relative h-2 rounded-full bg-white/10">
                  <div
                    className="bs-grow absolute inset-y-0 left-0 rounded-full bg-white/45"
                    style={{ "--w": pct(r.official), "--d": `${ri * 0.12 + 0.15}s` } as React.CSSProperties}
                  />
                  <span
                    className="bs-grow-label absolute top-1/2 -translate-y-1/2 text-[12px] text-white/75 whitespace-nowrap"
                    style={{ "--w": pct(r.official), "--d": `${ri * 0.12 + 0.15}s` } as React.CSSProperties}
                  >
                    {r.official}%
                  </span>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="min-w-[3.4rem] justify-self-end text-right font-display font-semibold text-[22px] leading-tight text-white"
              >
                {r.multiple}&times;
              </span>
            </li>
          ))}
        </ul>
        </RevealOnce>

        <Link
          href="/blog/11x-higher-than-stanfords-own-admission-rate"
          className="bs-btn bs-btn-white mt-7"
        >
          See all 25 colleges
        </Link>
      </div>
    </div>
  );
}
