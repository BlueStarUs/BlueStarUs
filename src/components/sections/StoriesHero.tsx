import React from "react";
import { BreadcrumbHero } from "@/components/ui/BreadcrumbHero";

/** Testimonials page hero (stories and testimonials are one page now). */
export function StoriesHero() {
  return (
    <BreadcrumbHero
      breadcrumbs={[{ label: "Testimonials" }]}
      badge="Testimonials"
      title="Real students. Real journeys."
      description="What Blue Stars families and students say about working with us, from the first conversation to the final decision."
    />
  );
}
