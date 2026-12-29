import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { IconDisc } from '@/components/bits';
import { Image } from '@/components/image';
import { Panel } from '@/components/panel';
import { PillButton } from '@/components/pill-button';
import { Txt } from '@/components/txt';
import { useCareStore } from '@/features/care/store/care-store';

const turtle = require('@/assets/images/art/turtle.png');

const POINTS = [
  { icon: 'person-circle-outline', text: 'Write their profile once: how they communicate, routines, food, what helps.' },
  { icon: 'document-text-outline', text: 'Each time someone steps in, add today’s notes and share one clear sheet.' },
  { icon: 'lock-closed-outline', text: 'Everything stays on this device. No sign-up, no cloud, no tracking.' },
] as const;

export default function WelcomeScreen() {
  const createProfile = useCareStore((s) => s.createProfile);
  const loadExamples = useCareStore((s) => s.loadExamples);

  const start = () => {
    const id = createProfile();
    router.replace('/');
    router.push({ pathname: '/profile/[id]', params: { id, fresh: '1' } });
  };
  const explore = () => {
    loadExamples();
    router.replace('/');
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-10 pb-safe-offset-6 gap-6 flex-grow">
      <Image source={turtle} className="w-56 h-35 self-center" contentFit="contain" accessibilityIgnoresInvertColors />
      <View className="gap-2">
        <Txt variant="display" accessibilityRole="header" style={{ fontSize: 30, lineHeight: 36 }}>
          Handoff Sheet
        </Txt>
        <Txt variant="subtitle" className="text-muted">
          A calm, clear care sheet for anyone who looks after the person you love. Ready to read in two minutes.
        </Txt>
      </View>
      <Panel tone="sage">
        {POINTS.map((p) => (
          <View key={p.icon} className="flex-row items-center gap-3">
            <IconDisc icon={p.icon} size="sm" />
            <Txt variant="body" className="flex-1">
              {p.text}
            </Txt>
          </View>
        ))}
      </Panel>
      <View className="flex-1" />
      <View className="gap-3">
        <PillButton label="Create first profile" icon="add" tone="solid" onPress={start} />
        <PillButton label="Look around with examples" icon="eye-outline" onPress={explore} />
        <Txt variant="meta" className="text-muted text-center">
          Examples can be deleted at any time in Settings.
        </Txt>
      </View>
    </ScrollView>
  );
}
