"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SuccessStory } from "@/types";
import { STORY_CATEGORIES, UNIVERSITY_ACCEPTANCES } from "@/lib/stories-data";
import { cn } from "@/lib/utils";

interface StoriesListingProps {
  initialStories: SuccessStory[];
}

// 4 rows in desktop grid (3 cols = 12), and exactly 6 on mobile as requested
const DESKTOP_ITEMS_PER_PAGE = 12;
const MOBILE_ITEMS_PER_PAGE = 6;



export function StoriesListing({ initialStories }: StoriesListingProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Stories");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Detect mobile viewport (< 768px) to show 6 cards per page
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const itemsPerPage = isMobile ? MOBILE_ITEMS_PER_PAGE : DESKTOP_ITEMS_PER_PAGE;

  // Filter stories based on selected category and search input
  const filteredStories = useMemo(() => {
    return initialStories.filter((story) => {
      const matchesCategory =
        selectedCategory === "All Stories" || story.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const matchName = story.name.toLowerCase().includes(q);
      const matchTitle = (story.title || "").toLowerCase().includes(q);
      const matchQuote = story.quote.toLowerCase().includes(q);
      const matchAdmitted = (story.admittedTo || "").toLowerCase().includes(q);
      const matchRole = (story.authorRole || "").toLowerCase().includes(q);

      return matchName || matchTitle || matchQuote || matchAdmitted || matchRole;
    });
  }, [initialStories, selectedCategory, searchQuery]);

  // Reset pagination to page 1 when category, search, or mobile layout changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, isMobile]);

  // Pagination Calculations
  const totalPages = Math.max(1, Math.ceil(filteredStories.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredStories.length);
  const paginatedStories = filteredStories.slice(startIndex, endIndex);

  // Clamp current page if outside range
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  // Scroll smoothly back to top of grid when page changes
  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    const gridElem = document.getElementById("stories-grid-top");
    if (gridElem) {
      gridElem.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative w-full bs-section bg-brand-mist">
      <div className="bs-container">
        <div className="mb-10 max-w-[720px]">
          <p className="bs-label mb-3">Testimonials and success stories</p>
          <h2 className="bs-h2 mb-4">Families and students in their own words</h2>
          <p className="bs-lead">
            Firsthand accounts from Blue Stars families. Each is shared with permission, using a first name only.
          </p>
        </div>

        {/* Anchor for smooth scroll on pagination */}
        <div id="stories-grid-top" className="scroll-mt-24" />

        {/* Filter and search controls */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {STORY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={cn(
                    "px-4 py-2 rounded-[6px] text-[15px] font-semibold font-sans whitespace-nowrap transition-colors duration-200 cursor-pointer",
                    isSelected
                      ? "bg-brand-royal text-white"
                      : "bg-white text-brand-ink/80 hover:text-brand-ink hover:border-brand-ink/40 border border-brand-border"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 md:flex-shrink-0">
            <Search className="w-4 h-4 text-brand-text/60 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stories, schools..."
              aria-label="Search stories and schools"
              className="w-full pl-11 pr-4 py-3 rounded-[6px] text-[16px] bg-white border border-brand-border text-brand-ink placeholder:text-brand-text/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/25 focus:border-brand-ink font-sans transition-all"
            />
          </div>
        </div>

        {/* Stories Cards Grid (4 Rows = 12 Cards per Page) */}
        {filteredStories.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white rounded-[10px] border border-brand-border">
            <p className="font-display text-[22px] text-brand-ink mb-1">
              No matching stories found
            </p>
            <p className="text-sm text-brand-text font-sans mb-4">
              Try adjusting your search query or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All Stories");
                setSearchQuery("");
              }}
              className="px-6 py-2.5 rounded-[6px] bg-brand-ink text-white text-[13px] font-semibold hover:bg-brand-ink transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {paginatedStories.map((story) => {
                const authorRole =
                  story.authorRole ||
                  story.schoolOrRole ||
                  "Blue Stars Family";
                
                return (
                  <article
                    key={story.id}
                    className="group relative flex flex-col justify-between rounded-[10px] bg-white p-7"
                  >
                    <div>

                      {story.category && (
                        <p className="text-[15px] font-semibold !text-brand-royal mb-2">
                          {story.category}
                        </p>
                      )}

                      <h3 className="font-display !text-[21px] leading-[1.25] text-brand-ink mb-3 group-hover:text-brand-royal transition-colors">
                        <Link href={`/stories/${story.id}`}>{story.title || "Admissions Consulting Success"}</Link>
                      </h3>

                      <p className="text-[16px] leading-[1.65]">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6">
                      {story.admittedTo && (
                        <p className="mb-4 text-[15px] font-semibold !text-brand-ink">{story.admittedTo}</p>
                      )}

                      <div className="pt-5 border-t border-brand-border flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="min-w-0">
                            <div className="text-[16px] font-semibold text-brand-ink">{story.name}</div>
                            <div className="text-[15px] leading-snug text-brand-caption">{authorRole}</div>
                          </div>
                        </div>

                        <Link
                          href={`/stories/${story.id}`}
                          className="bs-link flex-shrink-0 text-[15px]"
                          aria-label={`Read full story: ${story.title || story.name}`}
                        >
                          Read story
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Modern Pagination Controls - strictly rounded-[5px] & mobile responsive */}
            {totalPages > 1 && (
              <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-brand-border">
                {/* Result Counter Info */}
                <div className="text-xs sm:text-[13px] font-sans text-brand-text order-2 sm:order-1 text-center sm:text-left">
                  Showing <span className="font-bold text-brand-navy">{startIndex + 1}</span> to{" "}
                  <span className="font-bold text-brand-navy">{endIndex}</span> of{" "}
                  <span className="font-bold text-brand-navy">{filteredStories.length}</span> stories
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center gap-1.5 sm:gap-2 order-1 sm:order-2">
                  {/* Previous Page Button */}
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className={cn(
                      "inline-flex items-center gap-1 px-4 py-2 rounded-[6px] text-[13px] font-semibold font-sans border transition-colors select-none",
                      currentPage === 1
                        ? "bg-white text-brand-text/40 border-brand-border cursor-not-allowed"
                        : "bg-white hover:bg-brand-ink text-brand-ink hover:text-white border-brand-border cursor-pointer"
                    )}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>

                  {/* Mobile Compact Page Indicator */}
                  <div className="flex sm:hidden items-center px-4 py-2 rounded-[6px] bg-white border border-brand-border text-[13px] font-semibold text-brand-ink font-sans">
                    <span>{currentPage} / {totalPages}</span>
                  </div>

                  {/* Desktop & Tablet Numbered Page Buttons */}
                  <div className="hidden sm:flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                      const isActive = pageNum === currentPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          className={cn(
                            "w-9 h-9 rounded-full text-[13px] font-semibold font-sans flex items-center justify-center transition-colors cursor-pointer select-none",
                            isActive
                              ? "bg-brand-royal text-white"
                              : "bg-white text-brand-ink border border-brand-border hover:border-brand-ink/50"
                          )}
                          aria-current={isActive ? "page" : undefined}
                          aria-label={`Page ${pageNum}`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  {/* Next Page Button */}
                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className={cn(
                      "inline-flex items-center gap-1 px-4 py-2 rounded-[6px] text-[13px] font-semibold font-sans border transition-colors select-none",
                      currentPage === totalPages
                        ? "bg-white text-brand-text/40 border-brand-border cursor-not-allowed"
                        : "bg-white hover:bg-brand-ink text-brand-ink hover:text-white border-brand-border cursor-pointer"
                    )}
                    aria-label="Next page"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        <div className="mt-16 border-t border-brand-border pt-10">
          <h2 className="font-display font-semibold text-[26px] text-brand-ink mb-3">Where our students have been admitted</h2>
          <p className="text-[17px] leading-[1.7] text-brand-ink font-display">
            {UNIVERSITY_ACCEPTANCES.join(" \u00b7 ")}
          </p>
        </div>
      </div>
    </section>
  );
}
