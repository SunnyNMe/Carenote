import { router } from 'expo-router';
import { useState } from 'react';

import { blankHandoff, useCareStore } from '@/features/care/store/care-store';
import type { Handoff, SectionKey } from '@/features/care/types/care';
import { isoDate, newID } from '@/features/care/utils/ids';

interface Params {
  profileID?: string;
  from?: string;
  edit?: string;
}

/** Draft state for New Handoff. Duplicating copies the old sheet with today's date; editing changes it in place. */
export function useHandoffForm({ profileID, from, edit }: Params) {
  const handoffs = useCareStore((s) => s.handoffs);
  const profiles = useCareStore((s) => s.profiles);
  const saveHandoff = useCareStore((s) => s.saveHandoff);

  const [draft, setDraft] = useState<Handoff>(() => {
    const existing = edit ? handoffs.find((h) => h.id === edit) : undefined;
    if (existing) return existing;
    const source = from ? handoffs.find((h) => h.id === from) : undefined;
    if (source) {
      return {
        ...source,
        id: newID(),
        date: isoDate(new Date()),
        tasks: source.tasks.map((t) => ({ ...t, id: newID() })),
        createdAt: new Date().toISOString(),
      };
    }
    const previous = handoffs.find((h) => h.profileID === profileID);
    return {
      ...blankHandoff(profileID ?? ''),
      date: isoDate(new Date()),
      sections: previous?.sections ?? blankHandoff('').sections,
    };
  });

  const profile = profiles.find((p) => p.id === draft.profileID);
  const set = (patch: Partial<Handoff>) => setDraft((d) => ({ ...d, ...patch }));
  const toggleSection = (key: SectionKey) =>
    set({ sections: draft.sections.includes(key) ? draft.sections.filter((k) => k !== key) : [...draft.sections, key] });
  const addTask = () => set({ tasks: [...draft.tasks, { id: newID(), text: '' }] });
  const setTask = (id: string, text: string) => set({ tasks: draft.tasks.map((t) => (t.id === id ? { ...t, text } : t)) });
  const dropTask = (id: string) => set({ tasks: draft.tasks.filter((t) => t.id !== id) });

  const preview = () => {
    const clean = { ...draft, tasks: draft.tasks.filter((t) => t.text.trim()) };
    saveHandoff(clean);
    router.replace({ pathname: '/handoff/[id]', params: { id: clean.id, fresh: '1' } });
  };

  return { draft, profile, set, toggleSection, addTask, setTask, dropTask, preview, isEdit: Boolean(edit) };
}
