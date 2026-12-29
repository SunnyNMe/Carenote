import type { Entry, MachineKind } from '@/features/gym/types/gym';

export function lastEntryFor(entries: Entry[], machineID: string): Entry | undefined {
  let last: Entry | undefined;
  for (const e of entries) {
    if (e.machineID !== machineID) continue;
    if (!last || e.createdAt > last.createdAt) last = e;
  }
  return last;
}

export function entriesOn(entries: Entry[], day: string): Entry[] {
  return entries.filter((e) => e.day === day).sort((a, b) => a.createdAt - b.createdAt);
}

export const KIND_ICON: Record<MachineKind, 'timer-outline' | 'repeat' | 'barbell-outline'> = {
  minutes: 'timer-outline',
  laps: 'repeat',
  weight: 'barbell-outline',
};
