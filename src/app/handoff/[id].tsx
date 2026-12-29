import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { Presets } from 'react-native-pulsar';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { PillButton } from '@/components/pill-button';
import { BackHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { FirstShareCelebration } from '@/features/care/components/first-share-celebration';
import { SheetView } from '@/features/care/components/sheet-view';
import { useCareStore } from '@/features/care/store/care-store';
import { possessive } from '@/features/care/utils/format';
import { printSheet, sharePDF } from '@/features/care/utils/pdf';
import { buildSheet } from '@/features/care/utils/sheet';
import { durations, easings, timing } from '@/lib/motion';

const PRIVACY_NOTE = 'This sheet contains private information. Share it only with people you trust.';

export default function SheetPreviewScreen() {
  const { id, fresh } = useLocalSearchParams<{ id: string; fresh?: string }>();
  const handoff = useCareStore((s) => s.handoffs.find((h) => h.id === id));
  const profile = useCareStore((s) => s.profiles.find((p) => p.id === handoff?.profileID));
  const celebrated = useCareStore((s) => s.settings.firstShareCelebrated);
  const updateSettings = useCareStore((s) => s.updateSettings);
  const [busy, setBusy] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const isFresh = fresh === '1';
  const lift = useSharedValue(isFresh ? 48 : 0);
  const fade = useSharedValue(isFresh ? 0 : 1);
  const stamp = useSharedValue(isFresh ? 0.94 : 1);

  useEffect(() => {
    if (!isFresh) return;
    lift.set(withTiming(0, { duration: durations.draw, easing: easings.enter }));
    fade.set(withTiming(1, timing.enter));
    stamp.set(withDelay(durations.draw - 100, withTiming(1, timing.enter)));
    const t = setTimeout(() => Presets.System.notificationSuccess(), durations.draw);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const paperStyle = useAnimatedStyle(() => ({ opacity: fade.get(), transform: [{ translateY: lift.get() }] }));
  const safetyStyle = useAnimatedStyle(() => ({ transform: [{ scale: stamp.get() }] }));

  if (!handoff || !profile) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-2 pb-safe-offset-4 gap-6">
        <BackHeader title="Sheet not found" subtitle="It may have been deleted." onBack={() => router.back()} />
      </View>
    );
  }

  const model = buildSheet(profile, handoff);

  const share = () =>
    Alert.alert('Before you share', PRIVACY_NOTE, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Share PDF',
        onPress: async () => {
          setBusy(true);
          try {
            await sharePDF(profile, handoff);
            if (!celebrated) {
              updateSettings({ firstShareCelebrated: true });
              setCelebrate(true);
            }
          } catch {
            Alert.alert('Couldn’t make the PDF', 'Please try again.');
          } finally {
            setBusy(false);
          }
        },
      },
    ]);

  const print = () =>
    Alert.alert('Before you print', PRIVACY_NOTE, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Print', onPress: () => void printSheet(profile, handoff).catch(() => undefined) },
    ]);

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
        <BackHeader
          title={isFresh ? 'Sheet ready' : `${possessive(model.name)} sheet`}
          subtitle={isFresh ? 'Check it over, then share it as a PDF.' : model.handoffLine || 'Care sheet'}
          onBack={() => router.back()}
        />
        <Animated.View style={paperStyle}>
          <SheetView model={model} photoUri={profile.photoUri} safetyStyle={safetyStyle} />
        </Animated.View>
        <View className="gap-3">
          <PillButton label={busy ? 'Making PDF…' : 'Share PDF'} icon="share-outline" tone="solid" onPress={share} disabled={busy} />
          <View className="flex-row gap-3">
            <PillButton label="Print" icon="print-outline" onPress={print} className="flex-1" />
            <PillButton
              label="Edit"
              icon="create-outline"
              className="flex-1"
              onPress={() => router.push({ pathname: '/handoff/new', params: { profileID: profile.id, edit: handoff.id } })}
            />
          </View>
          <Txt variant="meta" className="text-muted text-center">
            {PRIVACY_NOTE}
          </Txt>
        </View>
      </ScrollView>
      <View pointerEvents="none" className="absolute top-0 left-0 right-0 pt-safe bg-background" />
      {celebrate ? <FirstShareCelebration onDone={() => setCelebrate(false)} /> : null}
    </View>
  );
}
