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
    <section className="relative w-full bg-white bs-section" id="faq">
      <div className="bs-container grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-14 items-start">
        <div>
          <p className="bs-label mb-3">Frequently asked questions</p>
          <h2 className="bs-h2 mb-4">What families ask us first</h2>
          <p className="text-[16px]">If your question isn&apos;t here, write to us or ask in the Initial Consultation.</p>
        </div>

        <div className="border-t border-brand-border">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={faq.question} className="border-b border-brand-border">
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full text-left cursor-pointer py-5 flex justify-between items-center gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-royal rounded-[2px]"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="text-[17px] font-semibold text-brand-ink leading-snug">{faq.question}</span>
                  <Plus
                    aria-hidden="true"
                    className={cn(
                      "w-5 h-5 flex-shrink-0 text-brand-royal transition-transform duration-200",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                {isOpen && (
                  <div id={panelId} className="pb-5 -mt-1">
                    <p className="text-[16px] sm:text-[17px] leading-[1.65]">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
