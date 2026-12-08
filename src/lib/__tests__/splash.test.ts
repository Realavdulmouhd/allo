import { splashTiming, splashTotal } from '../splash';

it('fades the basmala in over 600 ms from 98% scale', () => {
  expect(splashTiming(false)).toMatchObject({ fadeIn: 600, fromScale: 0.98 });
});

it('keeps the whole splash under 1.5 s', () => {
  expect(splashTotal(splashTiming(false))).toBeLessThan(1500);
  expect(splashTotal(splashTiming(true))).toBeLessThan(1500);
});

it('drops the scale and shortens the fade when motion is reduced', () => {
  const reduced = splashTiming(true);
  expect(reduced.fromScale).toBe(1);
  expect(reduced.fadeIn).toBeLessThan(splashTiming(false).fadeIn);
});
