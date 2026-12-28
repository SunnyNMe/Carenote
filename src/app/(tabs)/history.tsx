import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';

import { Avatar, Badge, InfoChip } from '@/components/bits';
import { ChoiceChips } from '@/components/choice-chips';
import { Panel } from '@/components/panel';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { ScreenHeader } from '@/components/screen-header';
import { Txt, useTextScale } from '@/components/txt';
import { FontFamily, Glyphs, Palette } from '@/constants/theme';
import { useCareStore } from '@/features/care/store/care-store';
import type { Handoff } from '@/features/care/types/care';
import { longDate, monthHeading, plural, possessive, timeOf } from '@/features/care/utils/format';
import { handoffCounts, handoffSummary } from '@/features/care/utils/stats';

const ALL = 'All';

export default function HistoryScreen() {
  const profiles = useCareStore((s) => s.profiles);
  const handoffs = useCareStore((s) => s.handoffs);
  const scale = useTextScale();
  const [query, setQuery] = useState('');
  const [person, setPerson] = useState(ALL);
  const [newestFirst, setNewestFirst] = useState(true);

  const nameOf = (h: Handoff) => profiles.find((p) => p.id === h.profileID)?.name || 'Untitled';
  const sortKey = (h: Handoff) => `${h.date || h.createdAt.slice(0, 10)}|${h.createdAt}`;
  const sorted = [...handoffs].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
  const latestID = sorted[0]?.id;
  const q = query.trim().toLowerCase();
  const visible = sorted
    .filter((h) => person === ALL || nameOf(h) === person)
    .filter((h) => !q || [nameOf(h), h.helperName, h.plan, h.notes, h.mood].join(' ').toLowerCase().includes(q));
  if (!newestFirst) visible.reverse();

  const groups: { month: string; items: Handoff[] }[] = [];
  visible.forEach((h) => {
    const month = monthHeading(h.date || h.createdAt);
    const last = groups[groups.length - 1];
    if (last?.month === month) last.items.push(h);
    else groups.push({ month, items: [h] });
  });

  const names = [ALL, ...profiles.map((p) => p.name || 'Untitled')];

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-22 gap-6"
      keyboardShouldPersistTaps="handled">
      <ScreenHeader title="History" subtitle="View past handoffs and duplicate previous sheets to save time." />

      <Panel tone="sage">
        <View className="flex-row items-center gap-2 bg-paper rounded-full px-4 h-12">
          <Ionicons name="search" size={18} color={Palette.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search handoffs…"
            placeholderTextColor={Palette.placeholder}
            accessibilityLabel="Search handoffs"
            className="flex-1 text-foreground leading-none"
            style={{ fontFamily: FontFamily.body, fontSize: 15 * scale }}
            returnKeyType="search"
          />
        </View>
        <View className="flex-row items-start gap-2">
          <View className="flex-1">
            <ChoiceChips options={names} value={person} onChange={setPerson} />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={newestFirst ? 'Sorted newest first' : 'Sorted oldest first'}
            onPress={() => setNewestFirst(!newestFirst)}
            className="flex-row items-center gap-1 bg-paper border border-hairline rounded-full px-3.5 h-10">
            <Txt variant="label">Date</Txt>
            <Ionicons name={newestFirst ? Glyphs.down : Glyphs.up} size={16} color={Palette.pine} />
          </Pressable>
        </View>
      </Panel>

      {groups.map((g) => (
        <View key={g.month} className="gap-3">
          <Txt variant="heading">{g.month}</Txt>
          {g.items.map((h) => {
            const profile = profiles.find((p) => p.id === h.profileID);
            const counts = handoffCounts(h);
            const when = new Date(h.createdAt);
            return (
              <Panel key={h.id} className="gap-3">
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${possessive(nameOf(h))} sheet from ${longDate(h.date || h.createdAt)}`}
                  onPress={() => router.push({ pathname: '/handoff/[id]', params: { id: h.id } })}
                  className="gap-3">
                  <View className="flex-row items-center gap-3">
                    <Avatar uri={profile?.photoUri} name={nameOf(h)} size="sm" />
                    <View className="flex-1 gap-0.5">
                      <Txt variant="heading">{possessive(nameOf(h))} Care Guide</Txt>
                      <View className="flex-row items-center gap-1.5">
                        <Ionicons name="calendar-outline" size={13} color={Palette.muted} />
                        <Txt variant="meta" className="text-muted">
                          {longDate(h.date || h.createdAt)}
                          {` · ${h.start || timeOf(when)}`}
                        </Txt>
                      </View>
                    </View>
                    {h.id === latestID ? <Badge label="Latest" /> : null}
                  </View>
                  <Txt variant="body" numberOfLines={2}>
                    {h.helperName ? `For ${h.helperName}. ` : ''}
                    {handoffSummary(h, profile)}
                  </Txt>
                  <View className="flex-row flex-wrap gap-2">
                    <InfoChip icon="checkbox-outline" label={plural(counts.tasks, 'task', 'tasks')} />
                    <InfoChip icon="chatbubble-ellipses-outline" label={plural(counts.notes, 'note', 'notes')} />
                    <InfoChip icon="document-outline" label="1 sheet" />
                  </View>
                </Pressable>
                <PillButton
                  label="Duplicate Sheet"
                  icon="copy-outline"
                  onPress={() =>
                    router.push({ pathname: '/handoff/new', params: { profileID: h.profileID, from: h.id } })
                  }
                />
              </Panel>
            );
          })}
        </View>
      ))}

      {groups.length ? null : (
        <Panel tone="dashed" className="items-center gap-2 py-8">
          <Ionicons name="time-outline" size={30} color={Palette.forest} />
          <Txt variant="title" className="text-center">
            {handoffs.length ? 'No matches' : 'No handoffs yet'}
          </Txt>
          <Txt variant="body" className="text-muted text-center">
            {handoffs.length
              ? 'Try another name or word.'
              : 'Every sheet you make is kept here, so next time you can duplicate it and only change what’s new.'}
          </Txt>
        </Panel>
      )}
    </ScrollView>
  );
}
