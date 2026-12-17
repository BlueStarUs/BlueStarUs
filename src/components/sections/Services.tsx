import React from "react";
import Link from "next/link";

interface ServiceRow {
  number: string;
  dot: string;
  title: string;
  when: string;
  description: string;
  href: string;
}

const PRIMARY_SERVICES: ServiceRow[] = [
  {
    number: "01",
    dot: "bg-brand-brightBlue",
    title: "College Planning",
    when: "From 8th grade",
    description:
      "Find the right colleges for your goals, interests and profile with a multi-year Calm Way roadmap: courses, activities, summers and research, planned well before senior year.",
    href: "/services/college-planning",
  },
  {
    number: "02",
    dot: "bg-brand-royal",
    title: "College Admissions",
    when: "Junior and senior year",
    description:
      "Individually tailored advising, coaching and mentoring: a balanced college list, application strategy and positioning, essays, interviews and deadlines.",
    href: "/services/college-admissions-consulting",
  },
  {
    number: "03",
    dot: "bg-brand-turquoise",
    title: "Art Admissions",
    when: "BFA, MFA and design programs",
    description:
      "Portfolio mentorship and a compelling artist statement for top art and design schools, guided by a founder who holds an MFA in contemporary art.",
    href: "/services/art-admissions-consulting",
  },
];

const ALSO_INCLUDED = [
  { label: "Research and internships", href: "/services/research-internships" },
  { label: "Application strategy and positioning", href: "/services/application-strategy" },
  { label: "Essay and personal statement guidance", href: "/services/essay-guidance" },
];

/** Three ways we work with families: three white cards on the light band, add-ons as links. */
export function Services() {
  return (
    <section id="services" className="relative w-full bg-brand-mist bs-section">
      <div className="bs-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10">
          <div className="max-w-[640px]">
            <p className="bs-label mb-3">How we help</p>
            <h2 className="bs-h2 mb-4">Three ways we work with families</h2>
            <p className="bs-lead">
              Every plan is built one student at a time. Most families begin early and stay with the same counselor
              through every application.
            </p>
          </div>
          <Link href="/services" className="bs-link text-[16px] whitespace-nowrap">
            View all services &rarr;
          </Link>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRIMARY_SERVICES.map((s) => (
            <li key={s.number}>
              <Link href={s.href} className="group bs-card flex h-full flex-col p-7 sm:p-8">
                <span className={`block w-10 h-10 rounded-full ${s.dot} mb-6`} aria-hidden="true" />
                <span className="block font-display font-semibold text-[24px] text-brand-ink leading-tight group-hover:text-brand-royal transition-colors">
                  {s.title}
                </span>
                <span className="block text-[15px] font-semibold text-brand-royal mt-2 mb-3">{s.when}</span>
                <span className="block text-[16px] leading-[1.65] text-brand-body">{s.description}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline gap-x-6 gap-y-2">
          <p className="text-[16px] !text-brand-body">Included where your student needs it:</p>
          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
            {ALSO_INCLUDED.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="text-[16px] text-brand-royal underline underline-offset-4 decoration-1 hover:text-brand-ink">
                  {a.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
