import React from "react";
import { ServiceFAQAccordion } from "@/components/sections/ServiceFAQAccordion";

interface ServicesDifferenceProps {
  faqs: Array<{ question: string; answer: string }>;
}

/** How we work (no competitor comparison, no outcome promises) beside the page's one FAQ accordion. */
export function ServicesDifference({ faqs }: ServicesDifferenceProps) {
  return (
    <section className="bs-section bg-white">
      <div className="bs-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <p className="bs-label mb-3">How we work</p>
          <h2 className="bs-h2 mb-5">Whole-student mentoring for lifelong confidence</h2>
          <p className="bs-lead mb-4">
            Blue Stars takes a life-coaching approach. Founded by Dr. Amy Morgenstern, we partner with students to
            build genuine self-awareness, leadership and academic resilience.
          </p>
          <p className="bs-lead">
            The aim is a strong application and a student who arrives on campus ready: organized, a confident writer,
            and curious about ideas.
          </p>
        </div>

        <div>
          <p className="bs-label mb-3">Common questions</p>
          <h2 className="font-display font-semibold text-[26px] text-brand-ink mb-4">Frequently asked questions</h2>
          <ServiceFAQAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
