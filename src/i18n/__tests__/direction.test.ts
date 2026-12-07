import { needsRestart } from '../direction';

it('restarts only when the text direction changes', () => {
  expect(needsRestart('ar', 'en')).toBe(true);
  expect(needsRestart('en', 'ar')).toBe(true);
  expect(needsRestart('ha', 'ar')).toBe(true);
  expect(needsRestart('en', 'ha')).toBe(false);
  expect(needsRestart('ha', 'en')).toBe(false);
});
