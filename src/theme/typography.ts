export type Script = 'arabic' | 'latin';
export type TextVariant =
  'caption' | 'body' | 'bodyLarge' | 'title' | 'headline' | 'display' | 'numeral';
export type Weight = 'regular' | 'medium' | 'bold';

const ARABIC = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;

export function scriptOf(text: string): Script {
  return ARABIC.test(text) ? 'arabic' : 'latin';
}

export const fontFamilies: Record<Script, Record<Weight, string>> = {
  arabic: {
    regular: 'IBMPlexSansArabic_400Regular',
    medium: 'IBMPlexSansArabic_600SemiBold',
    bold: 'IBMPlexSansArabic_700Bold',
  },
  latin: { regular: 'Inter_400Regular', medium: 'Inter_600SemiBold', bold: 'Inter_700Bold' },
};

type Metrics = { size: number; lineHeight: number; tracking: number };

// Rows are 17, screen titles 34, big numbers 44. Arabic needs taller lines
// than Latin at the same size; large Latin text is tracked in slightly.
export const typeScale: Record<Script, Record<TextVariant, Metrics>> = {
  latin: {
    caption: { size: 13, lineHeight: 18, tracking: 0 },
    body: { size: 17, lineHeight: 24, tracking: 0 },
    bodyLarge: { size: 19, lineHeight: 26, tracking: 0 },
    title: { size: 22, lineHeight: 28, tracking: -0.2 },
    headline: { size: 28, lineHeight: 34, tracking: -0.4 },
    display: { size: 34, lineHeight: 40, tracking: -0.6 },
    numeral: { size: 44, lineHeight: 50, tracking: -0.8 },
  },
  arabic: {
    caption: { size: 13, lineHeight: 22, tracking: 0 },
    body: { size: 17, lineHeight: 30, tracking: 0 },
    bodyLarge: { size: 19, lineHeight: 32, tracking: 0 },
    title: { size: 22, lineHeight: 36, tracking: 0 },
    headline: { size: 28, lineHeight: 44, tracking: 0 },
    display: { size: 34, lineHeight: 54, tracking: 0 },
    numeral: { size: 44, lineHeight: 64, tracking: 0 },
  },
};
