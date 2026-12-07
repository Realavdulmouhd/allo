export const palette = {
  green: '#0F3D2E',
  parchment: '#F6F0E1',
  gold: '#B8893B',
  ink: '#1B1B18',
  black: '#000000',
  white: '#FFFFFF',
  mistake: '#C0392B',
  correct: '#2E7D4F',
  hint: '#C98A1B',
} as const;

export type ThemeName = 'light' | 'sepia' | 'dark' | 'black';

export type Colors = {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  primary: string;
  onPrimary: string;
  accent: string;
  border: string;
  mistake: string;
  correct: string;
  hint: string;
};

export const themes: Record<ThemeName, Colors> = {
  light: {
    background: '#FFFFFF',
    surface: '#F4F4F0',
    text: palette.ink,
    textMuted: '#5A5A52',
    primary: palette.green,
    onPrimary: '#FFFFFF',
    accent: '#8A6526',
    border: '#DCDCD4',
    mistake: palette.mistake,
    correct: palette.correct,
    hint: '#94650F',
  },
  sepia: {
    background: palette.parchment,
    surface: '#EDE4CF',
    text: palette.ink,
    textMuted: '#5C5443',
    primary: palette.green,
    onPrimary: palette.parchment,
    accent: '#7E5B22',
    border: '#D9CCAE',
    mistake: '#A93226',
    correct: '#276B43',
    hint: '#8A5E0E',
  },
  dark: {
    background: '#121411',
    surface: '#1D201C',
    text: '#ECEAE2',
    textMuted: '#A9A79E',
    primary: '#7FC4A4',
    onPrimary: '#0B1F17',
    accent: palette.gold,
    border: '#33372F',
    mistake: '#F08070',
    correct: '#6FCF97',
    hint: '#E6B04F',
  },
  black: {
    background: palette.black,
    surface: '#0E0E0E',
    text: '#E6E4DC',
    textMuted: '#9E9C94',
    primary: '#7FC4A4',
    onPrimary: palette.black,
    accent: palette.gold,
    border: '#262626',
    mistake: '#F08070',
    correct: '#6FCF97',
    hint: '#E6B04F',
  },
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radius = { sm: 6, md: 12, lg: 20, pill: 999 } as const;
export const fontSize = { sm: 14, md: 16, lg: 20, xl: 28, display: 44 } as const;
