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

/** Gym Buddy Stamps palette, for native color props (icons, tab bar, SVG stamps). Mirrors src/global.css. */
export const Palette = {
  background: '#FFF8F1',
  card: '#FFFFFF',
  coral: '#E0533A',
  coralSoft: '#FDE4DC',
  sun: '#FFC23D',
  sunSoft: '#FFF0C9',
  sunDeep: '#B7790A',
  ink: '#2B211D',
  muted: '#67574F',
  placeholder: '#8C7C73',
  hairline: '#F0E2D8',
  danger: '#B83A24',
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
  black: 'Lexend_800ExtraBold',
  bold: 'Lexend_700Bold',
  semibold: 'Lexend_600SemiBold',
  medium: 'Lexend_500Medium',
  body: 'Lexend_400Regular',
} as const;

export const Shadow = {
  card: '0 4px 14px rgba(43, 33, 29, 0.08)',
  stamp: '0 6px 16px rgba(183, 121, 10, 0.30)',
} as const;
