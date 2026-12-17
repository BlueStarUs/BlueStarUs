import React from "react";
import Link from "next/link";
import { HUBSPOT_CONSULTATION_URL } from "@/lib/constants";

const CREDENTIALS = "Founded 2010 \u00b7 Ph.D. and MFA \u00b7 Former university faculty \u00b7 Member of HECA, IECA and WACAC";

/** About page first screen: a quiet statement on the light band, one plain credentials line. */
export function AboutHero() {
  return (
    <section className="bg-brand-mist">
      <div className="bs-container pt-10 pb-14 lg:pt-14 lg:pb-[88px]">
        <nav aria-label="Breadcrumb" className="mb-8 text-[14px] text-brand-caption">
          <Link href="/" className="hover:text-brand-ink underline-offset-4 hover:underline">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-brand-ink">About</span>
        </nav>

        <p className="bs-label mb-3">About Blue Stars</p>
        <h1 className="text-[40px] sm:text-[52px] leading-[1.08] text-brand-ink max-w-[860px]">
          A boutique practice,
          <br />
          one family at a time.
        </h1>
        <p className="mt-6 bs-lead max-w-[660px]">
          Dr. Amy Morgenstern founded Blue Stars in 2010 to give each student a counselor who knows them well and stays
          with them, often from 8th grade through the final decision. We are still small on purpose.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href={HUBSPOT_CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="bs-btn">
            Book a Consultation
          </a>
          <Link href="#team" className="bs-link text-[16px]">
            Meet the team
          </Link>
        </div>

        <p className="mt-10 pt-6 border-t border-brand-border text-[15px] !text-brand-caption">{CREDENTIALS}</p>
      </div>
    </section>
  );
}
