import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView } from 'react-native';

import { Card } from '@/components/card';
import { ListRow } from '@/components/list-row';
import { BackHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { useGymStore } from '@/features/gym/store/gym-store';
import { formatDayLong } from '@/features/gym/utils/dates';
import { summarize } from '@/features/gym/utils/format';
import { entriesOn } from '@/features/gym/utils/queries';

export default function DayScreen() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const entries = useGymStore((s) => s.entries);
  const machines = useGymStore((s) => s.machines);
  const unit = useGymStore((s) => s.settings.unit);
  const list = entriesOn(entries, day);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-4 gap-6">
      <BackHeader title={formatDayLong(day)} subtitle={list.length > 0 ? 'Stamp earned on this day.' : undefined} />
      {list.length > 0 ? (
        <Card list>
          {list.map((e) => {
            const m = machines.find((x) => x.id === e.machineID);
            return (
              <ListRow
                key={e.id}
                title={m?.name ?? 'Machine'}
                subtitle={m ? summarize(e, m.kind, unit) : ''}
                onPress={() => router.push({ pathname: '/entry/[id]', params: { id: e.id } })}
              />
            );
          })}
        </Card>
      ) : (
        <Card>
          <Txt variant="body">Nothing logged on this day. That’s fine, rest days count too.</Txt>
        </Card>
      )}
    </ScrollView>
  );
}
