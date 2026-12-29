import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Image } from '@/components/image';
import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette, Shadow } from '@/constants/theme';
import type { Entry, Machine, RunningTimer, WeightUnit } from '@/features/gym/types/gym';
import { formatClock } from '@/features/gym/utils/dates';
import { KIND_LABEL, summarize } from '@/features/gym/utils/format';
import { machinePhoto } from '@/features/gym/utils/photos';
import { KIND_ICON } from '@/features/gym/utils/queries';
import { useNow } from '@/hooks/use-now';

interface MachineCardProps {
  machine: Machine;
  last?: Entry;
  doneToday: boolean;
  timer: RunningTimer | null;
  unit: WeightUnit;
  onPress: () => void;
}

export function MachineCard({ machine, last, doneToday, timer, unit, onPress }: MachineCardProps) {
  const running = timer?.machineID === machine.id;
  const now = useNow(running, 1000);
  const photo = machinePhoto(machine);
  const lastText = last ? `Last time: ${summarize(last, machine.kind, unit)}` : 'First time: starts at zero';
  const status = running ? `Timer running, ${formatClock((now - (timer?.startedAt ?? now)) / 1000)}` : doneToday ? 'Done today' : '';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${machine.name}. ${KIND_LABEL[machine.kind]}. ${lastText}. ${status}`}
      accessibilityHint="Opens the log for this machine"
      className="rounded-3xl bg-card overflow-hidden"
      style={{ boxShadow: Shadow.card }}>
      <View className="h-44 bg-coral-soft items-center justify-center">
        {photo ? (
          <Image source={photo} className="absolute inset-0" contentFit="cover" accessibilityIgnoresInvertColors />
        ) : (
          <Ionicons name={KIND_ICON[machine.kind]} size={64} color={Palette.coral} />
        )}
        {status ? (
          <View className="absolute top-3 left-3 flex-row items-center gap-1.5 rounded-full bg-card px-3 py-1.5">
            <Ionicons name={running ? 'timer' : 'checkmark-circle'} size={20} color={running ? Palette.coral : Palette.sunDeep} />
            <Txt variant="label">{status}</Txt>
          </View>
        ) : null}
      </View>
      <View className="p-4 gap-1.5">
        <View className="flex-row items-center gap-3">
          <Txt variant="title" className="flex-1" numberOfLines={2}>
            {machine.name}
          </Txt>
          <View className="flex-row items-center gap-1.5 rounded-full bg-coral-soft px-3 py-1.5">
            <Ionicons name={KIND_ICON[machine.kind]} size={18} color={Palette.ink} />
            <Txt variant="label">{KIND_LABEL[machine.kind]}</Txt>
          </View>
        </View>
        <Txt variant="meta" className="text-muted">
          {lastText}
        </Txt>
      </View>
    </Pressable>
  );
}
