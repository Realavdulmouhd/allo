import { contrastRatio } from '../contrast';
import { themes } from '../tokens';

// WCAG AA: 4.5:1 for body text, 3:1 for large text and UI components.
describe.each(Object.entries(themes))('%s theme', (_, c) => {
  it('body text meets AA', () => {
    expect(contrastRatio(c.text, c.background)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(c.text, c.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(c.textMuted, c.background)).toBeGreaterThanOrEqual(4.5);
  });

  it('primary buttons meet AA', () => {
    expect(contrastRatio(c.onPrimary, c.primary)).toBeGreaterThanOrEqual(4.5);
  });

  it('mistake, correct and hint marks are readable on the page', () => {
    for (const mark of [c.mistake, c.correct, c.hint]) {
      expect(contrastRatio(mark, c.background)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
