import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { formatNumber } from '@/features/gym/utils/format';

interface StepperProps {
  label: string;
  value: number;
  unit?: string;
  /** Spoken unit for screen readers, e.g. "pounds". */
  spokenUnit?: string;
  step?: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

/** A big number with large − and + buttons either side. Adjustable by swipe with a screen reader. */
export function Stepper({ label, value, unit, spokenUnit, step = 1, min = 0, max = 9999, onChange }: StepperProps) {
  const change = (delta: number) => onChange(Math.min(max, Math.max(min, Math.round((value + delta) * 10) / 10)));
  const spoken = `${label}: ${formatNumber(value)} ${spokenUnit ?? unit ?? ''}`.trim();
  return (
    <View
      className="gap-2"
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={spoken}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => change(e.nativeEvent.actionName === 'increment' ? step : -step)}>
      <Txt variant="heading" className="text-center">
        {label}
      </Txt>
      <View className="flex-row items-center gap-3">
        <Pressable
          onPress={() => change(-step)}
          isDisabled={value <= min}
          accessibilityLabel={`Less ${label.toLowerCase()}`}
          className="w-20 h-20 rounded-full bg-coral-soft items-center justify-center">
          <Ionicons name="remove" size={40} color={value <= min ? Palette.placeholder : Palette.ink} />
        </Pressable>
        <View className="flex-1 items-center">
          <Txt variant="number" numberOfLines={1} adjustsFontSizeToFit>
            {formatNumber(value)}
          </Txt>
          {unit ? (
            <Txt variant="label" className="text-muted">
              {unit}
            </Txt>
          ) : null}
        </View>
        <Pressable
          onPress={() => change(step)}
          accessibilityLabel={`More ${label.toLowerCase()}`}
          className="w-20 h-20 rounded-full bg-coral items-center justify-center">
          <Ionicons name="add" size={40} color={Palette.white} />
        </Pressable>
      </View>
    </View>
  );
}
