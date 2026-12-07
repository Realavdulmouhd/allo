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
    ['muted text on sunken areas (segments)', c.textMuted, c.sunken],
    ['accent on cards (row icons, values)', c.accent, c.surface],
    ['primary on sunken areas (active tab)', c.primary, c.sunken],
    ['primary on cards (checks)', c.primary, c.surface],
    ['gold on cards', c.gold, c.surface],
  ])('%s meet AA', (_, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});

// WCAG 1.4.11: 3:1 for the parts of controls and graphics people must see.
describe.each(Object.entries(themes))('%s theme controls', (_, c) => {
  it.each([
    ['selected tile edge', c.primary, c.surface],
    ['toggle track when on', c.primary, c.surface],
    ['number mark star', c.gold, c.background],
  ])('%s meet 3:1', (_, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(3);
  });
});
