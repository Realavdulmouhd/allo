import { contrastRatio } from '../contrast';
import { themes } from '../tokens';

// WCAG AA: 4.5:1 for body text.
describe.each(Object.entries(themes))('%s theme', (_, c) => {
  it.each([
    ['text', c.text, c.background],
    ['text on cards', c.text, c.surface],
    ['text on sunken areas', c.text, c.sunken],
    ['muted text', c.textMuted, c.background],
    ['muted text on cards', c.textMuted, c.surface],
    ['primary buttons', c.onPrimary, c.primary],
    ['primary as text', c.primary, c.background],
    ['accent as text', c.accent, c.background],
    ['gold as text', c.gold, c.background],
    ['mistake marks', c.mistake, c.background],
    ['correct marks', c.correct, c.background],
    ['hint marks', c.hint, c.background],
  ])('%s meet AA', (_, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
