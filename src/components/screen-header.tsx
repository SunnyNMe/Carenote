import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Glyphs, Palette } from '@/constants/theme';

/** Header for pushed screens: a large "Back" button, then the title. */
export function BackHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between gap-3">
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
          className="min-h-12 rounded-full bg-coral-soft flex-row items-center gap-1 pl-3 pr-5">
          <Ionicons name={Glyphs.back} size={24} color={Palette.ink} />
          <Txt variant="label">Back</Txt>
        </Pressable>
        {right}
      </View>
      <View className="gap-1">
        <Txt variant="display" accessibilityRole="header">
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="body" className="text-muted">
            {subtitle}
          </Txt>
        ) : null}
      </View>
    </View>
  );
}

/** Header for the tabs: a big title and an optional line under it. */
export function TabHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <View className="flex-row items-end gap-3">
      <View className="flex-1 gap-1">
        <Txt variant="display" accessibilityRole="header">
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="body" className="text-muted">
            {subtitle}
          </Txt>
        ) : null}
      </View>
      {right}
    </View>
  );
}
