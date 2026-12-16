"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Linkedin,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  image: string;
  badge: string;
  /** Optional: when set, a LinkedIn button is shown on the photo. */
  linkedin?: string;
  affiliations?: { name: string; image: string }[];
}

interface TeamMembersGridProps {
  members: TeamMember[];
}

export function TeamMembersGrid({ members }: TeamMembersGridProps) {
  const [expandedMembers, setExpandedMembers] = useState<Record<string, boolean>>({});

  const toggleMember = (name: string) => {
    setExpandedMembers((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <div className="grid grid-cols-1 items-start gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => {
        const isExpanded = !!expandedMembers[member.name];
        const bioId = `bio-${member.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

        return (
          <article key={member.name} className="mx-auto flex w-full max-w-[300px] flex-col sm:max-w-none">
            {/* Arched portrait on ivory, matching the homepage team section */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[6px] bg-[#f3eee5]">
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-1 flex-col pt-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-[24px] leading-tight !font-medium text-brand-ink">{member.name}</h3>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="mt-1 text-brand-ink/50 transition-colors hover:text-brand-ink"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="mt-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brand-blue">{member.role}</p>
              <p className="mt-3 text-[14px] leading-[1.55] text-[#4a5568]">{member.credentials}</p>

              <div className="mt-4 border-t border-[#ece6db] pt-4">
                <p
                  id={bioId}
                  className={cn("text-[14.5px] leading-[1.65] text-[#4a5568]", !isExpanded && "line-clamp-3")}
                >
                  {member.bio}
                </p>
                <button
                  type="button"
                  onClick={() => toggleMember(member.name)}
                  className="mt-2 inline-flex cursor-pointer select-none items-center gap-1.5 text-[13.5px] font-semibold text-brand-ink underline decoration-brand-mint decoration-2 underline-offset-[5px] hover:text-brand-blue"
                  aria-expanded={isExpanded}
                  aria-controls={bioId}
                >
                  {isExpanded ? "Read less" : "Read full bio"}
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
