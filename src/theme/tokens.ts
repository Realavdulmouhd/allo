// Colours come from the allo itself: wood, clay-washed board, brown-black ink.
// Green is the brand colour, used for selection and accents only.
export const palette = {
  green: '#0F3D2E',
  wood: '#8B5E3C',
  lightWood: '#C89B6D',
  clay: '#F3EBDD',
  ink: '#221A14',
  gold: '#B8893B',
  black: '#000000',
} as const;

export type ThemeName = 'light' | 'paper' | 'dark' | 'black';

export type Colors = {
  background: string;
  surface: string;
  sunken: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  onPrimary: string;
  accent: string;
  gold: string;
  mistake: string;
  correct: string;
  hint: string;
};

export const themes: Record<ThemeName, Colors> = {
  light: {
    background: '#FBF8F2',
    surface: '#FFFFFF',
    sunken: '#F1ECE2',
    text: palette.ink,
    textMuted: '#6B5E52',
    border: '#E4DCCD',
    primary: palette.green,
    onPrimary: '#FBF8F2',
    accent: '#7E5434',
    gold: '#8E6726',
    mistake: '#B03A2E',
    correct: '#2B7148',
    hint: '#8A5E0E',
  },
  paper: {
    background: palette.clay,
    surface: '#F9F4EA',
    sunken: '#E9DFCC',
    text: palette.ink,
    textMuted: '#625343',
    border: '#D9CBB3',
    primary: palette.green,
    onPrimary: palette.clay,
    accent: '#734C2E',
    gold: '#7F5B20',
    mistake: '#A33024',
    correct: '#25653F',
    hint: '#7E560C',
  },
  dark: {
    background: '#17130F',
    surface: '#221C17',
    sunken: '#100D0A',
    text: '#EDE5D8',
    textMuted: '#B0A391',
    border: '#3A3029',
    primary: '#8CC7A8',
    onPrimary: '#0E1F17',
    accent: palette.lightWood,
    gold: '#CFA65C',
    mistake: '#F08A7A',
    correct: '#7BCF9C',
    hint: '#E3B25A',
  },
  black: {
    background: palette.black,
    surface: '#100E0C',
    sunken: palette.black,
    text: '#E8E0D3',
    textMuted: '#A3978A',
    border: '#2A2420',
    primary: '#8CC7A8',
    onPrimary: '#0E1F17',
    accent: palette.lightWood,
    gold: '#CFA65C',
    mistake: '#F08A7A',
    correct: '#7BCF9C',
    hint: '#E3B25A',
  },
};

// 8 pt grid.
export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radius = { sm: 8, md: 12, lg: 16, pill: 999 } as const;
export const touchTarget = 44;
export const contentMaxWidth = 640;
