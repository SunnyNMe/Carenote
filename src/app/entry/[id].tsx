import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Card } from '@/components/card';
import { BackHeader } from '@/components/screen-header';
import { Stepper } from '@/components/stepper';
import { useGymStore } from '@/features/gym/store/gym-store';
import { formatDayLong } from '@/features/gym/utils/dates';
import { convertWeight, isLoggable, unitLabel, weightStep } from '@/features/gym/utils/format';
import { confirmDelete } from '@/lib/confirm';
import { successHaptic } from '@/lib/feedback';

export default function EntryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const entry = useGymStore((s) => s.entries.find((e) => e.id === id));
  const machine = useGymStore((s) => s.machines.find((m) => m.id === entry?.machineID));
  const unit = useGymStore((s) => s.settings.unit);
  const updateEntry = useGymStore((s) => s.updateEntry);
  const deleteEntry = useGymStore((s) => s.deleteEntry);

  const [minutes, setMinutes] = useState(entry?.minutes ?? 0);
  const [laps, setLaps] = useState(entry?.laps ?? 0);
  const [weight, setWeight] = useState(entry ? convertWeight(entry.weight ?? 0, entry.unit ?? unit, unit) : 0);
  const [reps, setReps] = useState(entry?.reps ?? 0);
  const [sets, setSets] = useState(entry?.sets ?? 0);

  if (!entry || !machine) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6">
        <BackHeader title="Workout removed" />
      </View>
    );
  }

  const values = machine.kind === 'minutes' ? { minutes } : machine.kind === 'laps' ? { laps } : { weight, unit, reps, sets };
  const canSave = isLoggable(values, machine.kind);

  const save = () => {
    updateEntry(entry.id, values);
    successHaptic();
    router.back();
  };

  const remove = () =>
    confirmDelete({
      title: 'Delete this workout?',
      message: 'If it was the only workout that day, the stamp for that day goes too.',
      confirmLabel: 'Delete workout',
      onConfirm: () => {
        router.back();
        deleteEntry(entry.id);
      },
    });

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6">
      <BackHeader title={machine.name} subtitle={formatDayLong(entry.day)} />
      <Card>
        <View className="gap-6 py-2">
          {machine.kind === 'minutes' ? <Stepper label="Minutes" value={minutes} unit="minutes" max={300} onChange={setMinutes} /> : null}
          {machine.kind === 'laps' ? <Stepper label="Laps" value={laps} unit="laps" max={500} onChange={setLaps} /> : null}
          {machine.kind === 'weight' ? (
            <View className="gap-6">
              <Stepper label="Weight" value={weight} unit={unitLabel(unit)} spokenUnit={unit === 'kg' ? 'kilograms' : 'pounds'} step={weightStep(unit)} max={1000} onChange={setWeight} />
              <Stepper label="Reps" value={reps} unit="reps" max={100} onChange={setReps} />
              <Stepper label="Sets" value={sets} unit="sets" max={20} onChange={setSets} />
            </View>
          ) : null}
        </View>
      </Card>
      <BigButton label="Save changes" icon="checkmark-circle" size="xl" disabled={!canSave} onPress={save} />
      <BigButton label="Delete workout" icon="trash-outline" tone="danger" onPress={remove} accessibilityHint="Asks before deleting" />
    </ScrollView>
  );
}
