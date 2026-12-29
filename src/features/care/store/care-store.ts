import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Handoff, Profile, Settings } from '@/features/care/types/care';
import { newID } from '@/features/care/utils/ids';
import { emptyProfile, exampleData } from '@/features/care/utils/seed';
import { zustandStorage } from '@/lib/storage';

interface CareState {
  profiles: Profile[];
  handoffs: Handoff[];
  settings: Settings;
  createProfile: () => string;
  updateProfile: (id: string, patch: Partial<Profile>) => void;
  deleteProfile: (id: string) => void;
  saveHandoff: (handoff: Handoff) => void;
  deleteHandoff: (id: string) => void;
  loadExamples: () => void;
  updateSettings: (patch: Partial<Settings>) => void;
  deleteAllData: () => void;
}

const defaultSettings: Settings = {
  textScale: 'medium',
  lockEnabled: false,
  onboarded: false,
  firstShareCelebrated: false,
};

export const useCareStore = create<CareState>()(
  persist(
    (set) => ({
      profiles: [],
      handoffs: [],
      settings: defaultSettings,
      createProfile: () => {
        const profile = emptyProfile();
        set((s) => ({ profiles: [...s.profiles, profile], settings: { ...s.settings, onboarded: true } }));
        return profile.id;
      },
      updateProfile: (id, patch) =>
        set((s) => ({
          profiles: s.profiles.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p)),
        })),
      deleteProfile: (id) =>
        set((s) => ({
          profiles: s.profiles.filter((p) => p.id !== id),
          handoffs: s.handoffs.filter((h) => h.profileID !== id),
        })),
      saveHandoff: (handoff) =>
        set((s) => {
          const exists = s.handoffs.some((h) => h.id === handoff.id);
          if (exists) return { handoffs: s.handoffs.map((h) => (h.id === handoff.id ? handoff : h)) };
          return { handoffs: [handoff, ...s.handoffs] };
        }),
      deleteHandoff: (id) => set((s) => ({ handoffs: s.handoffs.filter((h) => h.id !== id) })),
      loadExamples: () =>
        set((s) => {
          const data = exampleData();
          return {
            profiles: [...s.profiles, ...data.profiles],
            handoffs: [...data.handoffs, ...s.handoffs],
            settings: { ...s.settings, onboarded: true },
          };
        }),
      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      deleteAllData: () => set({ profiles: [], handoffs: [], settings: defaultSettings }),
    }),
    { name: 'handoff-sheet', storage: createJSONStorage(() => zustandStorage) },
  ),
);

export function blankHandoff(profileID: string): Handoff {
  return {
    id: newID(),
    profileID,
    helperName: '',
    date: '',
    start: '',
    end: '',
    plan: '',
    mood: '',
    sleep: '',
    notes: '',
    tasks: [],
    sections: ['communication', 'routines', 'food', 'triggers', 'helps', 'medication', 'independence'],
    createdAt: new Date().toISOString(),
  };
}
