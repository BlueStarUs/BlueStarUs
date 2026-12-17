"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  GraduationCap,
  BookOpen,
  Compass,
  X,
} from "lucide-react";
import { SUCCESS_CYCLES } from "@/lib/successes-data";
import { cn } from "@/lib/utils";

const FILTER_TAGS = [
  "All",
  "Ivy League",
  "UC System",
  "Merit Scholarship",
  "STEM",
  "Business",
  "Art & Design",
  "Elite Privates",
  "Liberal Arts",
];

export function SuccessesListing() {
  const [selectedYear, setSelectedYear] = useState<string>("2026");
  const [activeTab, setActiveTab] = useState<"admissions" | "summer">("admissions");
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Get current active cycle data
  const currentCycle = useMemo(() => {
    return SUCCESS_CYCLES.find((c) => c.year === selectedYear) || SUCCESS_CYCLES[0];
  }, [selectedYear]);

  // Filter admissions based on search & tag
  const filteredAdmissions = useMemo(() => {
    return currentCycle.admissions.filter((item) => {
      const matchesTag =
        selectedTag === "All" || (item.tags && item.tags.includes(selectedTag));

      if (!matchesTag) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const matchInst = item.institution.toLowerCase().includes(q);
      const matchHighlight = (item.highlight || "").toLowerCase().includes(q);
      const matchTag = item.tags?.some((t) => t.toLowerCase().includes(q));

      return matchInst || matchHighlight || matchTag;
    });
  }, [currentCycle, selectedTag, searchQuery]);

  // Filter summer programs based on search
  const filteredSummerPrograms = useMemo(() => {
    if (!currentCycle.summerPrograms) return [];
    if (!searchQuery.trim()) return currentCycle.summerPrograms;

    const q = searchQuery.toLowerCase();
    return currentCycle.summerPrograms.filter(
      (prog) =>
        prog.name.toLowerCase().includes(q) ||
        (prog.highlight || "").toLowerCase().includes(q)
    );
  }, [currentCycle, searchQuery]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedTag("All");
  };

  return (
    <section
      id="cycles-records"
      className="w-full bs-section bg-white"
    >
      <div className="bs-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 sm:mb-7">
          <div>
            <p className="bs-label mb-3">Results by year</p>
            <h2 className="bs-h2">
              College Admissions & Summer Placements
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[23px] sm:leading-[25px] text-brand-text font-sans max-w-2xl mt-1.5">
              Browse Blue Stars students’ college acceptances, full-ride scholarships, and selective summer programs across multiple admissions cycles.
            </p>
          </div>
        </div>

        {/* Admissions Cycle Year Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-5">
          {SUCCESS_CYCLES.map((cycle) => {
            const isSelected = selectedYear === cycle.year;
            return (
              <button
                key={cycle.year}
                onClick={() => {
                  setSelectedYear(cycle.year);
                  if (
                    activeTab === "summer" &&
                    (!cycle.summerPrograms || cycle.summerPrograms.length === 0)
                  ) {
                    setActiveTab("admissions");
                  }
                }}
                className={cn(
                  "flex-shrink-0 px-4 py-2 rounded-[6px] font-heading text-xs sm:text-[13.5px] font-bold transition-all duration-150 border",
                  isSelected
                    ? "bg-brand-navy text-white border-brand-navy scale-[1.01]"
                    : "bg-white text-brand-navy border-brand-border hover:bg-brand-mist hover:text-brand-blue"
                )}
              >
                <span>College {cycle.year}</span>
              </button>
            );
          })}
        </div>

        {/* Active Cycle Context Box & Compact Controls */}
        <div className="bg-white rounded-[6px] border border-brand-border p-4 sm:p-5 mb-6">
          {/* Top Row: Cycle Headline + Mode Switcher & Total Count Badges */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-brand-border">
            <div>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-brand-blue">
                Admissions Cycle
              </span>
              <h3 className="text-base sm:text-lg md:text-[20px] font-bold text-brand-navy font-heading leading-snug">
                {currentCycle.headline}
              </h3>
            </div>

            {/* Total Badge & Mode Switcher */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
              {/* Prominent Total Pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-brand-mist border border-brand-blue/20 text-brand-blue text-xs sm:text-[13px] font-extrabold font-heading">
                
                <span>
                  {activeTab === "admissions"
                    ? `Total: ${currentCycle.admissions.length} Universities / Colleges`
                    : `Total: ${currentCycle.summerPrograms?.length || 0} Programs`}
                </span>
              </div>

              {/* Mode Switcher */}
              <div className="inline-flex p-1 rounded-[6px] bg-brand-mist border border-brand-border self-start sm:self-auto">
                <button
                  onClick={() => setActiveTab("admissions")}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] text-xs sm:text-[13px] font-heading font-bold transition-all",
                    activeTab === "admissions"
                      ? "bg-brand-ink text-white"
                      : "text-brand-text hover:text-brand-navy"
                  )}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>College Admissions ({currentCycle.admissions.length})</span>
                </button>

                {currentCycle.summerPrograms && currentCycle.summerPrograms.length > 0 && (
                  <button
                    onClick={() => setActiveTab("summer")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] text-xs sm:text-[13px] font-heading font-bold transition-all",
                      activeTab === "summer"
                        ? "bg-brand-ink text-white"
                        : "text-brand-text hover:text-brand-navy"
                    )}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Summer Programs ({currentCycle.summerPrograms.length})</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Compact Search & Category Filter Controls */}
          <div className="pt-3 flex flex-col md:flex-row items-stretch md:items-center gap-2.5 sm:gap-3">
            {/* Compact Search Input */}
            <div className="relative w-full md:w-72 lg:w-80 flex-shrink-0">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === "admissions"
                    ? "Search university, scholarship..."
                    : "Search summer program..."
                }
                className="w-full pl-9 pr-8 py-2 rounded-[6px] bg-brand-mist border border-brand-border text-xs sm:text-[13.5px] font-sans text-brand-navy placeholder:text-brand-text/50 focus:outline-none focus:ring-1.5 focus:ring-brand-blue/30 focus:border-brand-ink transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-text/50 hover:text-brand-navy"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Category Filter Pills */}
            {activeTab === "admissions" && (
              <div className="flex flex-wrap items-center gap-1.5 flex-1">
                {FILTER_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={cn(
                      "px-3 py-1.5 rounded-[6px] text-xs sm:text-[12.5px] font-heading font-semibold transition-all whitespace-nowrap border",
                      selectedTag === tag
                        ? "bg-brand-ink text-white border-brand-ink"
                        : "bg-brand-mist text-brand-text border-brand-border hover:bg-brand-mist hover:text-brand-navy"
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RESULTS GRID: COLLEGE ADMISSIONS */}
        {activeTab === "admissions" && (
          <div>
            {filteredAdmissions.length === 0 ? (
              <div className="bg-white rounded-[6px] border border-brand-border p-8 text-center">
                <Compass className="w-10 h-10 text-brand-lightBlue mx-auto mb-2 opacity-60" />
                <h4 className="text-base sm:text-lg font-heading font-bold text-brand-navy">
                  No matching university acceptances found
                </h4>
                <p className="text-xs sm:text-sm font-sans text-brand-text max-w-md mx-auto mt-1 mb-3">
                  We couldn’t find any entries matching &ldquo;{searchQuery}&rdquo; in the {selectedYear} cycle.
                </p>
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-brand-navy text-white text-xs sm:text-[13px] font-heading font-semibold hover:bg-brand-darkNavy transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Filters</span>
                </button>
              </div>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-brand-border">
                {filteredAdmissions.map((item, index) => (
                  <li key={`${item.institution}-${index}`} className="py-3.5 border-b border-brand-border">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display font-semibold text-[18px] leading-snug text-brand-ink">{item.institution}</span>
                      <span className="flex-shrink-0 text-[15px] text-brand-caption whitespace-nowrap">
                        {item.count && item.count > 1 ? `${item.count} admits` : "1 admit"}
                      </span>
                    </div>
                    {item.highlight && <p className="text-[15px] font-semibold !text-brand-royal mt-1">{item.highlight}</p>}
                    {item.tags && item.tags.length > 0 && (
                      <p className="text-[14px] !text-brand-caption mt-0.5">{item.tags.join(" \u00b7 ")}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* RESULTS GRID: SELECTIVE SUMMER PROGRAMS */}
        {activeTab === "summer" && (
          <div>
            {filteredSummerPrograms.length === 0 ? (
              <div className="bg-white rounded-[6px] border border-brand-border p-8 text-center">
                <BookOpen className="w-10 h-10 text-brand-lightBlue mx-auto mb-2 opacity-60" />
                <h4 className="text-base sm:text-lg font-heading font-bold text-brand-navy">
                  No matching summer programs found
                </h4>
                <p className="text-xs sm:text-sm font-sans text-brand-text max-w-md mx-auto mt-1 mb-3">
                  We couldn’t find any summer programs matching &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-brand-navy text-white text-xs sm:text-[13px] font-heading font-semibold hover:bg-brand-darkNavy transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Search</span>
                </button>
              </div>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-brand-border">
                {filteredSummerPrograms.map((prog, index) => (
                  <li key={`${prog.name}-${index}`} className="py-3.5 border-b border-brand-border">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-[16px] leading-snug text-brand-ink">{prog.name}</span>
                      <span className="flex-shrink-0 text-[15px] text-brand-caption whitespace-nowrap">
                        {prog.count && prog.count > 1 ? `${prog.count} admits` : "1 admit"}
                      </span>
                    </div>
                    {prog.highlight && <p className="text-[15px] font-semibold !text-brand-royal mt-1">{prog.highlight}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
