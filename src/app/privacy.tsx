import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Panel } from '@/components/panel';
import { BackHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { DISCLAIMER } from '@/features/care/utils/sheet';

const POINTS = [
  ['Stays on this device', 'Profiles, photos and handoffs are saved only on this device. There is no account and no cloud copy.'],
  ['No ads, analytics or tracking', 'The app does not collect anything about you or the people in your profiles.'],
  ['You decide who sees a sheet', 'A sheet leaves this device only when you share or print it. Share it only with people you trust.'],
  ['Backups are yours', 'Export data creates a file you choose where to keep. It contains private information.'],
  ['Deleting is permanent', 'Delete data in Settings removes every profile, photo and handoff from this device.'],
  ['Not medical advice', DISCLAIMER],
];

export default function PrivacyScreen() {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-6">
      <BackHeader title="Privacy" subtitle="How Handoff Sheet looks after your family’s information." onBack={() => router.back()} />
      <Panel className="gap-5">
        {POINTS.map(([title, body]) => (
          <View key={title} className="gap-1">
            <Txt variant="heading">{title}</Txt>
            <Txt variant="body" className="text-muted">
              {body}
            </Txt>
          </View>
        ))}
      </Panel>
    </ScrollView>
  );
}
