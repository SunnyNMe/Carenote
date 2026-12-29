import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Card } from '@/components/card';
import { Image } from '@/components/image';
import { Pressable } from '@/components/pressable';
import { BackHeader } from '@/components/screen-header';
import { Stepper } from '@/components/stepper';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useLogScreen } from '@/features/gym/hooks/use-log-screen';
import { useGymStore } from '@/features/gym/store/gym-store';
import { formatClock } from '@/features/gym/utils/dates';
import { KIND_LABEL, formatNumber, summarize, summarizeSpoken, unitLabel, weightStep } from '@/features/gym/utils/format';
import { machinePhoto } from '@/features/gym/utils/photos';

export default function LogScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const machine = useGymStore((s) => s.machines.find((m) => m.id === id));
  const log = useLogScreen(machine);

  if (!machine) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6">
        <BackHeader title="Machine not found" subtitle="It may have been removed." />
      </View>
    );
  }

  const photo = machinePhoto(machine);
  const u = unitLabel(log.unit);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-5">
      <BackHeader
        title={machine.name}
        subtitle={KIND_LABEL[machine.kind]}
        right={
          <Pressable
            onPress={() => router.push({ pathname: '/help/[id]', params: { id: machine.id } })}
            accessibilityRole="button"
            accessibilityLabel="How to use this machine"
            className="min-h-12 rounded-full bg-sun-soft flex-row items-center gap-2 px-4">
            <Ionicons name="book-outline" size={22} color={Palette.ink} />
            <Txt variant="label">How to use</Txt>
          </Pressable>
        }
      />

      {photo ? (
        <Image source={photo} className="w-full h-40 rounded-3xl" contentFit="cover" accessibilityIgnoresInvertColors />
      ) : null}

      {log.last ? (
        <View className="rounded-3xl bg-sun-soft p-4 gap-3">
          <View className="gap-0.5" accessible accessibilityLabel={`Last time: ${summarizeSpoken(log.last, machine.kind, log.unit)}`}>
            <Txt variant="label" className="text-muted">
              Last time
            </Txt>
            <Txt variant="title">{summarize(log.last, machine.kind, log.unit)}</Txt>
          </View>
          <BigButton
            label="Same as last time"
            icon="refresh"
            tone="sun"
            onPress={log.sameAsLast}
            accessibilityHint="Logs the same numbers right away and gives you your stamp"
          />
        </View>
      ) : (
        <Card>
          <Txt variant="heading">First time on this one</Txt>
          <Txt variant="body" className="text-muted">
            Everything starts at zero. Next time, your numbers will be waiting here.
          </Txt>
        </Card>
      )}

      {machine.kind === 'minutes' ? (
        <View className="gap-5">
          <View className="items-center gap-3 rounded-3xl bg-card p-5" accessible accessibilityLabel={log.running ? `Timer running: ${formatClock(log.elapsedMS / 1000)}` : 'Timer stopped'}>
            <Txt variant="huge" style={{ color: log.running ? Palette.coral : Palette.ink, fontVariant: ['tabular-nums'] }}>
              {formatClock(log.elapsedMS / 1000)}
            </Txt>
            <BigButton
              label={log.running ? 'Stop timer' : 'Start timer'}
              icon={log.running ? 'stop-circle' : 'play-circle'}
              tone={log.running ? 'soft' : 'coral'}
              size="xl"
              className="self-stretch"
              onPress={log.toggleTimer}
              accessibilityHint={log.running ? 'Stops the timer and fills in the minutes' : 'Keeps counting even if your phone locks'}
            />
            {log.otherRunning ? (
              <Txt variant="meta" className="text-muted text-center">
                Starting here stops the timer on your other machine.
              </Txt>
            ) : null}
          </View>
          <Card>
            <Stepper label="Or set the minutes" value={log.minutes} unit="minutes" step={1} max={300} onChange={log.setMinutes} />
          </Card>
        </View>
      ) : null}

      {machine.kind === 'laps' ? (
        <View className="items-center gap-4 rounded-3xl bg-card p-5">
          <View className="items-center" accessible accessibilityLabel={`${log.laps} ${log.laps === 1 ? 'lap' : 'laps'} so far`} accessibilityLiveRegion="polite">
            <Txt variant="huge" style={{ fontVariant: ['tabular-nums'] }}>
              {log.laps}
            </Txt>
            <Txt variant="heading" className="text-muted">
              {log.laps === 1 ? 'lap' : 'laps'}
            </Txt>
          </View>
          <Pressable
            onPress={log.addLap}
            accessibilityRole="button"
            accessibilityLabel="Add one lap"
            className="self-stretch min-h-40 rounded-3xl bg-coral items-center justify-center flex-row gap-3">
            <Ionicons name="add-circle" size={48} color={Palette.white} />
            <Txt variant="number" style={{ color: Palette.white }}>
              +1 lap
            </Txt>
          </Pressable>
          <BigButton label="Undo" icon="arrow-undo" tone="plain" className="self-stretch" disabled={log.laps === 0} onPress={log.undoLap} accessibilityHint="Takes one lap away" />
        </View>
      ) : null}

      {machine.kind === 'weight' ? (
        <Card>
          <View className="gap-6 py-2">
            <Stepper label="Weight" value={log.weight} unit={u} spokenUnit={log.unit === 'kg' ? 'kilograms' : 'pounds'} step={weightStep(log.unit)} max={1000} onChange={log.setWeight} />
            <Stepper label="Reps" value={log.reps} unit="reps" step={1} max={100} onChange={log.setReps} />
            <Stepper label="Sets" value={log.sets} unit="sets" step={1} max={20} onChange={log.setSets} />
          </View>
        </Card>
      ) : null}

      <BigButton
        label="Done"
        icon="checkmark-circle"
        size="xl"
        disabled={!log.canFinish}
        onPress={log.done}
        accessibilityHint={log.canFinish ? 'Saves this workout and gives you your stamp' : doneHint(machine.kind, log.weight)}
      />
      {!log.canFinish ? (
        <Txt variant="meta" className="text-muted text-center">
          {doneHint(machine.kind, log.weight)}
        </Txt>
      ) : null}
    </ScrollView>
  );
}

function doneHint(kind: 'minutes' | 'laps' | 'weight', weight: number): string {
  if (kind === 'minutes') return 'Start the timer or set the minutes first.';
  if (kind === 'laps') return 'Tap “+1 lap” after each lap.';
  return weight > 0 ? `Add your reps and sets at ${formatNumber(weight)}.` : 'Add your reps and sets first.';
}
