import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STUDENT_JOURNEYS } from "@/lib/journeys-data";

/**
 * Two or three students' paths told over time (grade 9 interest -> project -> essay -> admit).
 * Hidden until consented stories exist in src/lib/journeys-data.ts.
 */
export function StudentJourneys() {
  // Anonymous journeys can always show; a named one only with a recorded consent date.
  const journeys = STUDENT_JOURNEYS.filter((j) => !j.name || j.consentDate).slice(0, 3);
  if (!journeys.length) return null;

  return (
    <section id="student-journeys" className="bg-brand-ivory py-20 sm:py-24 border-y border-[#ece6db]">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="max-w-[640px] mb-14">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-brand-blue mb-4">
            Student journeys
          </p>
          <h2 className="text-[32px] sm:text-[40px] leading-[1.12] text-brand-ink mb-5">
            Every plan starts with who the student already is.
          </h2>
          <p className="text-[16px] leading-[1.7] text-[#5b6472]">
            A few of the paths our students have taken, from a first interest to the final decision. We share them
            without names, to protect our families&rsquo; privacy.
          </p>
        </div>

        <ol className="space-y-14">
          {journeys.map((j) => (
            <li
              key={j.id}
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,320px)_1fr] gap-8 lg:gap-16 border-t border-[#e3dccf] pt-10"
            >
              <div>
                <p className="font-display text-[28px] leading-tight text-brand-ink">{j.title}</p>
                <p className="mt-3 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#636973]">
                  {j.started}
                </p>
                {j.name && <p className="mt-4 text-[15px] leading-[1.6] text-[#4a5568]">{j.name}</p>}
              </div>

              <div>
                <ol className="relative border-l border-[#d9d1c2] ml-1.5 space-y-6">
                  {j.steps.map((step) => (
                    <li key={step.when + step.text} className="pl-7 relative">
                      <span
                        className="absolute -left-[5px] top-[0.55em] w-[9px] h-[9px] rounded-full bg-brand-ivory border border-brand-ink/50"
                        aria-hidden="true"
                      />
                      <p className="text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#636973] mb-1">
                        {step.when}
                      </p>
                      <p className="text-[15.5px] leading-[1.65] text-[#3f4a5a]">{step.text}</p>
                    </li>
                  ))}
                  <li className="pl-7 relative">
                    <span
                      className="absolute -left-[6px] top-[0.5em] w-[11px] h-[11px] rounded-full bg-brand-ink"
                      aria-hidden="true"
                    />
                    <p className="font-display italic text-[20px] sm:text-[22px] leading-[1.4] text-brand-ink">
                      {j.outcome}
                    </p>
                  </li>
                </ol>
              </div>
            </li>
          ))}
        </ol>

        <Link
          href="/successes"
          className="mt-14 inline-flex items-center gap-2 text-[14px] font-semibold text-brand-ink underline decoration-brand-mint decoration-2 underline-offset-[6px] hover:text-brand-blue"
        >
          See every result by year <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
