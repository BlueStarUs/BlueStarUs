import React from "react";
import { cn } from "@/lib/utils";

export const ART_BACKGROUND = "/images/services/others_images/Dream_art_Programs.png";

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
  // Style sheet: Dr. Morgenstern's art background appears only on the Art Admissions page.
  // Every other service page gets a plain Deep Teal band (white text is allowed on it).
  if (image !== ART_BACKGROUND) {
    return (
      <section id={id} className={cn("relative bg-brand-deepTeal", className)}>
        {children}
      </section>
    );
  }
  const optimized = `/_next/image?url=${encodeURIComponent(image)}&w=1920&q=75`;
  return (
    <section
      id={id}
      className={cn(
        // Phones: the photo fills a 520px band at the top and the section continues in navy (a tall
        // section with background-size: cover would zoom the photo into a blur).
        // Tablets and up: the photo covers the section and stays still while the page scrolls.
        "relative overflow-hidden bg-brand-ink bg-no-repeat bg-top bg-[length:auto_520px] sm:bg-cover sm:bg-center sm:bg-fixed border-y border-brand-border",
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
    <div className="max-w-3xl mb-10 sm:mb-12 [text-shadow:0_1px_12px_rgba(6,20,40,0.35)]">
      <p className="text-[15px] font-semibold !text-brand-mint mb-3">{kicker}</p>
      <h2 className="!text-white text-[32px] lg:text-[42px] leading-[1.15]">{title}</h2>
      {intro && <p className="mt-4 text-[17px] leading-[1.65] !text-white/90">{intro}</p>}
    </div>
  );
}
