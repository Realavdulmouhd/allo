import { grainVisible } from '../Grain';

it('shows the texture only on light themes, when enabled, on capable phones', () => {
  expect(grainVisible('paper', true, false)).toBe(true);
  expect(grainVisible('light', true, false)).toBe(true);
  expect(grainVisible('dark', true, false)).toBe(false);
  expect(grainVisible('black', true, false)).toBe(false);
  expect(grainVisible('paper', false, false)).toBe(false);
  expect(grainVisible('paper', true, true)).toBe(false);
});
