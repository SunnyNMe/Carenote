import { Text, type TextProps } from 'react-native';

import { FontFamily } from '@/constants/theme';
import { useGymStore } from '@/features/gym/store/gym-store';
import type { TextSize } from '@/features/gym/types/gym';
import { cn } from '@/lib/cn';

const VARIANTS = {
  display: { fontFamily: FontFamily.black, size: 32, line: 38 },
  title: { fontFamily: FontFamily.bold, size: 23, line: 29 },
  heading: { fontFamily: FontFamily.semibold, size: 19, line: 25 },
  body: { fontFamily: FontFamily.body, size: 17, line: 24 },
  label: { fontFamily: FontFamily.medium, size: 16, line: 21 },
  meta: { fontFamily: FontFamily.body, size: 15, line: 20 },
  button: { fontFamily: FontFamily.bold, size: 20, line: 25 },
  number: { fontFamily: FontFamily.black, size: 44, line: 52 },
  huge: { fontFamily: FontFamily.black, size: 76, line: 86 },
} as const;

export type TxtVariant = keyof typeof VARIANTS;

export const TEXT_SCALES: Record<TextSize, number> = { normal: 1, large: 1.15, xlarge: 1.3 };

export function useTextScale(): number {
  return TEXT_SCALES[useGymStore((s) => s.settings.textSize)];
}

interface TxtProps extends TextProps {
  variant?: TxtVariant;
  className?: string;
}

/** All app text: Lexend, scaled by the in-app Text size setting and by the phone's own text size. */
export function Txt({ variant = 'body', className, style, ...rest }: TxtProps) {
  const scale = useTextScale();
  const v = VARIANTS[variant];
  const big = variant === 'huge' || variant === 'number';
  return (
    <Text
      maxFontSizeMultiplier={big ? 1.3 : 2}
      className={cn('text-foreground', className)}
      style={[{ fontFamily: v.fontFamily, fontSize: v.size * scale, lineHeight: v.line * scale }, style]}
      {...rest}
    />
  );
}
