import React from "react";
import Link from "next/link";

/**
 * Highly selective colleges where Blue Stars students have been admitted.
 * Every name below appears in the admissions records in src/lib/successes-data.ts.
 * School names are set in type rather than logos, so the strip stays on-brand and
 * avoids implying any affiliation with the universities.
 */
const ADMITTED_SCHOOLS = [
  "Harvard",
  "Stanford",
  "Yale",
  "Princeton",
  "MIT",
  "Columbia",
  "UPenn",
  "Brown",
  "Dartmouth",
  "Cornell",
  "Caltech",
  "UChicago",
  "Duke",
  "Johns Hopkins",
  "Northwestern",
  "Rice",
  "WashU",
  "Carnegie Mellon",
  "Georgetown",
  "Emory",
  "Notre Dame",
  "UC Berkeley",
  "UCLA",
  "NYU Stern",
  "USC",
  "Tufts",
  "Harvey Mudd",
  "Boston College",
];

/** The schools as one static, readable line under the homepage hero (no scrolling strip). */
export function AdmitsTicker() {
  return (
    <section aria-labelledby="admits-label" className="w-full bg-white border-b border-brand-border">
      <div className="bs-container py-8 lg:py-9 grid gap-4 lg:gap-8 lg:grid-cols-[220px_minmax(0,1fr)_auto] lg:items-center">
        <p id="admits-label" className="text-[15px] font-semibold !text-brand-ink leading-snug">
          Blue Stars students have been admitted to
        </p>
        <ul className="font-display text-[18px] sm:text-[19px] leading-[1.6] text-brand-ink">
          {ADMITTED_SCHOOLS.map((school, i) => (
            <li key={school} className="inline">
              {school}
              {i < ADMITTED_SCHOOLS.length - 1 && (
                <span className="text-brand-steel" aria-hidden="true">
                  {" \u00b7 "}
                </span>
              )}
            </li>
          ))}
        </ul>
        <Link href="/successes" className="bs-link text-[15px] whitespace-nowrap justify-self-start">
          All results
        </Link>
      </div>
    </section>
  );
}
