import React from "react";
import { BreadcrumbHero } from "@/components/ui/BreadcrumbHero";
import { Contact } from "@/components/sections/Contact";
import { ContactBoutique } from "@/components/sections/ContactBoutique";

/**
 * Contact page: the same form and details as the homepage contact section (one services list
 * everywhere), then what happens after a family writes to us.
 */
export default function ContactPage() {
  return (
    <div className="w-full bg-white">
      <BreadcrumbHero
        breadcrumbs={[{ label: "Contact" }]}
        badge="Get in touch"
        title="Let's talk about your student"
        description="Send us a note or book an Initial Consultation. A member of our team will reply personally."
      />
      <Contact />
      <ContactBoutique />
    </div>
  );
}
