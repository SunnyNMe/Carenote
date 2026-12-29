import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

export type IconName = ComponentProps<typeof Ionicons>['name'];

type Tone = 'coral' | 'soft' | 'sun' | 'danger' | 'plain';

const TONES: Record<Tone, { bg: string; fg: string }> = {
  coral: { bg: 'bg-coral', fg: Palette.white },
  soft: { bg: 'bg-coral-soft', fg: Palette.ink },
  sun: { bg: 'bg-sun', fg: Palette.ink },
  danger: { bg: 'bg-coral-soft', fg: Palette.danger },
  plain: { bg: 'bg-card border-2 border-hairline', fg: Palette.ink },
};

interface BigButtonProps {
  label: string;
  icon?: IconName;
  tone?: Tone;
  size?: 'lg' | 'xl';
  onPress: () => void;
  disabled?: boolean;
  accessibilityHint?: string;
  className?: string;
}

/** A very large, one-handed button: always an icon with a word. */
export function BigButton({ label, icon, tone = 'coral', size = 'lg', onPress, disabled, accessibilityHint, className }: BigButtonProps) {
  const t = TONES[tone];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled }}
      onPress={onPress}
      isDisabled={disabled}
      className={cn(
        'rounded-3xl flex-row items-center justify-center px-6 gap-3',
        size === 'xl' ? 'min-h-24 py-5' : 'min-h-16 py-4',
        t.bg,
        disabled ? 'opacity-40' : null,
        className,
      )}>
      {icon ? <Ionicons name={icon} size={size === 'xl' ? 34 : 26} color={t.fg} /> : null}
      <Txt variant="button" style={{ color: t.fg, fontSize: size === 'xl' ? 26 : undefined }} className="shrink">
        {label}
      </Txt>
    </Pressable>
  );
}
