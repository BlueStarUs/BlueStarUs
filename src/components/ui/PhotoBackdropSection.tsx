import React from "react";
import { cn } from "@/lib/utils";

/**
 * Full-width section with a photo behind its content, used for the "What we focus on" section of
 * every service page so the six pages match.
 *
 * - The photo is served through Next's image optimizer (a 1920px WebP/AVIF), not as the raw PNG.
 * - On tablets and up it covers the section and stays still while the page scrolls; on phones it
 *   is a band across the top that fades into navy.
 * - A navy fade at the top keeps the white heading readable on bright photos.
 */
export function PhotoBackdropSection({
  image,
  className,
  children,
  id,
}: {
  /** Path under /public, e.g. "/images/services/college-planning/....png". */
  image: string;
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  const optimized = `/_next/image?url=${encodeURIComponent(image)}&w=1920&q=75`;
  return (
    <section
      id={id}
      className={cn(
        // Phones: the photo fills a 520px band at the top and the section continues in navy (a tall
        // section with background-size: cover would zoom the photo into a blur).
        // Tablets and up: the photo covers the section and stays still while the page scrolls.
        "relative overflow-hidden bg-brand-ink bg-no-repeat bg-top bg-[length:auto_520px] sm:bg-cover sm:bg-center sm:bg-fixed border-y border-[#e9e3d8]",
        className
      )}
      style={{ backgroundImage: `url("${optimized}")` }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b1f3a]/60 via-[#0b1f3a]/15 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-transparent via-transparent to-brand-ink sm:hidden"
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/** Kicker + heading for use on a PhotoBackdropSection: white text with a soft shadow. */
export function BackdropHeading({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16 [text-shadow:0_1px_12px_rgba(6,20,40,0.45)]">
      <div className="flex items-center gap-2.5 mb-3">
        <span className="w-6 h-px bg-white/70" aria-hidden="true" />
        <span className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-white/90 font-heading">
          {kicker}
        </span>
        <span className="w-6 h-px bg-white/70" aria-hidden="true" />
      </div>
      <h2 className="!text-white text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.15]">{title}</h2>
      {intro && <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-white/85">{intro}</p>}
    </div>
  );
}
