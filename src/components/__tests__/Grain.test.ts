import { grainVisible } from '../Grain';

it('shows the paper texture on the light themes only, and never on low-end phones', () => {
  expect(grainVisible('paper', false)).toBe(true);
  expect(grainVisible('light', false)).toBe(true);
  expect(grainVisible('dark', false)).toBe(false);
  expect(grainVisible('black', false)).toBe(false);
  expect(grainVisible('paper', true)).toBe(false);
});
