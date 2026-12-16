import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HUBSPOT_CONSULTATION_URL } from "@/lib/constants";

const CREDENTIALS = [
  "Founded 2010",
  "Ph.D. & MFA",
  "Former university faculty",
  "San Francisco",
  "HECA · IECA · WACAC",
];

/**
 * About page first screen: a quiet, editorial statement on ivory (no stock photography).
 * Dr. Morgenstern's portrait and note follow directly below in AboutBoutique.
 */
export function AboutHero() {
  return (
    <section className="bg-brand-ivory border-b border-[#ece6db]">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <nav aria-label="Breadcrumb" className="mb-10 text-[12.5px] text-[#636973]">
          <Link href="/" className="hover:text-brand-ink">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-brand-ink">About</span>
        </nav>

        <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-brand-blue mb-5">About Blue Stars</p>
        <h1 className="text-[40px] sm:text-[58px] leading-[1.05] text-brand-ink max-w-[860px]">
          A boutique practice,
          <br />
          <em className="text-brand-blue">one family at a time.</em>
        </h1>
        <p className="mt-7 text-[17px] sm:text-[18px] leading-[1.7] text-[#4a5568] max-w-[640px]">
          Dr. Amy Morgenstern founded Blue Stars in 2010 to give each student a counselor who knows them well and stays
          with them, often from 8th grade through the final decision. We are still small on purpose.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href={HUBSPOT_CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-ink px-6 py-3.5 text-[14.5px] font-semibold !text-white hover:bg-[#0e2547] transition-colors"
          >
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="#team"
            className="text-[14.5px] font-semibold text-brand-ink underline decoration-brand-mint decoration-2 underline-offset-[6px] hover:text-brand-blue"
          >
            Meet the team
          </Link>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#e6dfd3] pt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#636973]">
          {CREDENTIALS.map((c, i) => (
            <li key={c} className="flex items-center gap-6">
              {i > 0 && (
                <span className="text-brand-mint" aria-hidden="true">
                  &#9733;
                </span>
              )}
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
