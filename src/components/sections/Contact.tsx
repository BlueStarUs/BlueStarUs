"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, ChevronDown } from "lucide-react";
import { SITE_CONFIG, CONTACT_INTERESTS } from "@/lib/constants";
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
    <section className="relative w-full bg-brand-mist bs-section" id="contact">
      <div className="bs-container grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-16 items-start">
        <div>
          <p className="bs-label mb-3">Get in touch</p>
          <h2 className="bs-h2 mb-4">Tell us about your student.</h2>
          <p className="bs-lead max-w-[460px] mb-8">
            Write to us with a question, or a little about your student and where you are in the process. A member of
            our team will reply personally.
          </p>

          <dl className="space-y-4 text-[16px]">
            <div>
              <dt className="text-[15px] text-brand-caption">Email</dt>
              <dd>
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="bs-link font-normal">
                  {SITE_CONFIG.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[15px] text-brand-caption">Telephone</dt>
              <dd>
                <a href={`tel:${SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, "")}`} className="bs-link font-normal">
                  {SITE_CONFIG.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[15px] text-brand-caption">Office</dt>
              <dd className="text-[#1f1f1f]">San Francisco, California</dd>
            </div>
          </dl>
        </div>

        <div className="bs-card p-6 sm:p-8">
          <h3 className="font-display font-semibold !text-[22px] text-brand-ink mb-5">Send us a message</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-[15px] font-semibold text-brand-ink mb-1.5">
                Full name
              </label>
              <input id="fullName" name="fullName" type="text" required autoComplete="name" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-3 rounded-[6px] border border-[#C9D6DC] bg-white text-[16px] text-[#1f1f1f] focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/20" />
            </div>

            <div>
              <label htmlFor="email" className="block text-[15px] font-semibold text-brand-ink mb-1.5">
                Email address
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-[6px] border border-[#C9D6DC] bg-white text-[16px] text-[#1f1f1f] focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/20" />
            </div>

            <div>
              <label htmlFor="interest" className="block text-[15px] font-semibold text-brand-ink mb-1.5">
                I&apos;m interested in
              </label>
              <div className="relative">
                <select id="interest" name="interest" value={formData.interest} onChange={handleChange} className="w-full px-4 py-3 rounded-[6px] border border-[#C9D6DC] bg-white text-[16px] text-[#1f1f1f] focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/20 pr-10 appearance-none cursor-pointer">
                  <option value="">Select an option</option>
                  {CONTACT_INTERESTS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-brand-ink/60 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-[15px] font-semibold text-brand-ink mb-1.5">
                Your message
              </label>
              <textarea id="message" name="message" required rows={4} value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-[6px] border border-[#C9D6DC] bg-white text-[16px] text-[#1f1f1f] focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/20 resize-y" />
            </div>

            <button type="submit" disabled={isSubmitting} className="bs-btn w-full disabled:opacity-70 disabled:cursor-not-allowed">
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sending&hellip;</span>
                </>
              ) : (
                "Send message"
              )}
            </button>

            {isSuccess && (
              <p role="status" className="flex items-center gap-2 text-[15px] !text-brand-ink">
                <CheckCircle2 className="w-4 h-4 text-brand-royal" aria-hidden="true" />
                Thank you. We&apos;ll get back to you soon.
              </p>
            )}
            {errorMsg && (
              <p role="alert" className="text-[15px] !text-red-700">
                {errorMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
