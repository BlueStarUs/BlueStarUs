import React from "react";
import Image from "next/image";
import Link from "next/link";

const PILLARS = [
  {
    title: "Personalized",
    text: "One dedicated counselor per family, and a plan built around who your student already is.",
  },
  {
    title: "Data driven",
    text: "College lists, timelines and strategy grounded in admissions data, not guesswork.",
  },
  {
    title: "Results oriented",
    text: "Clear milestones from early high school to decision day, measured every step of the way.",
  },
];

/** A short, signed note from the founder, placed directly under the school list. */
export function FounderNote() {
  return (
    <section id="founder" className="relative w-full bg-white bs-section">
      <div className="bs-container grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
        <div className="w-full max-w-[300px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-brand-mist">
            <Image
              src="/images/teams/Dr_Amy_Morgenstern.png"
              alt="Dr. Amy Morgenstern, founder of Blue Stars Admissions Consulting"
              fill
              sizes="(max-width: 1024px) 300px, 300px"
              className="object-cover object-top"
            />
          </div>
          <p className="mt-3 text-[14px] !text-brand-caption">Ph.D. Philosophy &middot; MFA Contemporary Art</p>
        </div>

        <div>
          <p className="bs-label mb-3">A note from our founder</p>
          <h2 className="bs-h2 mb-6">We never treat students like numbers on an assembly line.</h2>
          <blockquote className="text-[17px] sm:text-[18px] leading-[1.7] text-brand-body mb-5">
            &ldquo;We intentionally founded Blue Stars as a boutique admissions firm. Unlike commercial agencies that
            churn out hundreds of formulaic applications, our senior team limits our student cohort to mentor each
            teenager with deep Socratic inquiry, institutional data, and unwavering personal care.&rdquo;
          </blockquote>
          {/* Dr. Morgenstern's own signature, traced to a vector so it stays sharp at any size. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/teams/dr-amy-morgenstern-signature.svg"
            alt="Signature of Dr. Amy Morgenstern"
            width={2210}
            height={360}
            className="w-[180px] sm:w-[200px] h-auto -ml-1 mb-1"
            loading="lazy"
          />
          <p className="text-[15px] font-semibold !text-brand-ink mb-10">
            Dr. Amy Morgenstern &middot; Founder and Principal Consultant
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 border-t border-brand-border pt-8">
            {PILLARS.map((p) => (
              <div key={p.title}>
                <dt className="font-display font-semibold text-[20px] text-brand-ink mb-2">{p.title}</dt>
                <dd className="text-[16px] leading-[1.6] text-brand-body">{p.text}</dd>
              </div>
            ))}
          </dl>

          <Link href="/about" className="bs-link inline-block mt-8 text-[16px]">
            Read Dr. Morgenstern&rsquo;s story
          </Link>
        </div>
      </div>
    </section>
  );
}
