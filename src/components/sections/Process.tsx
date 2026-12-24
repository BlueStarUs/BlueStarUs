import React from "react";
import { StarTrail } from "@/components/motion/StarMotion";

interface ProcessStepItem {
  stepNumber: string;
  title: string;
  description: string;
}

// Written in the practice's own calm, first-person voice (brief: "Tone").
const GET_STARTED_STEPS: ProcessStepItem[] = [
  {
    stepNumber: "01",
    title: "A first conversation",
    description:
      "You tell us about your student: their interests, their school, what worries you and what you hope for. We explain how we work, and together we decide whether we are the right fit.",
  },
  {
    stepNumber: "02",
    title: "A 75-minute Strategy Consultation",
    description:
      "If we are, our lead counselor spends 75 minutes with your family reviewing transcripts, activities and early college ideas, and sketches a plan around who your student already is.",
  },
  {
    stepNumber: "03",
    title: "One counselor, start to finish",
    description:
      "Your family works with one dedicated counselor, often from 8th grade through the final decision, with regular one-on-one check-ins along the way.",
  },
  {
    stepNumber: "04",
    title: "Growth first, then applications",
    description:
      "Courses, summers and projects build real confidence. When applications arrive, the same counselor guides the college list, essays and deadlines, and your student writes in their own voice.",
  },
];

export function Process() {
  return (
    <section id="planning" className="relative w-full bg-white bs-section">
      <div className="bs-container">
        <div className="max-w-[680px] mb-10">
          <p className="bs-label mb-3">How we work with your family</p>
          <h2 className="bs-h2 mb-4">From a first conversation to a lasting partnership</h2>
          <p className="bs-lead">
            We take on a limited number of families, so we start by making sure we are the right fit for each other.
          </p>
        </div>

        {/* The signature star travels through the four steps and lights each number as it arrives. */}
        <div className="relative">
          <StarTrail duration={2600} />
          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-x-8 gap-y-8">
            {GET_STARTED_STEPS.map((s) => (
              <li key={s.stepNumber} className="grid grid-cols-[36px_minmax(0,1fr)] gap-x-4 lg:block">
                <span
                  data-star-anchor
                  className="relative z-10 grid place-items-center w-9 h-9 rounded-full border-2 border-brand-royal bg-white text-brand-royal text-[15px] font-semibold lg:mb-4 transition-colors duration-500 data-[reached=true]:bg-brand-royal data-[reached=true]:text-white"
                  aria-hidden="true"
                >
                  {Number(s.stepNumber)}
                </span>
                <div>
                  <h3 className="font-display font-semibold !text-[21px] leading-snug text-brand-ink mb-2">{s.title}</h3>
                  <p className="text-[16px] leading-[1.6] text-brand-body">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
