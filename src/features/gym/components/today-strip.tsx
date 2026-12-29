import { View } from 'react-native';

import { Stamp } from '@/components/stamp';
import { Txt } from '@/components/txt';
import type { Entry, Machine, WeightUnit } from '@/features/gym/types/gym';
import { summarize } from '@/features/gym/utils/format';
import { CARD_SIZE } from '@/features/gym/utils/seed';

interface TodayStripProps {
  today: Entry[];
  machines: Machine[];
  unit: WeightUnit;
  /** Stamps on the card being filled now, today's included. */
  onCard: number;
}

/** Today's stamp on top of the home screen: earned or waiting, with what was logged. */
export function TodayStrip({ today, machines, unit, onCard }: TodayStripProps) {
  const has = today.length > 0;
  const name = (id: string) => machines.find((m) => m.id === id)?.name ?? 'Machine';
  const kind = (id: string) => machines.find((m) => m.id === id)?.kind ?? 'minutes';
  const cardLine = `${onCard} of ${CARD_SIZE} on your stamp card`;
  return (
    <View
      className="flex-row items-center gap-4 rounded-3xl bg-sun-soft p-4"
      accessible
      accessibilityLabel={has ? `Today's stamp earned. ${today.length} workouts today. ${cardLine}.` : `No stamp yet today. Tap a machine below to earn one. ${cardLine}.`}>
      <Stamp size={76} filled={has} />
      <View className="flex-1 gap-1">
        <Txt variant="heading">{has ? 'Today’s stamp is yours!' : 'Today’s stamp is waiting'}</Txt>
        {has ? (
          <View className="gap-0.5">
            {today.slice(-3).map((e) => (
              <Txt key={e.id} variant="meta" numberOfLines={1}>
                {name(e.machineID)}: {summarize(e, kind(e.machineID), unit)}
              </Txt>
            ))}
            {today.length > 3 ? (
              <Txt variant="meta" className="text-muted">
                and {today.length - 3} more
              </Txt>
            ) : null}
          </View>
        ) : (
          <Txt variant="meta">Tap a machine below to start.</Txt>
        )}
        <Txt variant="meta" className="text-muted">
          {cardLine}
        </Txt>
      </View>
    </View>
  );
}
