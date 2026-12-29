import { router } from 'expo-router';
import { useState } from 'react';

import { useGymStore } from '@/features/gym/store/gym-store';
import type { EntryValues, Machine } from '@/features/gym/types/gym';
import { isLoggable, valuesOf } from '@/features/gym/utils/format';
import { lastEntryFor } from '@/features/gym/utils/queries';
import { useNow } from '@/hooks/use-now';

/** Minutes from a stopped or running timer: rounded, and at least 1 once it has run 10 seconds. */
function timerMinutes(ms: number): number {
  if (ms < 10_000) return 0;
  return Math.max(1, Math.round(ms / 60_000));
}

export function useLogScreen(machine: Machine | undefined) {
  const id = machine?.id ?? '';
  const entries = useGymStore((s) => s.entries);
  const timer = useGymStore((s) => s.timer);
  const unit = useGymStore((s) => s.settings.unit);
  const laps = useGymStore((s) => s.lapDrafts[id] ?? 0);
  const { logEntry, startTimer, stopTimer, setLapDraft } = useGymStore.getState();

  const [minutes, setMinutes] = useState(0);
  const [weight, setWeight] = useState(0);
  const [reps, setReps] = useState(0);
  const [sets, setSets] = useState(0);

  const running = !!machine && timer?.machineID === machine.id;
  const otherRunning = !!timer && !running;
  const now = useNow(running, 250);
  const elapsedMS = running && timer ? Math.max(0, now - timer.startedAt) : 0;
  const last = machine ? lastEntryFor(entries, machine.id) : undefined;

  const current = (): EntryValues => {
    if (!machine) return {};
    if (machine.kind === 'minutes') return { minutes: running ? Math.max(minutes, timerMinutes(Date.now() - (timer?.startedAt ?? Date.now()))) : minutes };
    if (machine.kind === 'laps') return { laps };
    return { weight, unit, reps, sets };
  };

  const finish = (values: EntryValues) => {
    if (!machine) return;
    const result = logEntry(machine.id, values);
    router.replace({
      pathname: '/celebrate',
      params: { entryID: result.entryID, newStamp: result.newStamp ? '1' : '0', cardComplete: result.cardComplete ? '1' : '0' },
    });
  };

  const toggleTimer = () => {
    if (!machine) return;
    if (!running) {
      startTimer(machine.id);
      return;
    }
    setMinutes(Math.max(minutes, timerMinutes(Date.now() - (timer?.startedAt ?? Date.now()))));
    stopTimer();
  };

  const sameAsLast = () => {
    if (!last) return;
    finish({ ...valuesOf(last), unit: last.unit ?? unit });
  };

  return {
    unit,
    last,
    running,
    otherRunning,
    elapsedMS,
    minutes,
    setMinutes,
    laps,
    addLap: () => setLapDraft(id, laps + 1),
    undoLap: () => setLapDraft(id, laps - 1),
    weight,
    setWeight,
    reps,
    setReps,
    sets,
    setSets,
    toggleTimer,
    sameAsLast,
    canFinish: machine ? isLoggable(current(), machine.kind) : false,
    done: () => finish(current()),
  };
}
