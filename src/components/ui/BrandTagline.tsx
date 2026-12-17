import React from "react";
import { BRAND_TAGLINE_PARTS } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface BrandTaglineProps {
  /** Kept for compatibility; the tagline is always one plain line now. */
  layout?: "inline" | "stacked";
  className?: string;
}

/** The Blue Stars tagline as one plain line: "Data driven · Personalized · Results oriented". */
export function BrandTagline({ className }: BrandTaglineProps) {
  return <p className={cn("text-[15px]", className)}>{BRAND_TAGLINE_PARTS.join(" \u00b7 ")}</p>;
}
