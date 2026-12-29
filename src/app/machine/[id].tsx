import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { Image } from '@/components/image';
import { KeyboardScroll } from '@/components/keyboard-scroll';
import { BackHeader } from '@/components/screen-header';
import { Segmented } from '@/components/segmented';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useGymStore } from '@/features/gym/store/gym-store';
import type { MachineKind } from '@/features/gym/types/gym';
import { machinePhoto, pickPhoto, takePhoto } from '@/features/gym/utils/photos';
import { KIND_ICON } from '@/features/gym/utils/queries';
import { confirmDelete } from '@/lib/confirm';

const KINDS: MachineKind[] = ['minutes', 'laps', 'weight'];

export default function MachineEditScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const machine = useGymStore((s) => s.machines.find((m) => m.id === id));
  const hasEntries = useGymStore((s) => s.entries.some((e) => e.machineID === id));
  const { updateMachine, deleteMachine } = useGymStore.getState();

  if (!machine) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6">
        <BackHeader title="Machine removed" />
      </View>
    );
  }

  const photo = machinePhoto(machine);

  const choose = async (from: 'library' | 'camera') => {
    const uri = from === 'library' ? await pickPhoto() : await takePhoto();
    if (uri) updateMachine(machine.id, { photo: uri });
  };

  const remove = () =>
    confirmDelete({
      title: `Delete ${machine.name}?`,
      message: 'This also deletes every workout logged on it, and any stamps that only came from it.',
      confirmLabel: 'Delete machine',
      onConfirm: () => {
        router.back();
        deleteMachine(machine.id);
      },
    });

  return (
    <KeyboardScroll className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6" bottomOffset={24}>
      <BackHeader title="Edit machine" />

      <Card>
        <Field label="Name" value={machine.name} onChangeText={(name) => updateMachine(machine.id, { name })} placeholder="Machine name" maxLength={40} returnKeyType="done" />
      </Card>

      <Card>
        <Txt variant="heading">Picture</Txt>
        <View className="h-44 rounded-2xl bg-coral-soft items-center justify-center overflow-hidden">
          {photo ? (
            <Image source={photo} className="w-full h-44" contentFit="cover" accessibilityLabel={`Picture of ${machine.name}`} />
          ) : (
            <Ionicons name={KIND_ICON[machine.kind]} size={64} color={Palette.coral} />
          )}
        </View>
        <View className="flex-row gap-3">
          <BigButton label="Take photo" icon="camera" tone="soft" className="flex-1" onPress={() => choose('camera')} />
          <BigButton label="Choose" icon="images" tone="soft" className="flex-1" onPress={() => choose('library')} />
        </View>
        {machine.photo ? (
          <BigButton
            label={machine.builtInPhoto ? 'Use the original picture' : 'Remove my photo'}
            icon="refresh"
            tone="plain"
            onPress={() => updateMachine(machine.id, { photo: undefined })}
          />
        ) : null}
      </Card>

      {machine.custom ? (
        <Card>
          <Txt variant="heading">What do you count?</Txt>
          {hasEntries ? (
            <Txt variant="meta" className="text-muted">
              This is fixed now that you have workouts on it.
            </Txt>
          ) : (
            <Segmented values={KINDS} labels={['Minutes', 'Laps', 'Weight']} value={machine.kind} onChange={(kind) => updateMachine(machine.id, { kind })} />
          )}
        </Card>
      ) : null}

      <BigButton label="How to use: edit the steps" icon="book-outline" tone="sun" onPress={() => router.push({ pathname: '/help/[id]', params: { id: machine.id } })} />
      <BigButton label={machine.hidden ? 'Show on Today' : 'Hide from Today'} icon={machine.hidden ? 'eye-outline' : 'eye-off-outline'} tone="plain" onPress={() => updateMachine(machine.id, { hidden: !machine.hidden })} />
      {machine.custom ? <BigButton label="Delete machine" icon="trash-outline" tone="danger" onPress={remove} accessibilityHint="Asks before deleting" /> : null}
    </KeyboardScroll>
  );
}
