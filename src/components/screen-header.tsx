import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { IconName } from '@/components/bits';
import { Image } from '@/components/image';
import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Glyphs, Palette } from '@/constants/theme';

const turtle = require('@/assets/images/art/turtle.png');

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  pill?: { icon: IconName; label: string };
}

/** Every tab's header: an optional pill, the big Sora title, a soft subtitle and the turtle. */
export function ScreenHeader({ title, subtitle, pill }: ScreenHeaderProps) {
  return (
    <View className="flex-row items-center gap-2">
      <View className="flex-1 gap-1.5">
        {pill ? (
          <View className="self-start flex-row items-center gap-2 bg-sage rounded-full px-3.5 py-2">
            <Ionicons name={pill.icon} size={16} color={Palette.forest} />
            <Txt variant="label">{pill.label}</Txt>
          </View>
        ) : null}
        <Txt variant="display" accessibilityRole="header">
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="subtitle" className="text-muted">
            {subtitle}
          </Txt>
        ) : null}
      </View>
      <Image source={turtle} className="w-28 h-17.5" contentFit="contain" accessibilityIgnoresInvertColors />
    </View>
  );
}

/** Header for pushed screens: a round back button, then the title. */
export function BackHeader({ title, subtitle, onBack, right }: { title: string; subtitle?: string; onBack: () => void; right?: ReactNode }) {
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between">
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
          className="w-11 h-11 rounded-full bg-sage items-center justify-center">
          <Ionicons name={Glyphs.back} size={22} color={Palette.pine} />
        </Pressable>
        {right}
      </View>
      <View className="gap-1">
        <Txt variant="display" accessibilityRole="header">
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="subtitle" className="text-muted">
            {subtitle}
          </Txt>
        ) : null}
      </View>
    </View>
  );
}
