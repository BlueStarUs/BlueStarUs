import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { AboutHero } from "@/components/sections/AboutHero";
import { AboutBoutique } from "@/components/sections/AboutBoutique";
import { ResultsWall } from "@/components/sections/ResultsWall";
import { TeamMembersGrid } from "@/components/sections/TeamMembersGrid";
import { CTA } from "@/components/sections/CTA";
import { DifferencePanel } from "@/components/ui/DifferencePanel";
import { TEAM_MEMBERS } from "@/lib/team-data";

export const metadata: Metadata = {
  title: "About Us & Expert College Counselors",
  description:
    "Learn about Blue Stars Admissions Consulting, founded by Dr. Amy Morgenstern. Discover our 16+ years of student success, whole-student philosophy, and senior counseling team.",
  alternates: {
    canonical: "https://bluestars.us/about",
  },
  openGraph: {
    title: "About Us & Expert College Counselors | Blue Stars",
    description:
      "Learn about Blue Stars Admissions Consulting, founded by Dr. Amy Morgenstern. Discover our 16+ years of student success, whole-student philosophy, and senior counseling team.",
    url: "https://bluestars.us/about",
    images: [
      {
        url: "/images/teams/Dr_Amy_Morgenstern.png",
        width: 1200,
        height: 630,
        alt: "Dr. Amy Morgenstern - Blue Stars Admissions Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us & Expert College Counselors | Blue Stars",
    description:
      "Learn about Blue Stars Admissions Consulting, founded by Dr. Amy Morgenstern. Discover our 16+ years of student success, whole-student philosophy, and senior counseling team.",
    images: ["/images/teams/Dr_Amy_Morgenstern.png"],
  },
};

const PROFESSIONAL_ACCREDITATIONS = [
  {
    name: "HECA",
    fullName: "Higher Education Consultants Association",
    description:
      "Dedicated to advancing high professional standards, ethical counseling practices, and student advocacy in independent college admissions consulting.",
    image: "/images/badges/heca-v2.webp",
    tag: "Verified Member",
  },
  {
    name: "WACAC",
    fullName: "Western Association for College Admission Counseling",
    description:
      "Regional affiliate of the National Association for College Admission Counseling (NACAC), upholding student-centered ethics across California, Nevada, and the West.",
    image: "/images/badges/wacac-v2.webp",
    tag: "Professional Member",
  },
  {
    name: "IECA",
    fullName: "Independent Educational Consultants Association",
    description:
      "The nation's premier professional association of experienced, vetted educational consultants committed to excellence, integrity, and whole-student mentorship.",
    image: "/images/badges/ieca-v2.webp",
    tag: "Professional Member",
  },
];

const SUCCESS_PRINCIPLES = [
  {
    step: "1",
    title: "Personal growth leads the way",
  },
  {
    step: "2",
    title: "Build life skills for now, college, and beyond.",
  },
  {
    step: "3",
    title:
      "Practice a culture of deep, open, nonjudgmental conversation and active integrated listening.",
  },
  {
    step: "4",
    title:
      "Where there is a teen, there are structured exercises leading to action plans tailor-made for them.",
  },
  {
    step: "5",
    title: "Driven by analytical thinking at every level of service.",
  },
  {
    step: "6",
    title: "Spirited by a growth mindset.",
  },
  {
    step: "7",
    title: "We believe in long-term relationships.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-white">
      <AboutHero />

      {/* Founder's note, boutique vs. large agency, family voices. #why-us is a legacy redirect target. */}
      <div id="why-us">
        <AboutBoutique />
      </div>

      {/* Admit rates vs. each college's published rate (figures from the "11x" results post) */}
      <section className="border-t border-[#ece6db] bg-brand-ivory py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Admit rates
            </p>
            <h2 className="mb-5 text-[32px] leading-[1.12] text-brand-ink sm:text-[40px]">
              How our students fare at the most selective colleges
            </h2>
            <p className="max-w-[440px] text-[16px] leading-[1.7] text-[#5b6472]">
              At the colleges families ask us about most, our students are admitted at several times the rate each
              college publishes. The full comparison covers 25 colleges.
            </p>
          </div>
          <DifferencePanel />
        </div>
      </section>

      <ResultsWall />

      {/* Families near and far */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <p className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Families near and far
            </p>
            <h2 className="text-[32px] leading-[1.12] text-brand-ink sm:text-[40px]">
              Based in San Francisco, working with families wherever they are.
            </h2>
          </div>
          <div className="space-y-5 text-[16px] leading-[1.75] text-[#4a5568] lg:pt-10">
            <p>
              Our office is in the San Francisco Bay Area, and many of our families are nearby. Others are across the
              country, from California to New York, or abroad, in Europe, Asia and the Middle East.
            </p>
            <p>
              The way we work is the same either way: one counselor who knows your student, regular one-on-one
              sessions by video or in person, and a shared plan the whole family can see.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="scroll-mt-24 border-t border-[#ece6db] bg-brand-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="mb-14 max-w-[640px]">
            <p className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-brand-blue">Our team</p>
            <h2 className="mb-5 text-[32px] leading-[1.12] text-brand-ink sm:text-[40px]">
              The people your family will actually work with
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#5b6472]">
              Educators, writers and former admissions insiders. No hand-offs to a rotating pool of junior staff.
            </p>
          </div>
          <TeamMembersGrid members={TEAM_MEMBERS} />
        </div>
      </section>

      {/* Seven principles */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <p className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
              How we think
            </p>
            <h2 className="mb-5 text-[32px] leading-[1.12] text-brand-ink sm:text-[40px]">Seven principles</h2>
            <p className="max-w-[420px] text-[16px] leading-[1.7] text-[#5b6472]">
              The ideas behind every session, from a student&apos;s first conversation with us to the final decision.
            </p>
          </div>
          <ol className="divide-y divide-[#ece6db] border-y border-[#ece6db]">
            {SUCCESS_PRINCIPLES.map((item) => (
              <li key={item.step} className="flex items-baseline gap-6 py-5">
                <span className="w-8 flex-shrink-0 font-display text-[15px] tracking-[0.08em] text-brand-ink/50">
                  {String(item.step).padStart(2, "0")}
                </span>
                <p className="font-display text-[19px] leading-[1.4] text-brand-ink sm:text-[21px]">
                  {item.title.endsWith(".") ? item.title : `${item.title}.`}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why "Blue Stars" */}
      <section className="bg-brand-ink py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[760px] px-6 text-center sm:px-10">
          <p className="mb-5 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-brand-mint">Why &ldquo;Blue Stars&rdquo;</p>
          <h2 className="mb-8 text-[30px] leading-[1.2] !text-white sm:text-[38px]">
            More than our name, it&apos;s our guiding star.
          </h2>
          <p className="mb-5 text-[16px] leading-[1.8] text-white/80">
            In astronomy, blue stars burn the hottest, shine the brightest, and illuminate the farthest corners of
            space. In our counseling practice, we believe every student possesses a distinct, powerful spark.
          </p>
          <p className="mb-5 text-[16px] leading-[1.8] text-white/80">
            Our mission is to help teens uncover, ignite, and project that spark into the world&mdash;creating college
            applications that burn brightly in selective admissions pools, and personal confidence that lasts a
            lifetime.
          </p>
          <p className="mt-8 font-display text-[18px] italic text-white/90">Dr. Amy Morgenstern, Founder</p>
        </div>
      </section>

      {/* Professional memberships */}
      <section className="border-b border-[#ece6db] bg-white py-14">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[420px]">
            <p className="mb-2 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Professional memberships
            </p>
            <p className="text-[15px] leading-[1.65] text-[#5b6472]">
              We follow the ethical standards of the three leading associations for independent college counselors.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
            {PROFESSIONAL_ACCREDITATIONS.map((badge) => (
              <li key={badge.name} className="flex items-center gap-3">
                <Image
                  src={badge.image}
                  alt={`${badge.fullName} (${badge.name})`}
                  width={96}
                  height={48}
                  className="h-10 w-auto object-contain"
                />
                <span className="sr-only">{badge.fullName}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dr. Morgenstern already appears above, so the closing invitation is text only. */}
      <CTA showPortrait={false} />
    </div>
  );
}
