export type Script = 'arabic' | 'latin';
export type TextVariant = 'caption' | 'body' | 'bodyLarge' | 'title' | 'headline' | 'display';

const ARABIC = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;

export function scriptOf(text: string): Script {
  return ARABIC.test(text) ? 'arabic' : 'latin';
}

export const fontFamilies = {
  arabic: { regular: 'IBMPlexSansArabic_400Regular', bold: 'IBMPlexSansArabic_600SemiBold' },
  arabicDisplay: { regular: 'Amiri_400Regular', bold: 'Amiri_700Bold' },
  latin: { regular: 'NotoSans_400Regular', bold: 'NotoSans_600SemiBold' },
} as const;

type Metrics = { size: number; lineHeight: number };

// Arabic needs taller lines than Latin at the same size: harakat sit above
// and below the letters and are clipped by Latin line heights.
export const typeScale: Record<Script, Record<TextVariant, Metrics>> = {
  latin: {
    caption: { size: 13, lineHeight: 18 },
    body: { size: 16, lineHeight: 24 },
    bodyLarge: { size: 18, lineHeight: 26 },
    title: { size: 20, lineHeight: 26 },
    headline: { size: 26, lineHeight: 32 },
    display: { size: 36, lineHeight: 42 },
  },
  arabic: {
    caption: { size: 13, lineHeight: 22 },
    body: { size: 16, lineHeight: 28 },
    bodyLarge: { size: 18, lineHeight: 32 },
    title: { size: 20, lineHeight: 34 },
    headline: { size: 28, lineHeight: 46 },
    display: { size: 40, lineHeight: 64 },
  },
};

export function fontFor(script: Script, variant: TextVariant, weight: 'regular' | 'bold') {
  if (script === 'arabic' && (variant === 'headline' || variant === 'display')) {
    return fontFamilies.arabicDisplay[weight];
  }
  return fontFamilies[script][weight];
}
