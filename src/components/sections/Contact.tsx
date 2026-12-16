"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { submitContactForm } from "@/services/api";
import { trackContactFormSubmission } from "@/lib/analytics";
import { ContactFormData } from "@/types";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    interest: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const response = await submitContactForm(formData);
      if (response.success) {
        setIsSuccess(true);
        trackContactFormSubmission("contact_form");
        setFormData({
          fullName: "",
          email: "",
          interest: "",
          message: "",
        });
      } else {
        setErrorMsg(response.message || "Failed to submit. Please try again.");
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="relative w-full py-20 sm:py-24 bg-white"
      id="contact"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-20 items-start">
          {/* Left: a short, personal invitation and the plain contact details */}
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-brand-blue mb-4">
              Get in touch
            </p>
            <h2 className="text-[32px] sm:text-[40px] leading-[1.12] text-brand-ink mb-5">
              Tell us about your student.
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#5b6472] max-w-[440px] mb-10">
              Write to us with a question, or a little about your student and where you are in the process. A member
              of our team will reply personally.
            </p>

            <dl className="space-y-6 border-t border-[#ece6db] pt-8">
              <div>
                <dt className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#636973] mb-1">Email</dt>
                <dd>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-display text-[22px] text-brand-ink hover:text-brand-blue transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#636973] mb-1">Telephone</dt>
                <dd>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="font-display text-[22px] text-brand-ink hover:text-brand-blue transition-colors"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#636973] mb-1">Office</dt>
                <dd className="font-display text-[22px] text-brand-ink">San Francisco, California</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Modern Elevated Form Card */}
          <div className="bg-white rounded-[10px] border border-[#e9e3d8] p-6 sm:p-8 relative">
            <h3 className="font-display !font-medium text-[22px] !text-brand-ink mb-6">Send us a message</h3>

            <form onSubmit={handleSubmit} className="space-y-3.5 relative z-10">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[15px] sm:text-[16px] leading-[24px] font-bold text-brand-navy mb-1.5 font-heading"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder=""
                  className="w-full px-3.5 py-2.5 border border-[#e9e3d8] rounded-[8px] text-[15px] sm:text-[16px] leading-[24px] bg-white text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-ink transition-all"
                />
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[15px] sm:text-[16px] leading-[24px] font-bold text-brand-navy mb-1.5 font-heading"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=""
                  className="w-full px-3.5 py-2.5 border border-[#e9e3d8] rounded-[8px] text-[15px] sm:text-[16px] leading-[24px] bg-white text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-ink transition-all"
                />
              </div>

              {/* Interest Dropdown */}
              <div>
                <label
                  htmlFor="interest"
                  className="block text-[15px] sm:text-[16px] leading-[24px] font-bold text-brand-navy mb-1.5 font-heading"
                >
                  I&apos;m interested in <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 pr-9 border border-[#e9e3d8] rounded-[8px] text-[15px] sm:text-[16px] leading-[24px] bg-white text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-ink transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select an option</option>
                    <option value="College Admissions Consulting">College Admissions Consulting</option>
                    <option value="Research & Internships">Research &amp; Internships</option>
                    <option value="College & University Planning">College &amp; University Planning</option>
                    <option value="Application Strategy">Application Strategy</option>
                    <option value="Essay & Personal Statement Guidance">Essay &amp; Personal Statement Guidance</option>
                    <option value="Art Admissions Consulting">Art Admissions Consulting</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-brand-navy/60 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Your Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-[15px] sm:text-[16px] leading-[24px] font-bold text-brand-navy mb-1.5 font-heading"
                >
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder=""
                  className="w-full px-3.5 py-2.5 border border-[#e9e3d8] rounded-[8px] text-[15px] sm:text-[16px] leading-[24px] bg-white text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-ink min-h-[50px] resize-y transition-all"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-[5px] font-bold text-[15px] sm:text-[16px] leading-[24px] font-heading bg-brand-ink text-white hover:bg-brand-blue transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Success Feedback */}
              {isSuccess && (
                <div
                  className="mt-3 p-2.5 rounded-[8px] bg-brand-green/70 text-brand-greenDark text-xs font-semibold flex items-center justify-center gap-1.5 animate-in fade-in"
                  role="status"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-greenDark" />
                  <span>Thank you! We&apos;ll get back to you soon.</span>
                </div>
              )}

              {/* Error Feedback */}
              {errorMsg && (
                <div
                  className="mt-3 p-2.5 rounded-[8px] bg-red-50 text-red-600 text-xs font-semibold text-center animate-in fade-in"
                  role="alert"
                >
                  {errorMsg}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
