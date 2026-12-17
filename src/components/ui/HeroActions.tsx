import React from "react";
import Link from "next/link";

interface HeroActionsProps {
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

/** The standard boutique button pair: a Royal Blue button and an underlined text link. */
export function HeroActions({ primary, secondary }: HeroActionsProps) {
  const external = /^https?:\/\//.test(primary.href);
  return (
    <>
      <a
        href={primary.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="bs-btn"
      >
        {primary.label}
      </a>
      {secondary && (
        <Link
          href={secondary.href}
          className="bs-link text-[16px]"
        >
          {secondary.label}
        </Link>
      )}
    </>
  );
}
