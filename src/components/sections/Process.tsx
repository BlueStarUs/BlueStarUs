import React from "react";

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

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {GET_STARTED_STEPS.map((s) => (
            <li key={s.stepNumber}>
              <span
                className="grid place-items-center w-9 h-9 rounded-full bg-brand-royal text-white text-[15px] font-semibold mb-4"
                aria-hidden="true"
              >
                {Number(s.stepNumber)}
              </span>
              <h3 className="font-display font-semibold !text-[21px] leading-snug text-brand-ink mb-2">{s.title}</h3>
              <p className="text-[16px] leading-[1.6] text-brand-body">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
