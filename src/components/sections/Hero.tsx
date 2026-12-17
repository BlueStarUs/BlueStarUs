import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getHeroConfig } from "@/lib/admin-store";
import { DEFAULT_HERO_CONFIG } from "@/lib/constants";
import { HeroConfig } from "@/types";

export interface HeroProps {
  customConfig?: Partial<HeroConfig>;
}

// The team montage with its blue panel extended to the left, so the photo melts into the
// hero band with no visible edge. Its outer left and top edges fade out, so it still blends
// when the photo is scaled down on narrower laptops.
const TEAM_HERO = "/images/teams/hero-team-blended.webp";
const TEAM_HERO_W = 1555;
const TEAM_HERO_H = 800;
// Older images the admin panel may still point at; the team photo replaces them.
const LEGACY_HERO_IMAGES = ["Students_hero", "blue-stars-team-montage"];
const LEGACY_KICKERS = ["Boutique College Counseling \u00b7 Since 2010", "Boutique College Counseling · Since 2010"];

const CREDENTIALS = "Ph.D. and MFA \u00b7 Former university faculty \u00b7 Member of HECA, IECA and WACAC";

/**
 * Hero (design guidelines, Dec 2026): a full-width blue band, text in a ~420px column on the
 * left that never overlaps the people in the photo, and the team photo filling the band's
 * height, anchored bottom right. On phones the text comes first and the photo sits below it.
 * Copy stays editable in Admin → Hero.
 */
export async function Hero({ customConfig }: HeroProps = {}) {
  let heroConfig: HeroConfig = { ...DEFAULT_HERO_CONFIG };

  try {
    const fetched = await getHeroConfig();
    heroConfig = { ...heroConfig, ...fetched, ...customConfig };
  } catch {
    heroConfig = { ...heroConfig, ...customConfig };
  }

  const customImage =
    heroConfig.image && !LEGACY_HERO_IMAGES.some((s) => heroConfig.image.includes(s)) ? heroConfig.image : null;
  const heroImage = customImage || TEAM_HERO;
  const kicker = LEGACY_KICKERS.includes(heroConfig.kicker) ? DEFAULT_HERO_CONFIG.kicker : heroConfig.kicker;
  const primaryIsExternal = /^https?:\/\//.test(heroConfig.primaryBtnHref || "");

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#2A75CB_0%,#1D4685_100%)]"
    >
      {/* Photo, desktop: fills the band's height, anchored bottom right. Its width is capped so the
          people (which start ~40% into the image) always stay to the right of the text column. */}
      <div
        className="hidden lg:block absolute right-0 bottom-0 h-full"
        style={{
          aspectRatio: `${TEAM_HERO_W} / ${TEAM_HERO_H}`,
          maxWidth: "calc((100% - max(0px, (100% - 1200px) / 2) - 32px - 420px - 28px) / 0.595)",
        }}
      >
        <Image
          src={heroImage}
          alt="Dr. Amy Morgenstern, founder of Blue Stars, with senior counselors Helen Ingerson, Samuel Ortiz and Wai Cheng"
          fill
          priority
          sizes="(min-width: 1024px) 90vw, 1px"
          className="object-contain object-right-bottom"
        />
      </div>

      <div className="bs-container relative">
        <div className="flex flex-col justify-center lg:min-h-[640px] py-14 sm:py-16 lg:py-[88px]">
          <div className="max-w-[560px] lg:max-w-[420px]">
            <p className="text-[15px] sm:text-[16px] font-semibold text-[#A9DDF0] mb-5">{kicker}</p>

            <h1 className="text-[42px] sm:text-[52px] lg:text-[56px] leading-[1.08] !text-white mb-6">
              <span className="block">{heroConfig.headingLine1}</span>
              <span className="block text-brand-mint">
                {heroConfig.headingLine2} {heroConfig.headingLine3}
              </span>
            </h1>

            <p className="text-[17px] sm:text-[18px] leading-[1.65] !text-[#E3EEF7] mb-8">
              {heroConfig.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mb-8">
              <a
                href={heroConfig.primaryBtnHref || "/#contact"}
                {...(primaryIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="bs-btn bs-btn-white"
              >
                {heroConfig.primaryBtnText}
              </a>
              <Link
                href={heroConfig.secondaryBtnHref || "/#team"}
                className="text-[16px] font-semibold text-white underline underline-offset-4 decoration-1 hover:text-brand-mint"
              >
                {heroConfig.secondaryBtnText}
              </Link>
            </div>

            <p className="text-[14px] sm:text-[15px] leading-[1.6] !text-[#E3EEF7]/85">{CREDENTIALS}</p>
          </div>
        </div>
      </div>

      {/* Photo, phones and tablets: below the text at full width, nothing cropped from the faces. */}
      <div className="lg:hidden relative w-full aspect-[995/800]">
        <Image
          src={heroImage}
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 1px"
          className={customImage ? "object-contain object-bottom" : "object-cover object-right-bottom"}
        />
      </div>
    </section>
  );
}
