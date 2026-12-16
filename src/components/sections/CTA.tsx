import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HUBSPOT_CONSULTATION_URL } from "@/lib/constants";

/** Closing invitation used at the foot of inner pages: one action, in the practice's own voice. */
export function CTA({ showPortrait = true }: { showPortrait?: boolean } = {}) {
  return (
    <section className="relative w-full bg-brand-ink text-white overflow-hidden" id="consultation">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] items-end gap-6">
          <div className="py-16 sm:py-20">
            <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-brand-mint mb-4">The next step</p>
            <h2 className="!text-white text-[30px] sm:text-[38px] leading-[1.12] mb-5">Start with a conversation.</h2>
            <p className="text-[16px] leading-[1.7] text-white/75 max-w-[520px] mb-8">
              Book an Initial Consultation. We&apos;ll listen to where your student is today and tell you honestly
              how we can help.
            </p>
            <Link
              href={HUBSPOT_CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#f3eee5] !text-brand-ink text-[14.5px] font-semibold font-heading transition-colors"
            >
              Book an Initial Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {showPortrait && (
          <div className="relative hidden sm:flex justify-center lg:justify-end self-end">
            <div className="relative w-[260px] lg:w-[320px] h-[250px] lg:h-[300px]">
              <Image
                src="/images/teams/dr-amy-morgenstern-cutout.webp"
                alt="Dr. Amy Morgenstern, founder of Blue Stars Admissions Consulting"
                fill
                sizes="(max-width: 1024px) 260px, 320px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
