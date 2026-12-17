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
    <div className="grid grid-cols-1 items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => {
        const isExpanded = !!expandedMembers[member.name];
        const bioId = `bio-${member.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

        return (
          <article key={member.name} className="mx-auto flex w-full max-w-[300px] flex-col sm:max-w-none">
            {/* Matching square headshots, same crop as the homepage team section */}
            <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-[#DCE9EF]">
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
                <h3 className="font-display font-semibold !text-[22px] leading-tight text-brand-ink">{member.name}</h3>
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
              <p className="mt-1.5 text-[15px] font-semibold !text-brand-royal">{member.role}</p>
              <p className="mt-1.5 text-[15px] leading-[1.55] !text-brand-caption">{member.credentials}</p>

              <div className="mt-4 border-t border-brand-border pt-4">
                <p
                  id={bioId}
                  className={cn("text-[16px] leading-[1.6]", !isExpanded && "line-clamp-4")}
                >
                  {member.bio}
                </p>
                <button
                  type="button"
                  onClick={() => toggleMember(member.name)}
                  className="bs-link mt-2 cursor-pointer text-[15px]"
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
