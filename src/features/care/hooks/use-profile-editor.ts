import { router } from 'expo-router';
import { useEffect } from 'react';

import { useCareStore } from '@/features/care/store/care-store';
import type { Profile } from '@/features/care/types/care';
import { pickPhoto } from '@/features/care/utils/photos';
import { confirmDelete } from '@/lib/confirm';

function isBlank(p: Profile): boolean {
  const texts = [
    p.name,
    p.age,
    p.preferredName,
    p.supportNote,
    p.triggers,
    p.earlySigns,
    p.helps,
    p.avoid,
    p.medication,
    ...Object.values(p.communication),
    ...Object.values(p.food),
    ...Object.values(p.safety),
  ];
  return !p.photoUri && !p.routines.length && !p.contacts.length && !p.independence.length && texts.every((t) => !t.trim());
}

/** Autosaving profile editor: every change goes straight to the store. An untouched new profile is tidied away on leave. */
export function useProfileEditor(id: string) {
  const profile = useCareStore((s) => s.profiles.find((p) => p.id === id));
  const updateProfile = useCareStore((s) => s.updateProfile);
  const removeProfile = useCareStore((s) => s.deleteProfile);

  useEffect(
    () => () => {
      const current = useCareStore.getState().profiles.find((p) => p.id === id);
      if (current && isBlank(current)) useCareStore.getState().deleteProfile(id);
    },
    [id],
  );

  const set = (patch: Partial<Profile>) => updateProfile(id, patch);
  const setNested = <K extends 'communication' | 'food' | 'safety'>(key: K, patch: Partial<Profile[K]>) => {
    if (!profile) return;
    updateProfile(id, { [key]: { ...profile[key], ...patch } } as Partial<Profile>);
  };
  const choosePhoto = async () => {
    const uri = await pickPhoto();
    if (uri) set({ photoUri: uri });
  };
  const askDelete = () =>
    confirmDelete({
      title: `Delete ${profile?.name || 'this profile'}?`,
      message: 'Their profile, photo and all their handoffs will be removed from this device.',
      confirmLabel: 'Delete profile',
      onConfirm: () => {
        router.back();
        removeProfile(id);
      },
    });

  return { profile, set, setNested, choosePhoto, askDelete };
}
