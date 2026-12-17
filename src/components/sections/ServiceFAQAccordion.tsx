"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServiceFAQAccordionProps {
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ServiceFAQAccordion({
  faqs,
  title,
  subtitle,
  className,
}: ServiceFAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const accordionCard = (
    <div className={cn("border-t border-brand-border", !title && className)}>
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `svc-faq-${index}`;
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
                className={cn("w-5 h-5 flex-shrink-0 text-brand-royal transition-transform duration-200", isOpen && "rotate-45")}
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
  );

  if (title) {
    return (
      <section className={cn("bs-section bg-white", className)}>
        <div className="bs-container grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-14 items-start">
          <div>
            <p className="bs-label mb-3">Frequently asked questions</p>
            <h2 className="bs-h2">{title}</h2>
            {subtitle && <p className="text-[16px] mt-4">{subtitle}</p>}
          </div>
          {accordionCard}
        </div>
      </section>
    );
  }

  return accordionCard;
}
