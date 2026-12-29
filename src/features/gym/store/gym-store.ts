import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Entry, EntryValues, HelpStep, LogResult, Machine, MachineKind, RunningTimer, Settings } from '@/features/gym/types/gym';
import { dayKey } from '@/features/gym/utils/dates';
import { newID } from '@/features/gym/utils/ids';
import { deleteAllPhotos, deletePhoto } from '@/features/gym/utils/photos';
import { CARD_SIZE, DEFAULT_SETTINGS, blankHelp, starterMachines } from '@/features/gym/utils/seed';
import { gymDays } from '@/features/gym/utils/stamps';
import { zustandStorage } from '@/lib/storage';

interface GymState {
  onboarded: boolean;
  machines: Machine[];
  entries: Entry[];
  timer: RunningTimer | null;
  lapDrafts: Record<string, number>;
  /** The reward text each completed card was earned with, by card index. */
  cardRewards: Record<number, string>;
  settings: Settings;

  finishWelcome: () => void;
  logEntry: (machineID: string, values: EntryValues) => LogResult;
  updateEntry: (id: string, values: EntryValues) => void;
  deleteEntry: (id: string) => void;

  startTimer: (machineID: string) => void;
  stopTimer: () => void;
  setLapDraft: (machineID: string, laps: number) => void;

  addMachine: (kind: MachineKind) => string;
  updateMachine: (id: string, patch: Partial<Pick<Machine, 'name' | 'kind' | 'photo' | 'hidden'>>) => void;
  moveMachine: (id: string, direction: -1 | 1) => void;
  deleteMachine: (id: string) => void;

  updateHelpStep: (machineID: string, stepID: string, patch: Partial<Omit<HelpStep, 'id'>>) => void;
  addHelpStep: (machineID: string) => void;
  removeHelpStep: (machineID: string, stepID: string) => void;

  updateSettings: (patch: Partial<Settings>) => void;
  deleteAllData: () => void;
}

const initial = () => ({
  onboarded: false,
  machines: starterMachines(),
  entries: [] as Entry[],
  timer: null,
  lapDrafts: {},
  cardRewards: {},
  settings: DEFAULT_SETTINGS,
});

const mapMachine = (machines: Machine[], id: string, fn: (m: Machine) => Machine) => machines.map((m) => (m.id === id ? fn(m) : m));

export const useGymStore = create<GymState>()(
  persist(
    (set, get) => ({
      ...initial(),

      finishWelcome: () => set({ onboarded: true }),

      logEntry: (machineID, values) => {
        const today = dayKey();
        const { entries, settings, cardRewards, lapDrafts, timer } = get();
        const newStamp = !entries.some((e) => e.day === today);
        const entry: Entry = { id: newID(), machineID, day: today, createdAt: Date.now(), ...values };
        const next = [...entries, entry];
        const dayCount = gymDays(next).length;
        const cardComplete = newStamp && dayCount % CARD_SIZE === 0;
        const rewards = cardComplete ? { ...cardRewards, [dayCount / CARD_SIZE - 1]: settings.reward } : cardRewards;
        const drafts = { ...lapDrafts };
        delete drafts[machineID];
        set({
          entries: next,
          cardRewards: rewards,
          lapDrafts: drafts,
          timer: timer?.machineID === machineID ? null : timer,
        });
        return { entryID: entry.id, newStamp, cardComplete };
      },

      updateEntry: (id, values) => set((s) => ({ entries: s.entries.map((e) => (e.id === id ? { ...e, ...values } : e)) })),

      deleteEntry: (id) => set((s) => ({ entries: s.entries.filter((e) => e.id !== id) })),

      startTimer: (machineID) => set({ timer: { machineID, startedAt: Date.now() } }),
      stopTimer: () => set({ timer: null }),

      setLapDraft: (machineID, laps) => set((s) => ({ lapDrafts: { ...s.lapDrafts, [machineID]: Math.max(0, laps) } })),

      addMachine: (kind) => {
        const id = newID();
        const machine: Machine = { id, name: 'My machine', kind, hidden: false, custom: true, help: blankHelp() };
        set((s) => ({ machines: [...s.machines, machine] }));
        return id;
      },

      updateMachine: (id, patch) => {
        const old = get().machines.find((m) => m.id === id);
        if (old?.photo && 'photo' in patch && patch.photo !== old.photo) deletePhoto(old.photo);
        set((s) => ({ machines: mapMachine(s.machines, id, (m) => ({ ...m, ...patch })) }));
      },

      moveMachine: (id, direction) =>
        set((s) => {
          const list = [...s.machines];
          const from = list.findIndex((m) => m.id === id);
          const to = from + direction;
          if (from < 0 || to < 0 || to >= list.length) return s;
          [list[from], list[to]] = [list[to], list[from]];
          return { machines: list };
        }),

      deleteMachine: (id) => {
        const machine = get().machines.find((m) => m.id === id);
        deletePhoto(machine?.photo);
        machine?.help.forEach((step) => deletePhoto(step.photo));
        set((s) => ({
          machines: s.machines.filter((m) => m.id !== id),
          entries: s.entries.filter((e) => e.machineID !== id),
          timer: s.timer?.machineID === id ? null : s.timer,
        }));
      },

      updateHelpStep: (machineID, stepID, patch) => {
        const step = get().machines.find((m) => m.id === machineID)?.help.find((h) => h.id === stepID);
        if (step?.photo && 'photo' in patch && patch.photo !== step.photo) deletePhoto(step.photo);
        set((s) => ({
          machines: mapMachine(s.machines, machineID, (m) => ({
            ...m,
            help: m.help.map((h) => (h.id === stepID ? { ...h, ...patch } : h)),
          })),
        }));
      },

      addHelpStep: (machineID) =>
        set((s) => ({
          machines: mapMachine(s.machines, machineID, (m) => (m.help.length >= 4 ? m : { ...m, help: [...m.help, { id: newID(), text: '' }] })),
        })),

      removeHelpStep: (machineID, stepID) => {
        const step = get().machines.find((m) => m.id === machineID)?.help.find((h) => h.id === stepID);
        deletePhoto(step?.photo);
        set((s) => ({ machines: mapMachine(s.machines, machineID, (m) => ({ ...m, help: m.help.filter((h) => h.id !== stepID) })) }));
      },

      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),

      deleteAllData: () => {
        deleteAllPhotos();
        set({ ...initial(), onboarded: true });
      },
    }),
    {
      name: 'gym-buddy-stamps',
      version: 1,
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
