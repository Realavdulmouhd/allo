import { contrastRatio } from '../contrast';
import { themes } from '../tokens';

// WCAG AA: 4.5:1 for text.
describe.each(Object.entries(themes))('%s theme', (_, c) => {
  it.each([
    ['text', c.text, c.background],
    ['text on cards', c.text, c.surface],
    ['text on chips', c.text, c.raised],
    ['muted text', c.textMuted, c.background],
    ['muted text on cards', c.textMuted, c.surface],
    ['muted text on chips', c.textMuted, c.raised],
    ['icons on cards', c.icon, c.surface],
    ['accent as text', c.accent, c.background],
    ['accent on cards', c.accent, c.surface],
    ['text on the accent (main button, mic)', c.onAccent, c.accent],
    ['mistake marks', c.mistake, c.background],
    ['correct marks', c.correct, c.background],
    ['hint marks', c.hint, c.background],
  ])('%s meet AA', (_, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});

// WCAG 1.4.11: 3:1 for the parts of controls people must see.
describe.each(Object.entries(themes))('%s theme controls', (_, c) => {
  it.each([
    ['switch track when on', c.accent, c.surface],
    ['selected tab', c.accent, c.background],
  ])('%s meet 3:1', (_, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(3);
  });
});
