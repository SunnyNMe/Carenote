import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Card } from '@/components/card';
import { TabHeader } from '@/components/screen-header';
import { Stamp } from '@/components/stamp';
import { Txt } from '@/components/txt';
import { Palette, Shadow } from '@/constants/theme';
import { useGymStore } from '@/features/gym/store/gym-store';
import { formatDayShort } from '@/features/gym/utils/dates';
import { CARD_SIZE } from '@/features/gym/utils/seed';
import { stampCards } from '@/features/gym/utils/stamps';

export default function StampsScreen() {
  const entries = useGymStore((s) => s.entries);
  const cardRewards = useGymStore((s) => s.cardRewards);
  const reward = useGymStore((s) => s.settings.reward);

  const cards = stampCards(entries, cardRewards, reward);
  const current = cards[cards.length - 1];
  const done = cards.filter((c) => c.complete).reverse();
  const left = CARD_SIZE - current.days.length;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-6">
      <TabHeader title="Stamp card" subtitle="One stamp for each gym day." />

      <View className="rounded-3xl bg-card p-5 gap-5 border-2 border-dashed border-sun" style={{ boxShadow: Shadow.card }}>
        <View className="flex-row items-center justify-between">
          <Txt variant="heading">Card {current.index + 1}</Txt>
          <Txt variant="label" className="text-muted">
            {current.days.length} of {CARD_SIZE}
          </Txt>
        </View>
        <View className="gap-4" accessible accessibilityLabel={`${current.days.length} of ${CARD_SIZE} spaces filled`}>
          {[0, 1].map((row) => (
            <View key={row} className="flex-row justify-between">
              {Array.from({ length: 5 }, (_, i) => {
                const n = row * 5 + i;
                const day = current.days[n];
                return (
                  <View key={n} className="items-center gap-1">
                    <Stamp size={54} filled={!!day} />
                    <Txt variant="meta" className="text-muted">
                      {day ? formatDayShort(day) : String(n + 1)}
                    </Txt>
                  </View>
                );
              })}
            </View>
          ))}
        </View>
        <View className="flex-row items-center gap-3 rounded-2xl bg-sun-soft p-4">
          <Ionicons name="gift" size={30} color={Palette.sunDeep} />
          <View className="flex-1 gap-0.5">
            <Txt variant="label" className="text-muted">
              Your reward
            </Txt>
            <Txt variant="heading">{reward || 'Not set yet'}</Txt>
            <Txt variant="meta" className="text-muted">
              {left === CARD_SIZE ? 'Your first gym day fills the first space.' : `${left} more gym ${left === 1 ? 'day' : 'days'} to go.`}
            </Txt>
          </View>
        </View>
        {reward ? null : <BigButton label="Choose a reward" icon="gift-outline" tone="soft" onPress={() => router.navigate('/settings')} />}
      </View>

      {done.length > 0 ? (
        <View className="gap-3">
          <Txt variant="heading" accessibilityRole="header">
            Full cards
          </Txt>
          {done.map((c) => (
            <Card key={c.index}>
              <View className="flex-row items-center gap-4">
                <Stamp size={48} filled />
                <View className="flex-1 gap-0.5">
                  <Txt variant="heading">Card {c.index + 1}</Txt>
                  <Txt variant="meta" className="text-muted">
                    {formatDayShort(c.days[0])} to {formatDayShort(c.days[c.days.length - 1])}
                  </Txt>
                  <Txt variant="meta">{c.reward ? `Reward: ${c.reward}` : 'Reward earned'}</Txt>
                </View>
              </View>
            </Card>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}
