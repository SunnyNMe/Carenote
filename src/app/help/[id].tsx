import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { Image } from '@/components/image';
import { KeyboardScroll } from '@/components/keyboard-scroll';
import { Pressable } from '@/components/pressable';
import { SafetyNote } from '@/components/safety-note';
import { BackHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useGymStore } from '@/features/gym/store/gym-store';
import { pickPhoto, takePhoto } from '@/features/gym/utils/photos';
import { confirmDelete } from '@/lib/confirm';

const PLACEHOLDER = 'Add your gym’s instructions here';

export default function HelpScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const machine = useGymStore((s) => s.machines.find((m) => m.id === id));
  const { updateHelpStep, addHelpStep, removeHelpStep } = useGymStore.getState();
  const [editing, setEditing] = useState(false);

  if (!machine) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6">
        <BackHeader title="Machine removed" />
      </View>
    );
  }

  const photoFor = async (stepID: string, from: 'library' | 'camera') => {
    const uri = from === 'library' ? await pickPhoto([4, 3]) : await takePhoto([4, 3]);
    if (uri) updateHelpStep(machine.id, stepID, { photo: uri });
  };

  return (
    <KeyboardScroll className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6" bottomOffset={24}>
      <BackHeader
        title="How to use"
        subtitle={machine.name}
        right={
          <Pressable
            onPress={() => setEditing(!editing)}
            accessibilityRole="button"
            accessibilityLabel={editing ? 'Finish editing' : 'Edit the steps'}
            className="min-h-12 rounded-full bg-coral flex-row items-center gap-2 px-4">
            <Ionicons name={editing ? 'checkmark' : 'create-outline'} size={22} color={Palette.white} />
            <Txt variant="label" style={{ color: Palette.white }}>
              {editing ? 'Done' : 'Edit'}
            </Txt>
          </Pressable>
        }
      />

      <SafetyNote />

      {machine.help.map((step, i) => (
        <Card
          key={step.id}
          media={
            step.photo ? (
              <Image source={{ uri: step.photo }} className="w-full aspect-[4/3]" contentFit="cover" accessibilityLabel={`Photo for step ${i + 1}`} />
            ) : (
              <View className="w-full h-36 bg-coral-soft items-center justify-center gap-1">
                <Ionicons name="image-outline" size={36} color={Palette.coral} />
                <Txt variant="meta" className="text-muted">
                  Photo space
                </Txt>
              </View>
            )
          }>
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 rounded-full bg-sun items-center justify-center">
              <Txt variant="heading">{String(i + 1)}</Txt>
            </View>
            <Txt variant="label" className="text-muted">
              Step {i + 1}
            </Txt>
          </View>
          {editing ? (
            <View className="gap-3">
              <Field
                value={step.text}
                onChangeText={(text) => updateHelpStep(machine.id, step.id, { text })}
                placeholder={PLACEHOLDER}
                accessibilityLabel={`Step ${i + 1} instructions`}
                multiline
                maxLength={140}
              />
              <View className="flex-row gap-3">
                <BigButton label="Photo" icon="camera" tone="soft" className="flex-1" onPress={() => photoFor(step.id, 'camera')} />
                <BigButton label="Choose" icon="images" tone="soft" className="flex-1" onPress={() => photoFor(step.id, 'library')} />
              </View>
              {machine.help.length > 1 ? (
                <BigButton
                  label="Remove step"
                  icon="trash-outline"
                  tone="danger"
                  onPress={() => confirmDelete({ title: `Remove step ${i + 1}?`, confirmLabel: 'Remove step', onConfirm: () => removeHelpStep(machine.id, step.id) })}
                />
              ) : null}
            </View>
          ) : (
            <Txt variant="body" className={step.text ? undefined : 'text-muted'}>
              {step.text || PLACEHOLDER}
            </Txt>
          )}
        </Card>
      ))}

      {editing ? (machine.help.length < 4 ?<BigButton label="Add a step" icon="add-circle" tone="plain" onPress={() => addHelpStep(machine.id)} /> : null) : null}
      {editing ? null : <BigButton label="Edit the steps" icon="create-outline" tone="soft" onPress={() => setEditing(true)} />}
    </KeyboardScroll>
  );
}
