import { Text, type TextProps } from 'react-native';

import { FontFamily } from '@/constants/theme';
import { useCareStore } from '@/features/care/store/care-store';
import type { TextScale } from '@/features/care/types/care';
import { cn } from '@/lib/cn';

const VARIANTS = {
  display: { fontFamily: FontFamily.display, size: 26, line: 32 },
  title: { fontFamily: FontFamily.heading, size: 18, line: 24 },
  heading: { fontFamily: FontFamily.semibold, size: 16, line: 21 },
  subtitle: { fontFamily: FontFamily.medium, size: 15, line: 21 },
  body: { fontFamily: FontFamily.body, size: 14, line: 20 },
  label: { fontFamily: FontFamily.medium, size: 13, line: 18 },
  meta: { fontFamily: FontFamily.body, size: 12.5, line: 17 },
  button: { fontFamily: FontFamily.semibold, size: 15.5, line: 20 },
  tiny: { fontFamily: FontFamily.medium, size: 11.5, line: 15 },
} as const;

export type TxtVariant = keyof typeof VARIANTS;

export const TEXT_SCALES: Record<TextScale, number> = { small: 0.92, medium: 1, large: 1.2 };

export function useTextScale(): number {
  return TEXT_SCALES[useCareStore((s) => s.settings.textScale)];
}

interface TxtProps extends TextProps {
  variant?: TxtVariant;
  className?: string;
}

/** All app text: the Sora / Lexend voice, scaled by the Text size setting and by the device’s own text size. */
export function Txt({ variant = 'body', className, style, ...rest }: TxtProps) {
  const scale = useTextScale();
  const v = VARIANTS[variant];
  return (
    <Text
      maxFontSizeMultiplier={1.8}
      className={cn('text-foreground', className)}
      style={[{ fontFamily: v.fontFamily, fontSize: v.size * scale, lineHeight: v.line * scale }, style]}
      {...rest}
    />
  );
}
