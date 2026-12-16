/**
 * Student journeys for the homepage "Student journeys" section (brief, section 6).
 *
 * Our enrollment agreement promises families that Blue Stars "will not disclose any student's
 * identity, personal information, or academic profile". So journeys here are ANONYMOUS:
 * no names or initials, no class year, no high school, no named programs, awards or
 * organisations, and outcomes described by category rather than by a list of colleges.
 * Use only facts from the student's record; don't add details for colour.
 *
 * A named story needs the family's separate written permission: set `name` and
 * `consentDate` (YYYY-MM-DD) only once you have it. This repository is public, so anything
 * committed here is public immediately.
 *
 * Source: the "Success Stories" drafts in the Blue Stars Student Outcomes workbook.
 * The section shows at most three journeys and hides itself if this list is empty.
 */

export interface JourneyStep {
  /** When it happened, e.g. "Grade 9", "Summer before senior year". */
  when: string;
  text: string;
}

export interface StudentJourney {
  id: string;
  /** What the journey is about, e.g. "Public policy". Shown as the title. */
  title: string;
  /** e.g. "Started with us in 9th grade". */
  started: string;
  steps: JourneyStep[];
  /** The outcome line, described by category for anonymous journeys. */
  outcome: string;
  /** Named journeys only, with the family's written permission. */
  name?: string;
  consentDate?: string;
}

export const STUDENT_JOURNEYS: StudentJourney[] = [
  {
    id: "policy-early-start",
    title: "Public policy and political science",
    started: "Started with us in 9th grade",
    steps: [
      {
        when: "Grade 9",
        text: "Arrived with a clear pull toward public policy and political science, and began shaping four years around it.",
      },
      {
        when: "High school summers",
        text: "Built that interest through journalism training at a national summer program and university-level coursework.",
      },
      {
        when: "Senior year",
        text: "Applied with a focused policy and humanities profile, four years in the making.",
      },
    ],
    outcome:
      "12 admissions, including two of the most selective universities in the country and three top liberal arts colleges.",
  },
  {
    id: "data-science-junior-start",
    title: "Data science",
    started: "Started with us in 11th grade",
    steps: [
      {
        when: "Grade 11",
        text: "Joined Blue Stars with two years to go and chose data science as the center of the application.",
      },
      {
        when: "Summer before senior year",
        text: "University research and data science programs, and an invitation to present at a data science conference.",
      },
      {
        when: "Senior year",
        text: "Applied with a sharp, research-driven STEM story rather than a list of activities.",
      },
    ],
    outcome: "13 admissions, including several of the nation's top-25 universities.",
  },
  {
    id: "visual-artist",
    title: "Visual art",
    started: "Started with us in 11th grade",
    steps: [
      {
        when: "Grade 11",
        text: "Joined Blue Stars as a visual artist.",
      },
      {
        when: "Senior year",
        text: "Applied test-optional, with the student's art at the heart of the application.",
      },
    ],
    outcome:
      "Admitted to an Ivy League university, three University of California campuses, and a liberal arts college that also offered merit aid.",
  },
];
