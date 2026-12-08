import { WEEK, weekIndex } from '../week';

it('starts the week on Saturday', () => {
  expect(WEEK[0]).toBe('sat');
  expect(WEEK[6]).toBe('fri');
});

it('finds today in a Saturday-first week', () => {
  expect(weekIndex(new Date(2026, 11, 5))).toBe(0); // Saturday
  expect(weekIndex(new Date(2026, 11, 8))).toBe(3); // Tuesday
  expect(weekIndex(new Date(2026, 11, 11))).toBe(6); // Friday
});
