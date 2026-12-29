import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

interface ChoiceChipsProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  /** Tapping the selected chip again clears it. */
  allowClear?: boolean;
}

/** A wrap of pill chips for one choice (mood, sleep, a person filter). Selected is forest, the rest paper. */
export function ChoiceChips({ options, value, onChange, allowClear }: ChoiceChipsProps) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {options.map((option) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={option}
            onPress={() => onChange(selected && allowClear ? '' : option)}
            className={cn(
              'flex-row items-center gap-1.5 rounded-full px-3.5 h-10',
              selected ? 'bg-accent' : 'bg-paper border border-hairline',
            )}>
            {selected ? <Ionicons name="checkmark" size={16} color={Palette.white} /> : null}
            <Txt variant="label" className={selected ? 'text-accent-foreground' : 'text-foreground'}>
              {option}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

interface PillSegmentsProps<T extends string> {
  options: { value: T; label: string; prefix?: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** The settings-card segmented control from the design: a moss track with a white selected pill. */
export function PillSegments<T extends string>({ options, value, onChange }: PillSegmentsProps<T>) {
  return (
    <View className="flex-row bg-moss rounded-full p-1 gap-1" accessibilityRole="radiogroup">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={o.label}
            onPress={() => onChange(o.value)}
            className={cn('flex-1 h-11 rounded-full flex-row items-center justify-center gap-1.5', selected ? 'bg-paper' : null)}>
            {o.prefix ? (
              <Txt variant="heading" className={selected ? 'text-accent' : 'text-muted'}>
                {o.prefix}
              </Txt>
            ) : null}
            <Txt variant="label" className={selected ? 'text-foreground' : 'text-muted'}>
              {o.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}
