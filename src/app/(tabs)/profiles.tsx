import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Avatar, Badge } from '@/components/bits';
import { Disclosure } from '@/components/disclosure';
import { Panel } from '@/components/panel';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { ScreenHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useCareStore } from '@/features/care/store/care-store';
import { profileCounts, supportLine } from '@/features/care/utils/stats';

const TILES = [
  { key: 'routines', label: 'Daily tasks', icon: 'list-outline' },
  { key: 'communication', label: 'Comm. notes', icon: 'chatbubbles-outline' },
  { key: 'safety', label: 'Safety details', icon: 'shield-checkmark-outline' },
  { key: 'contacts', label: 'Contacts', icon: 'call-outline' },
] as const;

export default function ProfilesScreen() {
  const profiles = useCareStore((s) => s.profiles);
  const createProfile = useCareStore((s) => s.createProfile);
  const open = (id: string) => router.push({ pathname: '/profile/[id]', params: { id } });
  const add = () => {
    const id = createProfile();
    router.push({ pathname: '/profile/[id]', params: { id, fresh: '1' } });
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-22 gap-6">
      <ScreenHeader
        pill={{ icon: 'people-outline', label: 'Profiles' }}
        title="Your family profiles"
        subtitle="Personalized care for everyone you support."
      />
      <View className="gap-4">
        {profiles.map((p, i) => {
          const counts = profileCounts(p);
          const name = p.name || 'Untitled';
          return (
            <Panel key={p.id} className="gap-4">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Open ${name}'s profile`}
                onPress={() => open(p.id)}
                className="flex-row items-center gap-3">
                <Avatar uri={p.photoUri} name={name} />
                <View className="flex-1 gap-0.5">
                  <Txt variant="title">{name}</Txt>
                  {supportLine(p) ? (
                    <Txt variant="meta" className="text-muted">
                      {supportLine(p)}
                    </Txt>
                  ) : null}
                </View>
                <Badge label="Active" dot />
                <Disclosure />
              </Pressable>
              <View className="flex-row gap-2">
                {TILES.map((t) => (
                  <View key={t.key} className="flex-1 bg-background rounded-2xl py-3 items-center gap-1">
                    <Ionicons name={t.icon} size={18} color={Palette.forest} />
                    <Txt variant="title">{counts[t.key]}</Txt>
                    <Txt variant="tiny" className="text-muted text-center" numberOfLines={1}>
                      {t.label}
                    </Txt>
                  </View>
                ))}
              </View>
              <PillButton label="Manage Profile" tone={i === 0 ? 'solid' : 'soft'} arrow onPress={() => open(p.id)} />
            </Panel>
          );
        })}
        <Pressable accessibilityRole="button" accessibilityLabel="Add a family member" onPress={add}>
          <Panel tone="dashed" className="flex-row items-center gap-4">
            <View className="w-12 h-12 rounded-full bg-moss items-center justify-center">
              <Ionicons name="add" size={26} color={Palette.pine} />
            </View>
            <View className="flex-1">
              <Txt variant="heading">Add a family member</Txt>
              <Txt variant="meta" className="text-muted">
                Create a new care profile
              </Txt>
            </View>
          </Panel>
        </Pressable>
      </View>
    </ScrollView>
  );
}
