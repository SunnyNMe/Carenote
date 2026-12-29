import * as LocalAuthentication from 'expo-local-authentication';
import { useEffect, useState, type ReactNode } from 'react';
import { AppState, View } from 'react-native';

import { IconDisc } from '@/components/bits';
import { Image } from '@/components/image';
import { PillButton } from '@/components/pill-button';
import { Txt } from '@/components/txt';
import { useCareStore } from '@/features/care/store/care-store';

const turtle = require('@/assets/images/art/turtle.png');

/** Hides the app behind Face ID, fingerprint or the device’s passcode when App lock is on. */
export function LockGate({ children }: { children: ReactNode }) {
  const lockEnabled = useCareStore((s) => s.settings.lockEnabled);
  const [locked, setLocked] = useState(lockEnabled);

  const unlock = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Unlock Handoff Sheet',
      cancelLabel: 'Cancel',
    });
    if (result.success) setLocked(false);
  };

  useEffect(() => {
    if (!lockEnabled) return;
    void unlock();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background') setLocked(true);
      if (state === 'active') void unlock();
    });
    return sub.remove.bind(sub);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lockEnabled]);

  if (!lockEnabled || !locked) return children;
  return (
    <View className="flex-1 bg-background items-center justify-center px-8 gap-6">
      <Image source={turtle} className="w-40 h-25" contentFit="contain" accessibilityIgnoresInvertColors />
      <IconDisc icon="lock-closed" />
      <View className="gap-2 items-center">
        <Txt variant="display" className="text-center">
          Handoff Sheet is locked
        </Txt>
        <Txt variant="subtitle" className="text-muted text-center">
          Care information stays private until you unlock.
        </Txt>
      </View>
      <PillButton label="Unlock" icon="finger-print" tone="solid" onPress={unlock} className="self-stretch" />
    </View>
  );
}
