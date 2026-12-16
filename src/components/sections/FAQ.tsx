"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="relative w-full py-20 sm:py-24 bg-brand-ivory border-t border-[#ece6db]"
      id="faq"
    >
      {/* Decorative Organic Wave & Ambient Backdrops */}

      {/* 1360px Max Width Container */}
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] xl:grid-cols-[1fr_1.35fr] gap-10 lg:gap-14 xl:gap-16 items-start relative">
          {/* Left Column: Section Title */}
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-brand-blue mb-4">
              Frequently asked questions
            </p>
            <h2 className="text-[32px] sm:text-[40px] leading-[1.12] text-brand-ink mb-5">
              What families ask us first
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#5b6472] max-w-[400px]">
              If your question isn&apos;t here, write to us or ask in the Initial Consultation.
            </p>
          </div>

          {/* Right Column: Unified Elevated FAQ Card */}
          <div className="bg-white rounded-[16px] border border-[#e9e3d8] shadow-[0_1px_3px_rgba(18,48,90,0.05)] overflow-hidden transition-all duration-300">
            <div className="divide-y divide-[#f3eee5]">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={faq.question} className="group transition-colors">
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      className="w-full text-left cursor-pointer px-5 py-4 sm:px-7 sm:py-5 flex justify-between items-center gap-4 select-none focus:outline-none focus:bg-brand-sky/30 transition-colors"
                      aria-expanded={isOpen}
                    >
                      {/* Question Text */}
                      <span className="text-[13.5px] sm:text-[14.5px] font-bold text-brand-navy font-heading leading-snug group-hover:text-brand-blue transition-colors">
                        {faq.question}
                      </span>

                      {/* Interactive Plus / Rotate Icon */}
                      <span className="flex-shrink-0 text-brand-navy w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300">
                        <Plus
                          className={cn(
                            "w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.6] transition-transform duration-300",
                            isOpen
                              ? "rotate-45 text-brand-blue scale-110"
                              : "text-brand-navy group-hover:text-brand-blue"
                          )}
                        />
                      </span>
                    </button>

                    {/* Collapsible Answer */}
                    {isOpen && (
                      <div className="px-5 sm:px-7 pb-5 pt-1 font-sans animate-in fade-in slide-in-from-top-1 duration-200">
                        <p className="border-t border-brand-border/40 pt-3 text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] text-brand-text">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
