/**
 * Firm-wide admissions outcomes, Classes of 2012 to 2026.
 *
 * Source: the "Blue Stars Student Outcomes" workbook (built from NerdApply records and the
 * Student Data Log, December 2026). Only totals are kept here: this repository is public, so
 * no student names, schools or individual results belong in it. Offers the Student Data Log
 * marks as "not with Blue Stars" and pending decisions are excluded, as in the workbook.
 *
 * Update these figures from the workbook's "Start Here" tab after each admissions season.
 */
export const OUTCOMES = {
  firstClass: 2012,
  lastClass: 2026,
  students: 311,
  offers: 1535,
  ivyLeagueOffers: 64,
  top25Offers: 290,
  colleges: 245,
  /** Students admitted to at least one top-25 university (145 of 311). */
  studentsWithTop25Admit: 145,
} as const;

export const TOP25_STUDENT_SHARE = Math.round((OUTCOMES.studentsWithTop25Admit / OUTCOMES.students) * 100);
