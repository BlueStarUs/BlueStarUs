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
    <section id="planning" className="relative w-full bg-brand-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="max-w-[640px] mb-14">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-brand-blue mb-4">
            How we work with your family
          </p>
          <h2 className="text-[32px] sm:text-[42px] leading-[1.1] text-brand-ink mb-5">
            From a first conversation to a lasting partnership
          </h2>
          <p className="text-[16px] leading-[1.7] text-[#5b6472]">
            We take on a limited number of families, so we start by making sure we are the right fit for each other.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {GET_STARTED_STEPS.map((s) => (
            <li key={s.stepNumber} className="border-t border-brand-ink/25 pt-6">
              <span className="block font-display text-[40px] leading-none text-brand-blue mb-5">{s.stepNumber}</span>
              <h3 className="font-display !text-brand-ink text-[21px] leading-snug !font-medium mb-3">{s.title}</h3>
              <p className="text-[14.5px] leading-[1.7] text-[#5b6472]">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
