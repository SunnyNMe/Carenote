import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Avatar, EssentialsMeter } from '@/components/bits';
import { Disclosure } from '@/components/disclosure';
import { Panel } from '@/components/panel';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import type { Profile } from '@/features/care/types/care';
import { longDate } from '@/features/care/utils/format';
import { essentials, supportLine } from '@/features/care/utils/stats';

/** Home's person card: photo, name, last updated, essentials meter, and the big New Handoff button. */
export function ProfileCard({ profile }: { profile: Profile }) {
  const e = essentials(profile);
  const name = profile.name || 'Untitled';
  return (
    <Panel>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${name}'s profile`}
        onPress={() => router.push({ pathname: '/profile/[id]', params: { id: profile.id } })}
        className="flex-row items-center gap-3">
        <Avatar uri={profile.photoUri} name={name} />
        <View className="flex-1 gap-0.5">
          <Txt variant="heading">{name}</Txt>
          {supportLine(profile) ? (
            <Txt variant="meta" className="text-muted">
              {supportLine(profile)}
            </Txt>
          ) : null}
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="calendar-outline" size={13} color={Palette.muted} />
            <Txt variant="meta" className="text-muted">
              Last updated {longDate(new Date(profile.updatedAt))}
            </Txt>
          </View>
        </View>
        <EssentialsMeter done={e.done} total={e.total} />
        <Disclosure />
      </Pressable>
      <PillButton
        label="New Handoff"
        icon="share-outline"
        onPress={() => router.push({ pathname: '/handoff/new', params: { profileID: profile.id } })}
      />
    </Panel>
  );
}
