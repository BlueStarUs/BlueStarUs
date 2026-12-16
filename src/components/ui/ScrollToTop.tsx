"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Handles:
 * 1. Reliable instant scroll-to-top on route changes.
 * 2. Modern floating interactive "Scroll to Top" button with smooth animations.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  // 1. Ensures viewport starts at y=0 on page navigation
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });

      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }, 15);

      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // 2. Scroll listener to reveal the floating button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 280) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      className={cn(
        "fixed z-50 flex items-center justify-center transition-all duration-300 transform select-none cursor-pointer",
        // Sits directly above the "Ask a question" launcher, right-aligned with it.
        "bottom-[76px] right-4 sm:bottom-[88px] sm:right-6",
        "w-10 h-10 rounded-full",
        "bg-white/95 hover:bg-white text-brand-ink",
        "border border-[#e3dccf] shadow-[0_4px_14px_rgba(18,48,90,0.10)]",
        "group focus:outline-none focus:ring-2 focus-visible:ring-brand-ink/40",
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-4 scale-90 pointer-events-none"
      )}
    >
      <ChevronUp className="w-[18px] h-[18px] stroke-[2] transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
