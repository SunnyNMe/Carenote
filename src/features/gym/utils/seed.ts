import type { HelpStep, Machine, MachineKind, Settings } from '@/features/gym/types/gym';
import { newID } from '@/features/gym/utils/ids';

export function blankHelp(count = 3): HelpStep[] {
  return Array.from({ length: count }, () => ({ id: newID(), text: '' }));
}

export function starterMachines(): Machine[] {
  const make = (id: string, name: string, kind: MachineKind, builtInPhoto: Machine['builtInPhoto']): Machine => ({
    id,
    name,
    kind,
    builtInPhoto,
    hidden: false,
    custom: false,
    help: blankHelp(),
  });
  return [
    make('treadmill', 'Treadmill', 'minutes', 'treadmill'),
    make('bike', 'Exercise bike', 'minutes', 'bike'),
    make('track', 'Walking track', 'laps', 'track'),
    make('legpress', 'Leg press', 'weight', 'legpress'),
    make('chestpress', 'Chest press', 'weight', 'chestpress'),
  ];
}

export const DEFAULT_SETTINGS: Settings = {
  unit: 'lb',
  sound: true,
  vibration: true,
  textSize: 'normal',
  reward: '',
};

export const CARD_SIZE = 10;
