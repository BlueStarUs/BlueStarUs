import React from "react";
import Link from "next/link";

export interface ResourceCardItem {
  id: string;
  badge: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  actionText: string;
  actionHref: string;
}

const DEFAULT_RESOURCES: ResourceCardItem[] = [
  {
    id: "blog",
    badge: "Blog",
    kicker: "ARTICLES & ADVICE",
    title: "Admissions blog and stories",
    description:
      "Our collection of stories, interviews, and tips provides insight and strategies to navigate the complex college planning and application process.",
    image: "/images/sub_images/Admissions _img.png",
    alt: "Student typing on laptop researching college admissions strategies",
    actionText: "Read articles",
    actionHref: "/blog",
  },
  {
    id: "videos",
    badge: "Videos",
    kicker: "CAMPUS & TOURS",
    title: "Student videos and insights",
    description:
      "Learn, be inspired, and cultivate personal growth. From campus tours to interviews with former Blue Stars students, choose the video that resonates with your personal journey.",
    image: "/images/sub_images/Student_Videos.png",
    alt: "Digital screen library of student interviews and campus tour videos",
    actionText: "Watch videos",
    actionHref: "/resources/videos",
  },
  {
    id: "webinars",
    badge: "Live Webinars",
    kicker: "INTERACTIVE SESSIONS",
    title: "Live admissions webinars",
    description:
      "Join us in our next webinar about college prep, portfolio strategy, essay writing, and other college-related themes with interactive Q&A.",
    image: "/images/sub_images/live_Admissions_Webinars.png",
    alt: "Live interactive college prep webinar with students and counselors",
    actionText: "See upcoming webinars",
    actionHref: "/resources/webinars",
  },
];

export interface ServiceResourcesBannerProps {
  kicker?: string;
  title?: string;
  description?: string;
  resources?: ResourceCardItem[];
  id?: string;
}

export function ServiceResourcesBanner({
  kicker = "Family and student resources",
  title = "Resources to help teens and their families navigate the college admission process",
  description = "Explore our curated collection of expert admissions articles, video tours, and live masterclasses designed to give your family clarity at every milestone.",
  resources = DEFAULT_RESOURCES,
  id = "service-resources",
}: ServiceResourcesBannerProps) {
  const items = resources ?? DEFAULT_RESOURCES;
  return (
    <section id={id} className="bs-section bg-brand-mist">
      <div className="bs-container">
        <div className="max-w-[680px] mb-10">
          <p className="bs-label mb-3">{kicker}</p>
          <h2 className="bs-h2">{title}</h2>
          {description && <p className="bs-lead mt-4">{description}</p>}
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((r) => (
            <li key={r.id}>
              <Link href={r.actionHref} className="group bs-card flex h-full flex-col p-6 sm:p-7">
                <span className="block text-[15px] font-semibold text-brand-royal mb-2">{r.badge}</span>
                <span className="block font-display font-semibold text-[22px] leading-snug text-brand-ink group-hover:text-brand-royal transition-colors">
                  {r.title}
                </span>
                <span className="block mt-2 text-[16px] leading-[1.6] text-brand-body flex-1">{r.description}</span>
                <span className="bs-link inline-block mt-4 text-[16px]">{r.actionText}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
