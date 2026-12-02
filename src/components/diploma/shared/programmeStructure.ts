export const diplomaProgrammeStructure = {
  totalMonths: 12,
  academicMonths: 8,
  semesterCount: 2,
  monthsPerSemester: 4,
  portfolioMonths: 1,
  minimumInternshipMonths: 3,
  internshipIncludedInTotal: true,
  phases: ['academic', 'portfolio', 'internship'],
} as const;

export const diplomaDurationLabel = '12 Months (8 + 4)';
export const diplomaProgrammeDescription = 'The 12-Month Programme (8 + 4) comprises 8 months of academic learning across two semesters of 4 months each, followed by the 3+1 Internship Advantage: one month of structured portfolio development and career preparation, culminating in an industry-ready portfolio, followed by a minimum three-month industry internship. The portfolio development and internship component is included within the total 12-month duration, not an extension.';