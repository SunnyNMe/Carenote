import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { Presets } from 'react-native-pulsar';

import { useGymStore } from '@/features/gym/store/gym-store';

const vibrationOn = () => useGymStore.getState().settings.vibration;

export function tapHaptic(): void {
  if (vibrationOn()) Presets.System.selection();
}

export function successHaptic(): void {
  if (vibrationOn()) Presets.System.notificationSuccess();
}

export function warningHaptic(): void {
  if (vibrationOn()) Presets.System.notificationWarning();
}

let player: AudioPlayer | null = null;

/** The stamp chime. Mixes with the user's music and respects the silent switch. */
export function playStampSound(): void {
  if (!useGymStore.getState().settings.sound) return;
  try {
    if (!player) {
      void setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => undefined);
      player = createAudioPlayer(require('@/assets/sounds/stamp.wav'));
    }
    void player.seekTo(0);
    player.play();
  } catch {
    // Sound is a nicety; never let it break logging.
  }
}
