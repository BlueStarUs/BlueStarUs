import React from "react";
import Link from "next/link";
import { StarTrail } from "@/components/motion/StarMotion";

const WAYPOINTS = [
  { left: "6%", top: "70%" },
  { left: "24%", top: "22%" },
  { left: "43%", top: "62%" },
  { left: "63%", top: "16%" },
  { left: "84%", top: "48%" },
];

const LINKS = [
  { label: "Our Services", href: "/services" },
  { label: "Successes", href: "/successes" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** 404: a lost star finds its way back along the path to the "Back to home" button. */
export default function NotFound() {
  return (
    <section className="bs-section bg-brand-mist">
      <div className="bs-container text-center">
        <p className="bs-label mb-3">Page not found</p>
        <h1 className="text-[36px] sm:text-[48px] leading-[1.1] text-brand-ink mb-4">This page has wandered off.</h1>
        <p className="bs-lead max-w-[560px] mx-auto">
          The page you were looking for has moved or no longer exists. Follow the star back home.
        </p>

        <div className="relative mx-auto max-w-[720px] pt-4">
          <StarTrail duration={3200} bulge={0.18} threshold={0.2} starSize={10} />
          <div className="relative h-[180px] sm:h-[220px]" aria-hidden="true">
            {WAYPOINTS.map((w) => (
              <span key={w.left} data-star-anchor className="absolute w-px h-px" style={w} />
            ))}
          </div>
          <Link
            href="/"
            data-star-anchor
            className="bs-btn relative z-10 transition-shadow duration-500 data-[reached=true]:shadow-[0_0_0_6px_rgba(17,102,176,0.18)]"
          >
            Back to home
          </Link>
        </div>

        <nav aria-label="Popular pages" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="bs-link text-[16px]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
