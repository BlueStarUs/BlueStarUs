import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { AboutHero } from "@/components/sections/AboutHero";
import { TeamMembersGrid } from "@/components/sections/TeamMembersGrid";
import { GuidingStarFilm } from "@/components/ui/GuidingStarFilm";
import { CTA } from "@/components/sections/CTA";
import { DifferencePanel, CHART_NOTE } from "@/components/ui/DifferencePanel";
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

// How we work: the practice's own commitments (no competitor comparison here; the founder's note on Home
// carries the one measured comparison, per the review notes).
const HOW_WE_WORK = [
  { topic: "Your counselor", text: "One dedicated senior counselor for your family, often from 8th grade through the final decision." },
  { topic: "Who we take on", text: "A limited number of families, so we start by making sure we are the right fit for each other." },
  { topic: "Your student\u2019s story", text: "A plan built around who your student already is, drawn out through Socratic conversation." },
  { topic: "How we decide", text: "College lists, timelines and strategy grounded in admissions data, not guesswork." },
  { topic: "Who leads", text: "Founded in 2010 and led by Dr. Amy Morgenstern, Ph.D., MFA, a former university professor." },
];

export default function AboutPage() {
  const founder = TEAM_MEMBERS[0];
  return (
    <div className="w-full bg-white">
      <AboutHero />

      {/* Dr. Morgenstern's story (the homepage "Read Dr. Morgenstern's story" link lands here) */}
      <section id="founder-story" className="bs-section bg-white scroll-mt-24">
        <div className="bs-container grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
          <div className="w-full max-w-[300px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-brand-mist">
              <Image src={founder.image} alt={founder.name} fill sizes="300px" className="object-cover object-top" />
            </div>
            <p className="mt-3 text-[14px] !text-brand-caption">{founder.credentials}</p>
          </div>
          <div className="max-w-[720px]">
            <p className="bs-label mb-3">Our founder</p>
            <h2 className="bs-h2 mb-6">Dr. Amy Morgenstern</h2>
            <p className="bs-lead mb-6">{founder.bio}</p>
            <p className="text-[16px]">
              Read her{" "}
              <Link href="/#founder" className="bs-link">
                note to families
              </Link>{" "}
              and see{" "}
              <Link href="/#recent-admissions" className="bs-link">
                our results in numbers
              </Link>{" "}
              on the home page.
            </p>
          </div>
        </div>
      </section>

      {/* How we work. #why-us is a legacy redirect target. */}
      <section id="why-us" className="bs-section bg-brand-mist scroll-mt-24">
        <div className="bs-container grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-10 lg:gap-16">
          <div>
            <p className="bs-label mb-3">How we work</p>
            <h2 className="bs-h2 mb-4">A boutique practice, by design</h2>
            <p className="bs-lead">Every family is known by the person guiding them.</p>
          </div>
          <dl className="border-t border-brand-border">
            {HOW_WE_WORK.map((row) => (
              <div key={row.topic} className="grid grid-cols-1 sm:grid-cols-[200px_minmax(0,1fr)] gap-1 sm:gap-6 py-5 border-b border-brand-border">
                <dt className="font-display font-semibold text-[20px] text-brand-ink">{row.topic}</dt>
                <dd className="text-[16px] sm:text-[17px] leading-[1.6] text-brand-body">{row.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Admit rates vs. each college's published rate (figures from the "11x" results post) */}
      <section className="bs-section bg-white">
        <div className="bs-container grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="bs-label mb-3">Admit rates</p>
            <h2 className="bs-h2 mb-4">How our students fare at the most selective colleges</h2>
            <p className="bs-lead max-w-[460px]">
              At the colleges families ask us about most, our students are admitted at several times the rate each
              college publishes. The full comparison covers 25 colleges.
            </p>
          </div>
          <figure>
            <DifferencePanel />
            <figcaption className="mt-3 text-[14px] leading-[1.55]">{CHART_NOTE}</figcaption>
          </figure>
        </div>
      </section>

      {/* Families near and far */}
      <section className="bs-section bg-brand-mist">
        <div className="bs-container grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="bs-label mb-3">Families near and far</p>
            <h2 className="bs-h2">Based in San Francisco, working with families wherever they are.</h2>
          </div>
          <div className="space-y-5 lg:pt-9">
            <p className="bs-lead">
              Our office is in the San Francisco Bay Area, and many of our families are nearby. Others are across the
              country, from California to New York, or abroad, in Europe, Asia and the Middle East.
            </p>
            <p className="bs-lead">
              The way we work is the same either way: one counselor who knows your student, regular one-on-one
              sessions by video or in person, and a shared plan the whole family can see.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="scroll-mt-24 bs-section bg-white">
        <div className="bs-container">
          <div className="mb-10 max-w-[680px]">
            <p className="bs-label mb-3">Our team</p>
            <h2 className="bs-h2 mb-4">The people your family will actually work with</h2>
            <p className="bs-lead">
              Educators, writers and a former admissions officer. No hand-offs to a rotating pool of junior staff.
            </p>
          </div>
          <TeamMembersGrid members={TEAM_MEMBERS} />
        </div>
      </section>

      {/* Seven principles */}
      <section className="bs-section bg-brand-mist">
        <div className="bs-container grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="bs-label mb-3">How we think</p>
            <h2 className="bs-h2 mb-4">Seven principles</h2>
            <p className="bs-lead max-w-[420px]">
              The ideas behind every session, from a student&apos;s first conversation with us to the final decision.
            </p>
          </div>
          <ol className="border-t border-brand-border">
            {SUCCESS_PRINCIPLES.map((item) => (
              <li key={item.step} className="flex items-baseline gap-5 py-4 border-b border-brand-border">
                <span className="w-6 flex-shrink-0 text-[16px] font-semibold text-brand-royal">{item.step}</span>
                <p className="font-display font-semibold text-[19px] leading-[1.4] !text-brand-ink sm:text-[21px]">
                  {item.title.endsWith(".") ? item.title : `${item.title}.`}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why "Blue Stars", with the guiding-star film (rebuilt in code from the brand film) */}
      <section className="bs-section bg-brand-deepTeal text-white">
        <div className="bs-container grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-12 items-center">
          <div>
            <p className="mb-3 text-[15px] font-semibold !text-brand-mint">Why &ldquo;Blue Stars&rdquo;</p>
            <h2 className="mb-6 text-[30px] leading-[1.2] !text-white lg:text-[38px]">
              More than our name, it&apos;s our guiding star.
            </h2>
            <p className="mb-5 text-[17px] leading-[1.7] !text-white/90">
              In astronomy, blue stars burn the hottest, shine the brightest, and illuminate the farthest corners of
              space. In our counseling practice, we believe every student possesses a distinct, powerful spark.
            </p>
            <p className="mb-6 text-[17px] leading-[1.7] !text-white/90">
              Our mission is to help teens uncover that spark, develop it and share it with the world: in college
              applications that sound like them, and in a confidence that lasts a lifetime.
            </p>
            <p className="text-[16px] font-semibold !text-white">Dr. Amy Morgenstern, Founder</p>
          </div>
          <GuidingStarFilm className="w-full" />
        </div>
      </section>

      {/* Professional memberships */}
      <section className="py-12 bg-white border-b border-brand-border">
        <div className="bs-container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[460px]">
            <p className="bs-label mb-2">Professional memberships</p>
            <p className="text-[16px]">
              We follow the ethical standards of the three leading associations for independent college counselors.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
            {PROFESSIONAL_ACCREDITATIONS.map((badge) => (
              <li key={badge.name}>
                <Image
                  src={badge.image}
                  alt={`${badge.fullName} (${badge.name})`}
                  width={96}
                  height={48}
                  className="h-10 w-auto object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA showPortrait={false} />
    </div>
  );
}
