/**
 * Student journeys for the homepage "Student journeys" section (brief, section 6).
 *
 * PUBLISH ONLY WITH THE FAMILY'S WRITTEN CONSENT. This repository is public, so a story added
 * here is public as soon as it is committed, even before it is deployed. Use the display name
 * the family approved (e.g. "Jordan K."), no high school, and only the details they agreed to.
 *
 * Drafts for 24 students are in the "Success Stories" tab of the Blue Stars Student Outcomes
 * workbook (column "Website consent" tracks permission). The section stays hidden while this
 * list is empty, and shows at most three journeys.
 */

export interface JourneyStep {
  /** When it happened, e.g. "Grade 9", "Summer before 11th", "Senior fall". */
  when: string;
  text: string;
}

export interface StudentJourney {
  id: string;
  /** Approved display name, e.g. "Jordan K." */
  name: string;
  classOf: number;
  /** One line, e.g. "Public policy & political science". */
  theme: string;
  steps: JourneyStep[];
  /** The outcome line, e.g. "12 admissions, including Harvard and Stanford". */
  outcome: string;
  /** Date the family gave written consent (YYYY-MM-DD). Required. */
  consentDate: string;
}

export const STUDENT_JOURNEYS: StudentJourney[] = [];
