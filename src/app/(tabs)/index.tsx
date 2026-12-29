import { router, useFocusEffect } from 'expo-router';
import { useRef } from 'react';
import { ScrollView } from 'react-native';

import { BigButton } from '@/components/big-button';
import { TabHeader } from '@/components/screen-header';
import { MachineCard } from '@/features/gym/components/machine-card';
import { TodayStrip } from '@/features/gym/components/today-strip';
import { useGymStore } from '@/features/gym/store/gym-store';
import { dayKey, formatDayLong } from '@/features/gym/utils/dates';
import { entriesOn, lastEntryFor } from '@/features/gym/utils/queries';
import { CARD_SIZE } from '@/features/gym/utils/seed';
import { gymDays } from '@/features/gym/utils/stamps';

export default function TodayScreen() {
  const machines = useGymStore((s) => s.machines);
  const entries = useGymStore((s) => s.entries);
  const timer = useGymStore((s) => s.timer);
  const unit = useGymStore((s) => s.settings.unit);

  const today = dayKey();
  const todays = entriesOn(entries, today);
  const dayCount = gymDays(entries).length;
  const onCard = dayCount === 0 ? 0 : ((dayCount - 1) % CARD_SIZE) + 1;
  const visible = machines.filter((m) => !m.hidden);
  const scrollRef = useRef<ScrollView>(null);

  // Coming back from a workout, show today's stamp at the top again.
  useFocusEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  });

  return (
    <ScrollView ref={scrollRef} className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-32 gap-5">
      <TabHeader title="Today" subtitle={formatDayLong(today)} />
      <TodayStrip today={todays} machines={machines} unit={unit} onCard={todays.length > 0 ? onCard : dayCount % CARD_SIZE} />
      {visible.map((m) => (
        <MachineCard
          key={m.id}
          machine={m}
          last={lastEntryFor(entries, m.id)}
          doneToday={todays.some((e) => e.machineID === m.id)}
          timer={timer}
          unit={unit}
          onPress={() => router.push({ pathname: '/log/[id]', params: { id: m.id } })}
        />
      ))}
      <BigButton label="Edit machines" icon="create-outline" tone="plain" onPress={() => router.push('/machines')} />
    </ScrollView>
  );
}
