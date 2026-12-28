import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Image } from '@/components/image';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { photoSource } from '@/features/care/utils/photos';
import { cn } from '@/lib/cn';

export type IconName = ComponentProps<typeof Ionicons>['name'];

/** The dark forest disc that heads a hero or settings card. */
export function IconDisc({ icon, size = 'md' }: { icon: IconName; size?: 'sm' | 'md' }) {
  return (
    <View className={cn('rounded-full bg-accent items-center justify-center', size === 'md' ? 'w-12 h-12' : 'w-10 h-10')}>
      <Ionicons name={icon} size={size === 'md' ? 24 : 20} color={Palette.white} />
    </View>
  );
}

/** A small pale chip: icon + count, as on the hero and history cards. */
export function InfoChip({ icon, label }: { icon: IconName; label: string }) {
  return (
    <View className="flex-row items-center gap-1.5 bg-background rounded-full px-3 py-1.5">
      <Ionicons name={icon} size={14} color={Palette.pine} />
      <Txt variant="tiny">{label}</Txt>
    </View>
  );
}

export function Avatar({ uri, name, size = 'md' }: { uri?: string; name: string; size?: 'sm' | 'md' | 'lg' }) {
  const source = photoSource(uri);
  const dims = size === 'lg' ? 'w-20 h-20' : size === 'md' ? 'w-14 h-14' : 'w-10 h-10';
  if (source) {
    return <Image source={source} className={cn(dims, 'rounded-full bg-moss')} contentFit="cover" accessibilityIgnoresInvertColors />;
  }
  return (
    <View className={cn(dims, 'rounded-full bg-moss items-center justify-center')}>
      <Txt variant={size === 'lg' ? 'display' : 'title'} className="text-accent">
        {(name.trim()[0] ?? '?').toUpperCase()}
      </Txt>
    </View>
  );
}

/** Progress of the four essentials on the sheet, as the small "4/4" pill in the design. */
export function EssentialsMeter({ done, total }: { done: number; total: number }) {
  return (
    <View
      className="bg-background rounded-full px-3 py-1.5 gap-1 w-20"
      accessible
      accessibilityLabel={`${done} of ${total} essentials filled in`}>
      <Txt variant="tiny">
        {done}/{total}
      </Txt>
      <View className="h-1.5 rounded-full bg-moss overflow-hidden">
        <View className="h-1.5 rounded-full bg-accent" style={{ width: `${(done / total) * 100}%` }} />
      </View>
    </View>
  );
}

export function Badge({ label, dot }: { label: string; dot?: boolean }) {
  return (
    <View className="flex-row items-center gap-1.5 bg-moss rounded-full px-3 py-1">
      {dot ? <View className="w-2 h-2 rounded-full bg-accent" /> : null}
      <Txt variant="tiny">{label}</Txt>
    </View>
  );
}
