import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { IconDisc, InfoChip } from '@/components/bits';
import { Panel } from '@/components/panel';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { ProfileCard } from '@/features/care/components/profile-card';
import { useCareStore } from '@/features/care/store/care-store';
import { isToday, longDate, plural, possessive, shortDate } from '@/features/care/utils/format';
import { handoffCounts, handoffSummary } from '@/features/care/utils/stats';

export default function HomeScreen() {
  const profiles = useCareStore((s) => s.profiles);
  const handoffs = useCareStore((s) => s.handoffs);
  const createProfile = useCareStore((s) => s.createProfile);

  const latest = [...handoffs].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  const latestProfile = latest ? profiles.find((p) => p.id === latest.profileID) : undefined;
  const counts = latest ? handoffCounts(latest) : null;
  const today = latest ? isToday(latest.date || latest.createdAt) : false;

  const addPerson = () => {
    const id = createProfile();
    router.push({ pathname: '/profile/[id]', params: { id, fresh: '1' } });
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-22 gap-6">
      <ScreenHeader
        pill={{ icon: 'calendar-outline', label: `Today, ${shortDate(new Date())}` }}
        title={profiles.length ? plural(profiles.length, 'care guide', 'care guides') : 'Welcome'}
        subtitle={profiles.length ? 'Ready to share' : 'Start with the person you care for'}
      />

      {latest && latestProfile && counts ? (
        <Panel tone="sage" className="gap-4">
          <View className="flex-row items-center gap-3">
            <IconDisc icon="document-text" />
            <View className="flex-1">
              <Txt variant="label" className="text-muted">
                {today ? 'Today’s handoff' : `Last handoff · ${longDate(latest.date || latest.createdAt)}`}
              </Txt>
              <Txt variant="title">{possessive(latestProfile.name)} Care Guide</Txt>
            </View>
          </View>
          <View className="flex-row flex-wrap gap-2">
            <InfoChip icon="checkbox-outline" label={plural(counts.tasks, 'key task', 'key tasks')} />
            <InfoChip icon="chatbubble-ellipses-outline" label={plural(counts.notes, 'note', 'notes')} />
            <InfoChip icon="document-outline" label="1 sheet" />
          </View>
          <Txt variant="body" numberOfLines={2}>
            {handoffSummary(latest, latestProfile)}
          </Txt>
          <PillButton
            label={today ? 'Share Handoff' : 'Open last sheet'}
            tone="solid"
            arrow
            onPress={() => router.push({ pathname: '/handoff/[id]', params: { id: latest.id } })}
          />
        </Panel>
      ) : null}

      {!latest && profiles.length ? (
        <Panel tone="sage" className="gap-4">
          <View className="flex-row items-center gap-3">
            <IconDisc icon="sparkles-outline" />
            <View className="flex-1">
              <Txt variant="label" className="text-muted">
                Your first handoff
              </Txt>
              <Txt variant="title">Ready when you are</Txt>
            </View>
          </View>
          <Txt variant="body">
            Add today’s plan, mood and a few tasks. Allergies, safety and contacts are always put first on the sheet.
          </Txt>
          <PillButton
            label="New Handoff"
            tone="solid"
            arrow
            onPress={() => router.push({ pathname: '/handoff/new', params: { profileID: profiles[0].id } })}
          />
        </Panel>
      ) : null}

      <View className="gap-3">
        <Txt variant="label" className="text-muted">
          Profiles
        </Txt>
        {profiles.map((p) => (
          <ProfileCard key={p.id} profile={p} />
        ))}
        {profiles.length ? null : (
          <Panel tone="dashed" className="gap-4">
            <Txt variant="title">No one here yet</Txt>
            <Txt variant="body" className="text-muted">
              For example: “Sam, 8. Says ‘all done’ when finished. Loves trains. Allergic to peanuts.” Start with just a
              name and add the rest when you have time.
            </Txt>
            <PillButton label="Add a person" icon="add" tone="solid" onPress={addPerson} />
          </Panel>
        )}
      </View>
    </ScrollView>
  );
}
