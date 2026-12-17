import React from "react";
import Link from "next/link";
import { BRAND_TAGLINE_PARTS } from "@/lib/brand";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbHeroProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  badge?: string;
  description?: string;
  /** Kept for backwards compatibility. Every inner page now uses the same ivory editorial hero. */
  variant?: "dark" | "light";
  /** Hide the brand tagline row. */
  classic?: boolean;
  /** Optional buttons or links shown under the description. */
  actions?: React.ReactNode;
}

/**
 * Shared inner-page hero. Matches the homepage: ivory background, serif ink title,
 * quiet breadcrumbs and the brand tagline, so every page reads as one boutique site.
 */
export function BreadcrumbHero({
  breadcrumbs,
  title,
  badge,
  description,
  classic = false,
  actions,
}: BreadcrumbHeroProps) {
  return (
    <section className="relative w-full bg-brand-mist">
      <div className="bs-container pt-10 pb-14 lg:pt-12 lg:pb-[72px]">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-[14px] text-brand-caption">
            <li>
              <Link href="/" className="hover:text-brand-ink underline-offset-4 hover:underline">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {isLast || !crumb.href ? (
                    <span className="text-brand-ink" aria-current={isLast ? "page" : undefined}>
                      {crumb.label}
                    </span>
                  ) : (
                    <Link href={crumb.href} className="hover:text-brand-ink underline-offset-4 hover:underline">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="max-w-[780px]">
          {badge && <p className="bs-label mb-3">{toSentenceCase(badge)}</p>}

          <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.1] text-brand-ink">{title}</h1>

          {description && <p className="mt-5 bs-lead max-w-[660px]">{description}</p>}

          {actions && <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">{actions}</div>}

          {!classic && (
            <p className="mt-8 pt-6 border-t border-brand-border text-[15px] !text-brand-caption">
              {BRAND_TAGLINE_PARTS.join(" \u00b7 ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Small labels are sentence case (style sheet). "Ivy League"-style proper nouns are kept as written. */
function toSentenceCase(text: string) {
  if (text !== text.toUpperCase() && !/^([A-Z][a-z]+\s){2,}/.test(text)) return text;
  const lower = text.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
