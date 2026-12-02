import { expect, test } from 'bun:test';
import { diplomaProgrammeStructure as structure } from '../../components/diploma/shared/programmeStructure';

test('Diploma programmes last 12 months', () => {
  expect(structure.totalMonths).toBe(12);
});

test('Diploma academic learning lasts 8 months', () => {
  expect(structure.academicMonths).toBe(8);
});

test('Academic learning spans two four-month semesters', () => {
  expect(structure.semesterCount).toBe(2);
  expect(structure.monthsPerSemester).toBe(4);
  expect(structure.semesterCount * structure.monthsPerSemester).toBe(structure.academicMonths);
});

test('Structured portfolio development and career preparation lasts one month', () => {
  expect(structure.portfolioMonths).toBe(1);
});

test('The industry internship lasts a minimum of three months', () => {
  expect(structure.minimumInternshipMonths).toBe(3);
});

test('Portfolio and internship follow academic learning in that order', () => {
  expect(structure.phases).toEqual(['academic', 'portfolio', 'internship']);
});

test('The 3+1 component is included in the total 12 months, not an extension', () => {
  expect(structure.internshipIncludedInTotal).toBe(true);
  expect(structure.portfolioMonths + structure.minimumInternshipMonths).toBe(4);
  expect(structure.academicMonths + structure.portfolioMonths + structure.minimumInternshipMonths).toBe(12);
});