"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { HUBSPOT_CONSULTATION_URL } from "@/lib/constants";

const WORKBOOK_EXERCISES = [
  "Learn key traits and intellectual vitality markers valued by top college admissions committees.",
  "Write your first authentic personal narrative with guided Socratic reflection prompts.",
  "Branch out: explore genuine academic interests and define an authentic extracurricular spike.",
  "Identify high-impact research, leadership opportunities, and summer enrichment programs.",
  "Set milestone goals and build your strategic 4-year high school roadmap following The Calm Way.",
];

const GRADES = [
  "8th grade",
  "9th grade",
  "10th grade",
  "11th grade",
  "12th grade",
  "Other or counselor",
];

const inputClass =
  "w-full px-4 py-3 rounded-[6px] border border-[#C9D6DC] bg-white text-[16px] text-[#1f1f1f] placeholder:text-[#8a8a8a] focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/20";
const labelClass = "block text-[15px] font-semibold text-brand-ink mb-1.5";

/**
 * Free workbook (mint band). The PDF is delivered only after the form is submitted:
 * /api/workbook records the lead and returns a short-lived download link.
 */
export function FreeWorkbookSection({ className }: { className?: string }) {
  const [formData, setFormData] = useState({ name: "", email: "", grade: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.grade) {
      setErrorMsg("Please fill in your name, email and your student\u2019s grade.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/workbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        setErrorMsg(data.message || "Something went wrong. Please try again in a moment.");
        return;
      }
      setDownloadUrl(data.url);
      window.location.assign(data.url);
    } catch {
      setErrorMsg("Something went wrong. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="free-workbook" className={cn("relative w-full bg-brand-mint bs-section", className)}>
      <div className="bs-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        <div>
          <p className="text-[15px] font-semibold !text-brand-ink mb-3">Free workbook</p>
          <h2 className="bs-h2 mb-4">College Planning Foundations</h2>
          <p className="bs-lead !text-[#1f3b44] mb-8">
            The exercises Dr. Morgenstern designed for our own one-on-one work: self-reflection, activity planning
            and early essay thinking, to help your student sketch all four years of high school.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <div className="relative w-[120px] aspect-[612/794] rounded-[6px] overflow-hidden flex-shrink-0 bg-white">
              <Image
                src="/images/resources/workbook-cover.png"
                alt="Cover of the Blue Stars College Planning Foundations workbook"
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="font-display font-semibold !text-[18px] text-brand-ink mb-3">What&rsquo;s inside</h3>
              <ul className="list-disc pl-5 space-y-2 marker:text-brand-ink">
                {WORKBOOK_EXERCISES.map((item) => (
                  <li key={item} className="text-[16px] leading-[1.55] text-[#1f3b44]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bs-card p-6 sm:p-8">
          {!downloadUrl ? (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <h3 className="font-display font-semibold !text-[22px] text-brand-ink">
                  Fill out the form to get the workbook
                </h3>
                <p className="text-[15px] mt-1.5">The download starts as soon as you submit the form.</p>
              </div>

              {errorMsg && (
                <p role="alert" className="p-3 rounded-[6px] bg-red-50 border border-red-200 !text-red-800 text-[15px]">
                  {errorMsg}
                </p>
              )}

              <div>
                <label htmlFor="wb-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="wb-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Student or parent name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wb-email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="wb-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wb-grade" className={labelClass}>
                  Student grade
                </label>
                <select
                  id="wb-grade"
                  required
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className={cn(inputClass, !formData.grade && "text-[#6b6b6b]")}
                >
                  <option value="" disabled>
                    Select grade
                  </option>
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" disabled={isSubmitting} className="bs-btn w-full disabled:opacity-70">
                {isSubmitting ? "Preparing your download\u2026" : "Get the free workbook"}
              </button>

              <p className="text-[14px] !text-brand-caption">We respect your privacy. No spam. Unsubscribe at any time.</p>
            </form>
          ) : (
            <div className="py-4">
              <CheckCircle2 className="w-10 h-10 text-brand-royal mb-4" aria-hidden="true" />
              <h3 className="font-display font-semibold !text-[22px] text-brand-ink mb-2">Your workbook is downloading</h3>
              <p className="text-[16px] mb-6">
                Thank you, {formData.name.split(" ")[0]}. If the download did not start,{" "}
                <a href={downloadUrl} className="bs-link">
                  download the workbook here
                </a>
                . The link works for 30 minutes.
              </p>
              <a href={HUBSPOT_CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="bs-btn">
                Book an Initial Consultation
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
