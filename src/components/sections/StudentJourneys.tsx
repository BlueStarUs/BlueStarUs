import React from "react";
import Link from "next/link";
import { StarTrail } from "@/components/motion/StarMotion";
import { STUDENT_JOURNEYS } from "@/lib/journeys-data";

/**
 * Two or three students' paths told over time (grade 9 interest -> project -> essay -> admit).
 * Hidden until consented stories exist in src/lib/journeys-data.ts.
 */
export function StudentJourneys() {
  // Anonymous journeys can always show; a named one only with a recorded consent date.
  const journeys = STUDENT_JOURNEYS.filter((j) => !j.name || j.consentDate).slice(0, 3);
  if (!journeys.length) return null;

  const rules = ["border-brand-brightBlue", "border-brand-royal", "border-brand-turquoise"];

  return (
    <section id="student-journeys" className="bg-white bs-section">
      <div className="bs-container">
        <div className="max-w-[680px] mb-10">
          <p className="bs-label mb-3">Student journeys</p>
          <h2 className="bs-h2 mb-4">Every plan starts with who the student already is.</h2>
          <p className="bs-lead">
            A few of the paths our students have taken, from a first interest to the final decision. We share them
            without names, to protect our families&rsquo; privacy.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
          {journeys.map((j, i) => (
            <li key={j.id} className={`border-t-[3px] ${rules[i % rules.length]} pt-6`}>
              <h3 className="font-display font-semibold !text-[22px] leading-tight text-brand-ink">{j.title}</h3>
              <p className="mt-2 text-[15px] !text-brand-caption">{j.started}</p>
              {j.name && <p className="mt-3 text-[16px] leading-[1.6] text-brand-body">{j.name}</p>}

              {/* A star walks down the journey, one step at a time, and lights up the outcome at the end. */}
              <div className="relative mt-5">
                <StarTrail duration={2200} delay={i * 350} starSize={7} />
                <ol className="relative space-y-4">
                  {j.steps.map((step) => (
                    <li key={step.when + step.text} className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-3">
                      <span
                        data-star-anchor
                        aria-hidden="true"
                        className="relative z-10 mt-[7px] w-3 h-3 rounded-full border-2 border-brand-steel bg-white transition-colors duration-500 data-[reached=true]:border-brand-royal data-[reached=true]:bg-brand-royal"
                      />
                      <p className="text-[16px] leading-[1.6] text-brand-body">
                        <span className="font-semibold text-brand-ink">{step.when}.</span> {step.text}
                      </p>
                    </li>
                  ))}
                  <li className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-3">
                    <span
                      data-star-anchor
                      aria-hidden="true"
                      className="relative z-10 mt-[5px] w-3.5 h-3.5 -ml-px rotate-45 border-2 border-brand-steel bg-white transition-colors duration-500 data-[reached=true]:border-brand-royal data-[reached=true]:bg-brand-royal"
                    />
                    <p
                      data-star-final
                      className="text-[16px] leading-[1.55] font-semibold !text-brand-ink transition-colors duration-700 data-[reached=true]:!text-brand-royal"
                    >
                      {j.outcome}
                    </p>
                  </li>
                </ol>
              </div>
            </li>
          ))}
        </ol>

        <Link href="/successes" className="bs-link inline-block mt-10 text-[16px]">
          See every result by year &rarr;
        </Link>
      </div>
    </section>
  );
}
