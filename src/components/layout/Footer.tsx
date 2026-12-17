import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/ui/Icons";
import { FooterNewsletter } from "@/components/ui/FooterNewsletter";
import { SITE_CONFIG } from "@/lib/constants";

const COLUMN_A = [
  { name: "Home", href: "/" },
  { name: "Our Services", href: "/services" },
  { name: "Successes", href: "/successes" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Resources and insights", href: "/resources" },
];

const COLUMN_B = [
  { name: "About us", href: "/about" },
  { name: "Why us", href: "/about#why-us" },
  { name: "Contact us", href: "/contact" },
  { name: "Blog", href: "/blog" },
  { name: "Privacy policy", href: "/privacy-policy" },
];

const SOCIALS = [
  { label: "Facebook", href: SITE_CONFIG.socials.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: SITE_CONFIG.socials.instagram, Icon: InstagramIcon },
  { label: "Pinterest", href: SITE_CONFIG.socials.pinterest, Icon: PinterestIcon },
  { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin, Icon: LinkedinIcon },
  { label: "YouTube", href: SITE_CONFIG.socials.youtube, Icon: YoutubeIcon },
];

const BADGES = [
  {
    src: "/images/badges/bbb-seal.png",
    alt: "Better Business Bureau Accredited Business",
    w: 110,
    href: "https://www.bbb.org/us/ca/san-francisco/profile/educational-consultant/blue-stars-admissions-consulting-1116-968560/#sealclick",
  },
  { src: "/images/badges/heca.gif", alt: "HECA, Higher Education Consultants Association", w: 90 },
  { src: "/images/badges/wacac.png", alt: "WACAC, Western Association for College Admission Counseling", w: 110 },
  { src: "/images/badges/ieca.png", alt: "IECA, Independent Educational Consultants Association", w: 120 },
];

const linkClass = "text-[16px] text-white/90 underline underline-offset-4 decoration-white/40 hover:text-brand-mint hover:decoration-brand-mint";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-brand-deepTeal text-white mt-auto">
      <div className="bs-container">
        {/* Newsletter */}
        <div className="py-12 border-b border-white/20 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          <div>
            <h2 className="font-display font-semibold text-[24px] sm:text-[26px] !text-white">Get college admissions updates</h2>
            <p className="text-[16px] !text-white/85 mt-1.5 max-w-[480px]">
              Seasonal deadlines, webinars, Ivy and UC strategy insights, and practical tips in your inbox.
            </p>
          </div>
          <FooterNewsletter />
        </div>

        {/* Main footer */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10">
          <div>
            <Link href="/" aria-label={SITE_CONFIG.name} className="inline-block mb-5">
              {/* Reverse logo for dark bands */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/bluestars-logo-reverse-tagline.svg"
                alt="Blue Stars Admissions Consulting"
                width={170}
                height={82}
                className="h-[82px] w-auto"
                loading="lazy"
              />
            </Link>
            <p className="text-[16px] !text-white/85 max-w-[320px]">
              Boutique college counseling in San Francisco, led by Dr. Amy Morgenstern since 2010.
            </p>
            <p className="text-[15px] !text-white/70 mt-3">Data driven &middot; Personalized &middot; Results oriented</p>
            <ul className="flex flex-wrap gap-2 mt-6" aria-label="Blue Stars on social media">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid place-items-center w-10 h-10 rounded-[6px] bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <ul className="space-y-3">
              {COLUMN_A.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer, more">
            <ul className="space-y-3">
              {COLUMN_B.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="space-y-3 text-[16px]">
            <li>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className={linkClass}>
                {SITE_CONFIG.contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, "")}`} className={linkClass}>
                {SITE_CONFIG.contact.phone}
              </a>
            </li>
            <li className="text-white/85">{SITE_CONFIG.contact.address}</li>
          </ul>
        </div>

        {/* Memberships */}
        <div className="py-8 border-t border-white/20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <p className="text-[15px] !text-white/80 max-w-[560px]">
            BBB Accredited Business and member of HECA, WACAC and IECA, following the highest standards of admissions
            counseling ethics.
          </p>
          <ul className="flex flex-wrap items-center gap-3">
            {BADGES.map((b) => {
              const img = (
                <Image src={b.src} alt={b.alt} width={b.w} height={40} className="h-7 w-auto object-contain" />
              );
              return (
                <li key={b.src} className="bg-white rounded-[6px] px-3 py-2">
                  {b.href ? (
                    <a href={b.href} target="_blank" rel="noopener noreferrer">
                      {img}
                    </a>
                  ) : (
                    img
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="py-6 border-t border-white/20 flex flex-col sm:flex-row justify-between gap-3 text-[14px] text-white/75">
          <span>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </span>
          <span>
            <Link href="/privacy-policy" className="hover:text-white underline-offset-4 hover:underline">
              Privacy policy
            </Link>{" "}
            &middot;{" "}
            <Link href="/terms-of-service" className="hover:text-white underline-offset-4 hover:underline">
              Terms of service
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
