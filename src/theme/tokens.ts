// Dark first: most Quran reading and memorising happens at night. Amber is
// the one accent, kept for the mic, the selected tab, progress and the main
// button. It never touches Quran text.
export type ThemeName = 'light' | 'paper' | 'dark' | 'black';

export type Colors = {
  background: string;
  surface: string;
  // Chips, pressed rows and the off track of a switch.
  raised: string;
  text: string;
  textMuted: string;
  border: string;
  icon: string;
  accent: string;
  onAccent: string;
  mistake: string;
  correct: string;
  hint: string;
};

const darkMarks = { mistake: '#F08A7A', correct: '#7BCF9C', hint: '#E3B25A' };
const lightMarks = { mistake: '#A33024', correct: '#25653F', hint: '#7E560C' };

export const themes: Record<ThemeName, Colors> = {
  dark: {
    background: '#101113',
    surface: '#1B1C20',
    raised: '#25262B',
    text: '#F3F1EC',
    textMuted: '#9C9AA0',
    border: '#2A2B30',
    icon: '#E6E3DC',
    accent: '#F2B544',
    onAccent: '#101113',
    ...darkMarks,
  },
  black: {
    background: '#000000',
    surface: '#121214',
    raised: '#1D1D20',
    text: '#F3F1EC',
    textMuted: '#9C9AA0',
    border: '#232327',
    icon: '#E6E3DC',
    accent: '#F2B544',
    onAccent: '#000000',
    ...darkMarks,
  },
  paper: {
    background: '#F6F1E7',
    surface: '#FBF8F1',
    raised: '#ECE5D7',
    text: '#221A14',
    textMuted: '#625343',
    border: '#DED3BF',
    icon: '#3A2F25',
    accent: '#8A5A00',
    onAccent: '#FFFFFF',
    ...lightMarks,
  },
  light: {
    background: '#FAF9F6',
    surface: '#FFFFFF',
    raised: '#EFEDE8',
    text: '#1C1B19',
    textMuted: '#5F5B55',
    border: '#E4E1DA',
    icon: '#2E2B27',
    accent: '#8A5A00',
    onAccent: '#FFFFFF',
    ...lightMarks,
  },
};

export const isDark = (name: ThemeName) => name === 'dark' || name === 'black';

// 8 pt grid.
export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radius = { sm: 10, md: 14, card: 20, pill: 999 } as const;
export const touchTarget = 44;
export const contentMaxWidth = 640;
