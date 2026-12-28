import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerAndroid, type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Platform, View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { isoDate } from '@/features/care/utils/ids';
import { longDate, parseISODate, timeOf } from '@/features/care/utils/format';

interface DateTimeFieldProps {
  label: string;
  mode: 'date' | 'time';
  /** date: yyyy-mm-dd; time: "8:00 AM" */
  value: string;
  onChange: (value: string) => void;
}

function parseTime(value: string): Date {
  const d = new Date();
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(value.trim());
  if (!match) return d;
  let h = Number(match[1]) % 12;
  if (match[3].toUpperCase() === 'PM') h += 12;
  d.setHours(h, Number(match[2]), 0, 0);
  return d;
}

function toDate(mode: 'date' | 'time', value: string): Date {
  if (mode === 'time') return parseTime(value);
  return value ? parseISODate(value) : new Date();
}

function fromDate(mode: 'date' | 'time', d: Date): string {
  return mode === 'date' ? isoDate(d) : timeOf(d);
}

/** A date or time row: the compact native picker on iOS, the system dialog on Android. */
export function DateTimeField({ label, mode, value, onChange }: DateTimeFieldProps) {
  const date = toDate(mode, value);
  const handle = (event: DateTimePickerEvent, next?: Date) => {
    if (event.type !== 'set' || !next) return;
    onChange(fromDate(mode, next));
  };

  if (Platform.OS === 'ios') {
    return (
      <View className="flex-row items-center justify-between bg-paper border border-hairline rounded-xl pl-4 pr-2 h-14">
        <Txt variant="label">{label}</Txt>
        <DateTimePicker
          value={date}
          mode={mode}
          display="compact"
          accentColor={Palette.forest}
          themeVariant="light"
          onChange={handle}
        />
      </View>
    );
  }

  const shown = value ? (mode === 'date' ? longDate(value) : value) : 'Choose';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${shown}`}
      onPress={() => DateTimePickerAndroid.open({ value: date, mode, onChange: handle, is24Hour: false })}
      className="flex-row items-center justify-between bg-paper border border-hairline rounded-xl px-4 h-14">
      <Txt variant="label">{label}</Txt>
      <View className="flex-row items-center gap-2">
        <Txt variant="body" className={value ? 'text-foreground' : 'text-muted'}>
          {shown}
        </Txt>
        <Ionicons name={mode === 'date' ? 'calendar-outline' : 'time-outline'} size={18} color={Palette.forest} />
      </View>
    </Pressable>
  );
}
