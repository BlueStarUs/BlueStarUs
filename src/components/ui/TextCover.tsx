import React from "react";
import { BrandStar } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

/**
 * Typographic cover for article and resource cards, used in place of generated photos.
 * It shows the category, not the title, so the title isn't repeated on the card.
 * Fills its parent (give the parent a size or aspect ratio). The palette is picked from the
 * category so a grid reads as a varied but consistent set.
 */
const PALETTES = [
  { bg: "bg-brand-ivory", ink: "text-brand-ink", kicker: "text-brand-blue", star: "text-brand-ink/10", rule: "bg-brand-ink/20" },
  { bg: "bg-brand-ink", ink: "text-white", kicker: "text-brand-mint", star: "text-white/25", rule: "bg-white/25" },
  { bg: "bg-[#eef3f6]", ink: "text-brand-ink", kicker: "text-brand-blue", star: "text-brand-blue/25", rule: "bg-brand-ink/15" },
  { bg: "bg-[#f3eee5]", ink: "text-brand-ink", kicker: "text-[#7a5c2e]", star: "text-brand-ink/15", rule: "bg-brand-ink/15" },
] as const;

function paletteFor(key: string) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return PALETTES[h % PALETTES.length];
}

export function TextCover({
  label,
  kicker,
  size = "md",
  className,
}: {
  /** The large serif word(s) on the cover, e.g. the article's category. Keep it short. */
  label: string;
  /** Small uppercase line above it, e.g. "Blue Stars Journal". */
  kicker?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const p = paletteFor(label);
  return (
    <div
      className={cn("absolute inset-0 flex flex-col justify-between overflow-hidden", p.bg, className)}
      aria-hidden="true"
    >
      <BrandStar
        className={cn(
          "absolute fill-current",
          p.star,
          size === "lg" ? "-right-10 -bottom-10 h-56 w-56" : "-right-6 -bottom-6 h-32 w-32"
        )}
      />
      <div className={cn("relative", size === "lg" ? "p-8 sm:p-10" : "p-5 sm:p-6")}>
        {kicker && (
          <p className={cn("text-[10.5px] font-semibold uppercase tracking-[0.2em]", p.kicker)}>{kicker}</p>
        )}
        <span className={cn("mt-3 block h-px w-8", p.rule)} />
      </div>
      <p
        className={cn(
          "relative font-display leading-[1.15] line-clamp-3",
          p.ink,
          size === "lg"
            ? "px-8 pb-9 sm:px-10 sm:pb-11 text-[28px] sm:text-[34px]"
            : size === "sm"
              ? "px-5 pb-5 text-[18px]"
              : "px-5 pb-6 sm:px-6 text-[21px] sm:text-[22px]"
        )}
      >
        {label}
      </p>
    </div>
  );
}
