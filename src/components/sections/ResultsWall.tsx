import React from "react";
import Link from "next/link";
import { SUCCESS_CYCLES } from "@/lib/successes-data";
import { OUTCOMES, TOP25_STUDENT_SHARE } from "@/lib/outcomes-data";

const SELECTIVE_TAGS = ["Ivy League", "Elite Privates"];

/**
 * Data-led proof: figures are computed from the latest cycle in successes-data.ts,
 * so they update automatically when that file is updated.
 */
export function ResultsWall() {
  const cycle = SUCCESS_CYCLES[0];
  if (!cycle) return null;

  const offers = cycle.admissions.reduce((sum, a) => sum + (a.count ?? 1), 0);
  const colleges = cycle.admissions.length;
  const selective = Array.from(
    new Set(
      cycle.admissions
        .filter((a) => a.tags?.some((t) => SELECTIVE_TAGS.includes(t)))
        .map((a) => a.institution)
        .filter((name) => !name.includes("–")) // skip sub-school duplicates
    )
  ).sort((a, b) => a.localeCompare(b));

  // Long-run figures across every class (src/lib/outcomes-data.ts), then this season's list.
  const fmt = (n: number) => n.toLocaleString("en-US");
  const stats = [
    { value: fmt(OUTCOMES.offers), label: `offers of admission, Classes of ${OUTCOMES.firstClass} to ${OUTCOMES.lastClass}` },
    { value: `${TOP25_STUDENT_SHARE}%`, label: "of our students admitted to at least one top-25 university" },
    { value: fmt(OUTCOMES.ivyLeagueOffers), label: "Ivy League offers" },
    { value: fmt(OUTCOMES.colleges), label: "different colleges and universities" },
  ];

  return (
    <section id="recent-admissions" className="relative w-full bg-brand-royal text-white bs-section">
      <div className="bs-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10">
          <div>
            <p className="text-[15px] font-semibold !text-white/85 mb-3">Results, in numbers</p>
            <h2 className="text-[32px] lg:text-[42px] leading-[1.15] !text-white max-w-[680px]">
              {OUTCOMES.lastClass - OUTCOMES.firstClass + 1} graduating classes, {fmt(OUTCOMES.students)} students
            </h2>
          </div>
          <Link
            href="/successes"
            className="text-[16px] font-semibold text-white underline underline-offset-4 decoration-1 hover:text-brand-mint whitespace-nowrap"
          >
            See every result by year &rarr;
          </Link>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-8 mb-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display font-semibold text-[48px] lg:text-[56px] leading-none text-white">
                  {s.value}
                </span>
                <span className="block mt-3 text-[16px] leading-snug text-white/90 max-w-[230px]">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mb-10 text-[15px] !text-white/85 max-w-[680px]">
          Counts include only offers earned while the student worked with Blue Stars.
        </p>

        <div className="border-t border-white/25 pt-8">
          <p className="text-[16px] font-semibold !text-white mb-3">
            In {cycle.year}: {offers} offers from {colleges} colleges, including
          </p>
          <ul className="text-[15px] leading-[1.75] text-white/90">
            {selective.map((name, i) => (
              <li key={name} className="inline">
                {name}
                {i < selective.length - 1 && <span aria-hidden="true">{" \u00b7 "}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
