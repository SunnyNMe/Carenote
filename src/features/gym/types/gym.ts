export type MachineKind = 'minutes' | 'laps' | 'weight';

export type BuiltInPhoto = 'treadmill' | 'bike' | 'track' | 'legpress' | 'chestpress';

export type WeightUnit = 'lb' | 'kg';

export type TextSize = 'normal' | 'large' | 'xlarge';

export interface HelpStep {
  id: string;
  text: string;
  photo?: string;
}

export interface Machine {
  id: string;
  name: string;
  kind: MachineKind;
  /** A bundled photo, used when the user has not picked their own. */
  builtInPhoto?: BuiltInPhoto;
  /** The user's own photo, copied into the app's private folder. */
  photo?: string;
  hidden: boolean;
  custom: boolean;
  help: HelpStep[];
}

export interface Entry {
  id: string;
  machineID: string;
  /** Local calendar day, YYYY-MM-DD. */
  day: string;
  createdAt: number;
  minutes?: number;
  laps?: number;
  /** Stored in `unit`, converted for display. */
  weight?: number;
  unit?: WeightUnit;
  reps?: number;
  sets?: number;
}

export interface EntryValues {
  minutes?: number;
  laps?: number;
  weight?: number;
  unit?: WeightUnit;
  reps?: number;
  sets?: number;
}

export interface RunningTimer {
  machineID: string;
  /** Wall-clock start, so the timer stays right while the phone is locked or the app is closed. */
  startedAt: number;
}

export interface Settings {
  unit: WeightUnit;
  sound: boolean;
  vibration: boolean;
  textSize: TextSize;
  reward: string;
}

export interface StampCardView {
  index: number;
  days: string[];
  complete: boolean;
  reward: string;
}

export interface LogResult {
  entryID: string;
  /** True when this was the first entry of the day, so a new stamp space filled. */
  newStamp: boolean;
  /** True when this stamp completed a card. */
  cardComplete: boolean;
}
