import React from "react";
import Link from "next/link";

interface StudentStoryItem {
  id: string;
  name: string;
  role: string;
  admittedTo: string;
  quote: string;
  accent: "blue" | "green";
  tags?: string[];
}

const TESTIMONIALS_DATA: StudentStoryItem[] = [
  {
    id: "sandy-saratoga",
    name: "Sandy",
    role: "Blue Stars Parent \u00b7 Saratoga, CA",
    admittedTo: "Harvard, Stanford, UC Berkeley and NYU Stern",
    quote:
      "We have trusted Blue Stars with all three of our children. Our first was admitted to NYU Stern, our second to UC Berkeley, and our third was admitted to both Stanford and Harvard. Each child is completely different, and Blue Stars found the story true to each of them. We are deeply grateful for their guidance throughout each journey.",
    accent: "blue",
    tags: ["All 3 Children", "Ivy & Stanford", "Merit Honors"],
  },
  {
    id: "sharon-washu-ed",
    name: "Sharon",
    role: "Blue Stars Parent",
    admittedTo: "Washington University in St. Louis (ED)",
    quote:
      "Helen has been an absolute gift to our family over the past four years. From the beginning, she respected my daughter’s clarity of purpose and academic direction, supporting her goals rather than trying to reshape her into someone else for the sake of admissions optics.",
    accent: "green",
    tags: ["Early Decision", "Washington University", "First Choice"],
  },
  {
    id: "jeanie-risd-arts",
    name: "Jeanie",
    role: "Blue Stars Student \u00b7 Palo Alto, CA",
    admittedTo: "Rhode Island School of Design (RISD)",
    quote:
      "When I first started working with Blue Stars, I wasn’t completely sure I wanted to pursue art. She encouraged me to immerse myself in the art world by visiting art museums and listening to podcasts. With Blue Stars’ guidance during the college admissions process, I was admitted into my dream school, RISD!",
    accent: "blue",
    tags: ["RISD Acceptance", "Arts & Portfolio", "Dream School"],
  },
];

export function Testimonials() {
  const [featured, ...others] = TESTIMONIALS_DATA;

  return (
    <section id="stories" className="relative w-full bg-brand-deepTeal bs-section">
      <div className="bs-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-[15px] font-semibold !text-brand-mint mb-3">Families in their own words</p>
            <h2 className="text-[32px] lg:text-[42px] leading-[1.15] !text-white">Real students. Real journeys.</h2>
          </div>
          <Link
            href="/testimonials"
            className="text-[16px] font-semibold text-brand-mint underline underline-offset-4 decoration-1 hover:text-white whitespace-nowrap"
          >
            More family stories &rarr;
          </Link>
        </div>

        {featured && (
          <figure className="pb-10 max-w-[880px]">
            <blockquote className="font-display text-[22px] sm:text-[27px] leading-[1.45] text-white">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[15px] leading-[1.6]">
              <span className="block text-white">
                <span className="font-semibold">{featured.name}</span> &middot; {featured.role}
              </span>
              <span className="block text-brand-mint">
                {featured.admittedTo} &middot;{" "}
                <Link href={`/stories/${featured.id}`} className="text-white underline underline-offset-4 hover:text-brand-mint">
                  Read the full story
                </Link>
              </span>
            </figcaption>
          </figure>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-t border-white/20 pt-10">
          {others.map((story) => (
            <figure key={story.id}>
              <blockquote className="text-[17px] leading-[1.65] text-white/90 mb-5">&ldquo;{story.quote}&rdquo;</blockquote>
              <figcaption className="text-[15px] leading-[1.6]">
                <span className="block text-white">
                  <span className="font-semibold">{story.name}</span> &middot; {story.role}
                </span>
                <span className="block text-brand-mint">
                  {story.admittedTo} &middot;{" "}
                  <Link href={`/stories/${story.id}`} className="text-white underline underline-offset-4 hover:text-brand-mint">
                    Story
                  </Link>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
