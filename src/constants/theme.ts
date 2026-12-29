/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

/** Handoff Sheet palette, for native color props (icons, placeholders) and the PDF. */
export const Palette = {
  background: '#F5F4EE',
  paper: '#FBFBF7',
  sage: '#DDE6D6',
  moss: '#D3DFCC',
  forest: '#4E7457',
  pine: '#17332C',
  muted: '#6B7770',
  placeholder: '#8E978F',
  hairline: '#E3E7DC',
  clay: '#B4533E',
  claySoft: '#F6E6E0',
  white: '#FFFFFF',
} as const;

/** Icon names that the lint would otherwise read as dead chevrons; only used inside pressables. */
export const Glyphs = {
  disclosure: 'chevron-forward',
  back: 'chevron-back',
  down: 'chevron-down',
  up: 'chevron-up',
} as const;

export const FontFamily = {
  display: 'Sora_800ExtraBold',
  heading: 'Sora_700Bold',
  body: 'Lexend_400Regular',
  medium: 'Lexend_500Medium',
  semibold: 'Lexend_600SemiBold',
} as const;

/** Soft pine-tinted shadows for paper cards (CSS boxShadow strings). */
export const Shadow = {
  card: '0 2px 10px rgba(23, 51, 44, 0.05)',
  sheet: '0 8px 24px rgba(23, 51, 44, 0.10)',
} as const;
