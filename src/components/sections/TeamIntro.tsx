import React from "react";
import Image from "next/image";
import Link from "next/link";
import { TEAM_MEMBERS } from "@/lib/team-data";

/** Homepage introduction to the real people behind Blue Stars. Full bios live on /about. */
export function TeamIntro() {
  return (
    <section id="team" className="relative w-full bg-brand-mist bs-section">
      <div className="bs-container">
        <div className="max-w-[680px] mb-10">
          <p className="bs-label mb-3">Meet the team</p>
          <h2 className="bs-h2 mb-4">The people your family will actually work with</h2>
          <p className="bs-lead">
            A small senior team of educators, editors and a former admissions officer. No hand-offs to a rotating
            pool of junior staff.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {TEAM_MEMBERS.map((m) => (
            <li key={m.name}>
              {/* Matching square headshots, same crop for everyone */}
              <div className="relative aspect-square overflow-hidden rounded-[10px] bg-[#DCE9EF] mb-4 max-w-[360px]">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 270px"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="font-display font-semibold !text-[21px] text-brand-ink leading-snug">{m.name}</h3>
              <p className="text-[15px] font-semibold !text-brand-royal mt-1 mb-1.5">{m.role}</p>
              <p className="text-[15px] leading-[1.55] !text-brand-caption">{m.credentials}</p>
            </li>
          ))}
        </ul>

        <Link href="/about#team" className="bs-link inline-block mt-10 text-[16px]">
          Read full team bios &rarr;
        </Link>
      </div>
    </section>
  );
}
