import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HUBSPOT_CONSULTATION_URL } from "@/lib/constants";

/** Closing invitation used at the foot of inner pages: one action, in the practice's own voice. */
export function CTA({ showPortrait = true }: { showPortrait?: boolean } = {}) {
  return (
    <section className="relative w-full bg-brand-royal text-white overflow-hidden" id="consultation">
      <div className="bs-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] items-end gap-6">
          <div className="py-14 lg:py-[88px]">
            <p className="text-[15px] font-semibold !text-white/85 mb-3">The next step</p>
            <h2 className="!text-white text-[32px] lg:text-[42px] leading-[1.15] mb-4">Start with a conversation.</h2>
            <p className="text-[17px] leading-[1.65] !text-white/90 max-w-[540px] mb-8">
              Book an Initial Consultation. We&apos;ll listen to where your student is today and tell you honestly
              how we can help.
            </p>
            <Link
              href={HUBSPOT_CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bs-btn bs-btn-white"
            >
              Book an Initial Consultation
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
