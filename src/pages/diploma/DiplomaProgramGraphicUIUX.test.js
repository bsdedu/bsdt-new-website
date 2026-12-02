import { expect, test } from 'bun:test';

import { diplomaProgrammeStructure } from '../../components/diploma/shared/programmeStructure';

test('Visual Communication + UI/UX uses the 12-month (8 + 4) pathway wording', () => {
  expect(diplomaProgrammeStructure.totalMonths).toBe(12);
  expect(diplomaProgrammeStructure.academicMonths).toBe(8);
  expect(diplomaProgrammeStructure.portfolioMonths + diplomaProgrammeStructure.minimumInternshipMonths).toBe(4);
});
