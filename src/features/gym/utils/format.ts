import type { Entry, EntryValues, MachineKind, WeightUnit } from '@/features/gym/types/gym';

const LB_PER_KG = 2.20462;

export function plural(n: number, word: string): string {
  return `${n} ${n === 1 ? word : `${word}s`}`;
}

export function convertWeight(weight: number, from: WeightUnit, to: WeightUnit): number {
  if (from === to) return weight;
  const raw = from === 'kg' ? weight * LB_PER_KG : weight / LB_PER_KG;
  const step = to === 'kg' ? 0.5 : 1;
  return Math.round(raw / step) * step;
}

export function weightStep(unit: WeightUnit): number {
  return unit === 'kg' ? 2.5 : 5;
}

export function formatNumber(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

export function unitLabel(unit: WeightUnit): string {
  return unit === 'kg' ? 'kg' : 'lb';
}

/** The entry's weight in the unit the user has chosen now. */
export function displayWeight(entry: EntryValues, unit: WeightUnit): number {
  return convertWeight(entry.weight ?? 0, entry.unit ?? unit, unit);
}

export function summarize(entry: EntryValues, kind: MachineKind, unit: WeightUnit): string {
  if (kind === 'minutes') return `${entry.minutes ?? 0} min`;
  if (kind === 'laps') return `${entry.laps ?? 0} ${entry.laps === 1 ? 'lap' : 'laps'}`;
  return `${formatNumber(displayWeight(entry, unit))} ${unitLabel(unit)} · ${plural(entry.reps ?? 0, 'rep')} · ${plural(entry.sets ?? 0, 'set')}`;
}

/** Words for a screen reader, without the "·" shorthand. */
export function summarizeSpoken(entry: EntryValues, kind: MachineKind, unit: WeightUnit): string {
  if (kind === 'minutes') return `${entry.minutes ?? 0} minutes`;
  if (kind === 'laps') return `${entry.laps ?? 0} laps`;
  const u = unit === 'kg' ? 'kilograms' : 'pounds';
  return `${formatNumber(displayWeight(entry, unit))} ${u}, ${plural(entry.reps ?? 0, 'rep')}, ${plural(entry.sets ?? 0, 'set')}`;
}

export function isLoggable(values: EntryValues, kind: MachineKind): boolean {
  if (kind === 'minutes') return (values.minutes ?? 0) > 0;
  if (kind === 'laps') return (values.laps ?? 0) > 0;
  return (values.reps ?? 0) > 0 && (values.sets ?? 0) > 0;
}

export function valuesOf(entry: Entry): EntryValues {
  return { minutes: entry.minutes, laps: entry.laps, weight: entry.weight, unit: entry.unit, reps: entry.reps, sets: entry.sets };
}

export const KIND_LABEL: Record<MachineKind, string> = { minutes: 'Minutes', laps: 'Laps', weight: 'Weight' };
