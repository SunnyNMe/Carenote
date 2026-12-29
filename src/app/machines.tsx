import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { BigButton, type IconName } from '@/components/big-button';
import { Image } from '@/components/image';
import { Pressable } from '@/components/pressable';
import { BackHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { Palette, Shadow } from '@/constants/theme';
import { useGymStore } from '@/features/gym/store/gym-store';
import type { MachineKind } from '@/features/gym/types/gym';
import { KIND_LABEL } from '@/features/gym/utils/format';
import { machinePhoto } from '@/features/gym/utils/photos';
import { KIND_ICON } from '@/features/gym/utils/queries';
import { reflow } from '@/lib/motion';

const KINDS: MachineKind[] = ['minutes', 'laps', 'weight'];

export default function MachinesScreen() {
  const machines = useGymStore((s) => s.machines);
  const { moveMachine, updateMachine, addMachine } = useGymStore.getState();

  const add = (kind: MachineKind) => {
    const id = addMachine(kind);
    router.push({ pathname: '/machine/[id]', params: { id } });
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6">
      <BackHeader title="Your machines" subtitle="Rename, reorder, hide or add your own." />

      <View className="gap-3">
        {machines.map((m, i) => {
          const photo = machinePhoto(m);
          return (
            <Animated.View key={m.id} layout={reflow} className="rounded-3xl bg-card p-3 gap-3" style={{ boxShadow: Shadow.card, opacity: m.hidden ? 0.6 : 1 }}>
              <Pressable
                onPress={() => router.push({ pathname: '/machine/[id]', params: { id: m.id } })}
                accessibilityRole="button"
                accessibilityLabel={`Edit ${m.name}${m.hidden ? ', hidden' : ''}`}
                className="flex-row items-center gap-3">
                <View className="w-20 h-16 rounded-xl bg-coral-soft items-center justify-center overflow-hidden">
                  {photo ? (
                    <Image source={photo} className="w-20 h-16" contentFit="cover" />
                  ) : (
                    <Ionicons name={KIND_ICON[m.kind]} size={30} color={Palette.coral} />
                  )}
                </View>
                <View className="flex-1 gap-0.5">
                  <Txt variant="heading" numberOfLines={2}>
                    {m.name}
                  </Txt>
                  <Txt variant="meta" className="text-muted">
                    {KIND_LABEL[m.kind]}
                    {m.hidden ? ' · Hidden' : ''}
                  </Txt>
                </View>
                <Ionicons name="create-outline" size={24} color={Palette.ink} />
              </Pressable>
              <View className="flex-row gap-2">
                <SmallAction icon="arrow-up" label="Up" spoken={`Move ${m.name} up`} disabled={i === 0} onPress={() => moveMachine(m.id, -1)} />
                <SmallAction icon="arrow-down" label="Down" spoken={`Move ${m.name} down`} disabled={i === machines.length - 1} onPress={() => moveMachine(m.id, 1)} />
                <SmallAction
                  icon={m.hidden ? 'eye-outline' : 'eye-off-outline'}
                  label={m.hidden ? 'Show' : 'Hide'}
                  spoken={`${m.hidden ? 'Show' : 'Hide'} ${m.name}`}
                  onPress={() => updateMachine(m.id, { hidden: !m.hidden })}
                />
              </View>
            </Animated.View>
          );
        })}
      </View>

      <View className="gap-3">
        <Txt variant="heading" accessibilityRole="header">
          Add a machine
        </Txt>
        <Txt variant="body" className="text-muted">
          What do you count on it?
        </Txt>
        {KINDS.map((k) => (
          <BigButton key={k} label={`Add one with ${KIND_LABEL[k].toLowerCase()}`} icon={KIND_ICON[k]} tone="soft" onPress={() => add(k)} />
        ))}
      </View>
    </ScrollView>
  );
}

function SmallAction({ icon, label, spoken, disabled, onPress }: { icon: IconName; label: string; spoken: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      isDisabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={spoken}
      accessibilityState={{ disabled: !!disabled }}
      className={`flex-1 min-h-12 rounded-2xl bg-coral-soft flex-row items-center justify-center gap-1.5 ${disabled ? 'opacity-40' : ''}`}>
      <Ionicons name={icon} size={20} color={Palette.ink} />
      <Txt variant="label">{label}</Txt>
    </Pressable>
  );
}
