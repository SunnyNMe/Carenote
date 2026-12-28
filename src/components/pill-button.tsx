import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Disclosure } from '@/components/disclosure';
import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

type IconName = ComponentProps<typeof Ionicons>['name'];

interface PillButtonProps {
  label: string;
  icon?: IconName;
  tone?: 'solid' | 'soft' | 'danger';
  arrow?: boolean;
  onPress: () => void;
  disabled?: boolean;
  className?: string;
}

/** The full-width rounded button from the design: forest solid for the main action, moss soft for the rest. */
export function PillButton({ label, icon, tone = 'soft', arrow, onPress, disabled, className }: PillButtonProps) {
  const fg = tone === 'solid' ? Palette.white : tone === 'danger' ? Palette.clay : Palette.pine;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      isDisabled={disabled}
      className={cn(
        'h-12 rounded-full flex-row items-center justify-center px-5 gap-2.5',
        tone === 'solid' ? 'bg-accent' : null,
        tone === 'soft' ? 'bg-moss' : null,
        tone === 'danger' ? 'bg-clay-soft' : null,
        disabled ? 'opacity-50' : null,
        className,
      )}>
      {icon ? <Ionicons name={icon} size={20} color={fg} /> : null}
      <Txt variant="button" style={{ color: fg }}>
        {label}
      </Txt>
      {arrow ? (
        <View className="absolute right-5">
          <Disclosure color={fg} />
        </View>
      ) : null}
    </Pressable>
  );
}
