import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Card } from '@/components/card';
import { Pressable } from '@/components/pressable';
import { TabHeader } from '@/components/screen-header';
import { Stamp } from '@/components/stamp';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useGymStore } from '@/features/gym/store/gym-store';
import { dayKey, formatDayLong, formatMonth, monthGrid, parseDay } from '@/features/gym/utils/dates';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function HistoryScreen() {
  const entries = useGymStore((s) => s.entries);
  const machines = useGymStore((s) => s.machines);
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  const today = dayKey();
  const shown = new Date(cursor.year, cursor.month, 1);
  const prefix = `${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}`;
  const monthEntries = entries.filter((e) => e.day.startsWith(prefix));
  const gymDays = new Set(monthEntries.map((e) => e.day));
  const kindOf = (id: string) => machines.find((m) => m.id === id)?.kind;
  const minutes = monthEntries.filter((e) => kindOf(e.machineID) === 'minutes').reduce((n, e) => n + (e.minutes ?? 0), 0);
  const laps = monthEntries.filter((e) => kindOf(e.machineID) === 'laps').reduce((n, e) => n + (e.laps ?? 0), 0);
  const isThisMonth = today.startsWith(prefix);

  const move = (delta: number) => {
    const d = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: d.getFullYear(), month: d.getMonth() });
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-6">
      <TabHeader title="History" subtitle="Tap a day to see or change it." />

      <Card>
        <View className="flex-row items-center justify-between gap-2">
          <Pressable onPress={() => move(-1)} accessibilityRole="button" accessibilityLabel="Previous month" className="w-14 h-14 rounded-full bg-coral-soft items-center justify-center">
            <Ionicons name="arrow-back" size={26} color={Palette.ink} />
          </Pressable>
          <Txt variant="title" accessibilityRole="header" className="flex-1 text-center">
            {formatMonth(shown)}
          </Txt>
          <Pressable
            onPress={() => move(1)}
            isDisabled={isThisMonth}
            accessibilityRole="button"
            accessibilityLabel="Next month"
            className="w-14 h-14 rounded-full bg-coral-soft items-center justify-center">
            <Ionicons name="arrow-forward" size={26} color={isThisMonth ? Palette.placeholder : Palette.ink} />
          </Pressable>
        </View>

        <View className="flex-row">
          {WEEKDAYS.map((w, i) => (
            <View key={i} className="flex-1 items-center" accessibilityElementsHidden importantForAccessibility="no">
              <Txt variant="label" className="text-muted">
                {w}
              </Txt>
            </View>
          ))}
        </View>
        <View className="gap-1">
          {monthGrid(cursor.year, cursor.month).map((week, wi) => (
            <View key={wi} className="flex-row">
              {week.map((day, di) => {
                if (!day) return <View key={di} className="flex-1 aspect-square" />;
                const has = gymDays.has(day);
                const future = day > today;
                const label = `${WEEKDAY_NAMES[parseDay(day).getDay()]}, ${formatDayLong(day)}${has ? ', gym day' : ''}`;
                return (
                  <Pressable
                    key={di}
                    onPress={() => router.push({ pathname: '/day/[day]', params: { day } })}
                    isDisabled={future}
                    accessibilityRole="button"
                    accessibilityLabel={label}
                    className={`flex-1 aspect-square items-center justify-center rounded-2xl ${day === today ? 'border-2 border-coral' : ''}`}>
                    {has ? <Stamp size={38} filled /> : null}
                    <View className="absolute inset-0 items-center justify-center">
                      <Txt variant="label" style={{ color: future ? Palette.placeholder : Palette.ink }}>
                        {String(parseDay(day).getDate())}
                      </Txt>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      </Card>

      <View className="gap-3">
        <Txt variant="heading" accessibilityRole="header">
          This month
        </Txt>
        <View className="flex-row gap-3">
          <Total icon="calendar" label={gymDays.size === 1 ? 'visit' : 'visits'} value={gymDays.size} />
          <Total icon="timer-outline" label="minutes" value={minutes} />
          <Total icon="repeat" label={laps === 1 ? 'lap' : 'laps'} value={laps} />
        </View>
      </View>
    </ScrollView>
  );
}

function Total({ icon, label, value }: { icon: 'calendar' | 'timer-outline' | 'repeat'; label: string; value: number }) {
  return (
    <View className="flex-1 items-center gap-1 rounded-3xl bg-coral-soft py-4 px-2" accessible accessibilityLabel={`${value} ${label}`}>
      <Ionicons name={icon} size={26} color={Palette.coral} />
      <Txt variant="title">{String(value)}</Txt>
      <Txt variant="meta" className="text-muted">
        {label}
      </Txt>
    </View>
  );
}
