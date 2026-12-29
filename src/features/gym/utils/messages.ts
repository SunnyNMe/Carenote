import type { EntryValues, MachineKind } from '@/features/gym/types/gym';
import { plural } from '@/features/gym/utils/format';

const MINUTES = [
  '{n} minutes! Nicely done.',
  '{n} minutes in the bag. You showed up!',
  '{n} minutes of moving. Your heart says thanks.',
  'That’s {n} minutes well spent.',
  '{n} minutes! Look at you go.',
  'Done and dusted: {n} minutes.',
];

const LAPS = [
  '{n} laps! Your legs say thank you.',
  '{n} laps around. What a walk!',
  '{n} laps! Every step counts.',
  'Around and around: {n} laps done.',
  '{n} laps. You made that track yours.',
];

const LAP_ONE = ['One lap! A great start.', 'One lap done. Every step counts.'];

const WEIGHT = [
  '{sets} done. Strong work!',
  '{sets} finished. Nice and steady.',
  '{reps}, {sets}. You did it!',
  'Done! Your muscles had a good day.',
  'That’s {sets} in the book. Well done.',
];

const CARD_FULL = [
  'Your card is full! Time for your reward.',
  'Ten gym days! You earned this.',
];

let last = '';

function pick(list: string[]): string {
  const options = list.length > 1 ? list.filter((m) => m !== last) : list;
  const message = options[Math.floor(Math.random() * options.length)] ?? list[0];
  last = message;
  return message;
}

export function celebrationMessage(kind: MachineKind, values: EntryValues): string {
  if (kind === 'laps' && values.laps === 1) return pick(LAP_ONE);
  const list = kind === 'minutes' ? MINUTES : kind === 'laps' ? LAPS : WEIGHT;
  return pick(list)
    .replace('{n}', String(kind === 'minutes' ? values.minutes ?? 0 : values.laps ?? 0))
    .replace('{reps}', plural(values.reps ?? 0, 'rep'))
    .replace('{sets}', plural(values.sets ?? 0, 'set'));
}

export function cardFullMessage(): string {
  return pick(CARD_FULL);
}
