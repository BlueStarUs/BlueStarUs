import React from "react";
import Image from "next/image";
import Link from "next/link";

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  when?: string;
}

// One services structure everywhere (home, this page, the contact form): three main services first,
// then what is included where a student needs it.
export const MAIN_PROGRAMS: ProgramItem[] = [
  {
    id: "college-planning",
    title: "College Planning",
    when: "From 8th grade",
    description:
      "A multi-year high school roadmap: course rigor, AP and IB timelines, activities, summers and research, following The Calm Way.",
    image: "/images/services/college-planning/Academic_Coursework_Curriculum_Mapping.png",
    href: "/services/college-planning",
  },
  {
    id: "college-admissions-consulting",
    title: "College Admissions",
    when: "Junior and senior year",
    description:
      "Individually tailored advising, coaching and mentoring: a balanced college list, application strategy and positioning, essays, interviews and deadlines.",
    image: "/images/services/College_Admissions_Consulting/College_Admissions_Consulting.png",
    href: "/services/college-admissions-consulting",
  },
  {
    id: "art-admissions-consulting",
    title: "Art Admissions",
    when: "BFA, MFA and design programs",
    description:
      "Portfolio curation, SlideRoom preparation, National Portfolio Day coaching and artist statements for art and design programs.",
    image: "/images/services/others_images/Dream_art_Programs.png",
    href: "/services/art-admissions-consulting",
  },
];

export const INCLUDED_PROGRAMS: ProgramItem[] = [
  {
    id: "research-internships",
    title: "Research and internships",
    description:
      "Independent research projects, faculty outreach, and applications to competitive summer programs such as SIMR, RSI and COSMOS.",
    image: "/images/services/research-internships/Original_Independent_Research_Capstone.png",
    href: "/services/research-internships",
  },
  {
    id: "application-strategy",
    title: "Application strategy and positioning",
    description:
      "A balanced list of reach, target and likely colleges, Early Decision and Early Action strategy, and a calm deadline plan.",
    image: "/images/services/Application_&_Admission_Process.png",
    href: "/services/application-strategy",
  },
  {
    id: "essay-guidance",
    title: "Essay and personal statement guidance",
    description:
      "Socratic brainstorming, topic development, structural coaching and line-by-line editorial feedback, in the student\u2019s own voice.",
    image: "/images/services/essay-guidance/Deep_Dive_Narrative_Brainstorming.png",
    href: "/services/essay-guidance",
  },
];

export const SERVICES_PROGRAMS: ProgramItem[] = [...MAIN_PROGRAMS, ...INCLUDED_PROGRAMS];

export function ServicesProgramsGrid() {
  return (
    <section className="bs-section bg-white" id="programs">
      <div className="bs-container">
        <div className="max-w-[680px] mb-10">
          <p className="bs-label mb-3">How we help</p>
          <h2 className="bs-h2 mb-4">Three ways we work with families</h2>
          <p className="bs-lead">
            Every plan is built one student at a time. Most families begin early and stay with the same counselor
            through every application.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MAIN_PROGRAMS.map((item) => (
            <li key={item.id}>
              <Link href={item.href} className="group flex h-full flex-col rounded-[10px] bg-brand-mist overflow-hidden">
                <span className="relative block aspect-[16/10] bg-[#DCE9EF]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                </span>
                <span className="block p-6 sm:p-7">
                  <span className="block font-display font-semibold text-[24px] leading-tight text-brand-ink group-hover:text-brand-royal transition-colors">
                    {item.title}
                  </span>
                  {item.when && <span className="block text-[15px] font-semibold text-brand-royal mt-2 mb-3">{item.when}</span>}
                  <span className="block text-[16px] leading-[1.6] text-brand-body">{item.description}</span>
                  <span className="bs-link inline-block mt-4 text-[16px]">Explore {item.title.toLowerCase()}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="font-display font-semibold !text-[24px] text-brand-ink mt-14 mb-2">Included where your student needs it</h3>
        <p className="text-[16px] mb-6 max-w-[640px]">
          These are part of the three services above, and families can also start with any one of them.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {INCLUDED_PROGRAMS.map((item) => (
            <li key={item.id} className="border-t-[3px] border-brand-steel pt-5">
              <Link href={item.href} className="group block">
                <span className="block font-display font-semibold text-[21px] leading-snug text-brand-ink group-hover:text-brand-royal transition-colors">
                  {item.title}
                </span>
                <span className="block mt-2 text-[16px] leading-[1.6] text-brand-body">{item.description}</span>
                <span className="bs-link inline-block mt-3 text-[15px]">Learn more</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
