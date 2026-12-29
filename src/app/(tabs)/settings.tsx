import { Ionicons } from '@expo/vector-icons';
import { Switch, View } from 'react-native';

import { BigButton, type IconName } from '@/components/big-button';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { KeyboardScroll } from '@/components/keyboard-scroll';
import { SafetyNote } from '@/components/safety-note';
import { TabHeader } from '@/components/screen-header';
import { Segmented } from '@/components/segmented';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useGymStore } from '@/features/gym/store/gym-store';
import type { TextSize, WeightUnit } from '@/features/gym/types/gym';
import { confirmDelete } from '@/lib/confirm';

const UNITS: WeightUnit[] = ['lb', 'kg'];
const SIZES: TextSize[] = ['normal', 'large', 'xlarge'];

export default function SettingsScreen() {
  const settings = useGymStore((s) => s.settings);
  const updateSettings = useGymStore((s) => s.updateSettings);
  const deleteAllData = useGymStore((s) => s.deleteAllData);

  const onDeleteAll = () =>
    confirmDelete({
      title: 'Delete all data?',
      message: 'This removes every workout, stamp, card, photo and machine change from this phone. It cannot be undone.',
      confirmLabel: 'Delete everything',
      onConfirm: deleteAllData,
    });

  return (
    <KeyboardScroll className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-4 pb-safe-offset-22 gap-6" bottomOffset={24}>
      <TabHeader title="Settings" />

      <Card>
        <Label icon="barbell-outline" text="Weight in" />
        <Segmented values={UNITS} labels={['Pounds (lb)', 'Kilograms (kg)']} value={settings.unit} onChange={(unit) => updateSettings({ unit })} />
        <Label icon="text" text="Text size" />
        <Segmented values={SIZES} labels={['Normal', 'Large', 'Extra large']} value={settings.textSize} onChange={(textSize) => updateSettings({ textSize })} />
      </Card>

      <Card>
        <Toggle icon="musical-note" text="Stamp sound" value={settings.sound} onChange={(sound) => updateSettings({ sound })} />
        <View className="h-px bg-border" />
        <Toggle icon="phone-portrait-outline" text="Vibration" value={settings.vibration} onChange={(vibration) => updateSettings({ vibration })} />
      </Card>

      <Card>
        <Label icon="gift-outline" text="Reward for a full card" />
        <Field
          value={settings.reward}
          onChangeText={(reward) => updateSettings({ reward })}
          placeholder="For example: Smoothie"
          accessibilityLabel="Reward for a full card"
          maxLength={40}
          returnKeyType="done"
        />
        <Txt variant="meta" className="text-muted">
          You get it after 10 gym days.
        </Txt>
      </Card>

      <SafetyNote />

      <Card>
        <Label icon="lock-closed-outline" text="Your privacy" />
        <Txt variant="body">Everything stays on this phone. No account, no ads, no tracking, and it works without internet.</Txt>
      </Card>

      <BigButton label="Delete all data" icon="trash-outline" tone="danger" onPress={onDeleteAll} accessibilityHint="Asks before deleting" />
    </KeyboardScroll>
  );
}

function Label({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View className="flex-row items-center gap-2">
      <Ionicons name={icon} size={22} color={Palette.coral} />
      <Txt variant="heading">{text}</Txt>
    </View>
  );
}

function Toggle({ icon, text, value, onChange }: { icon: IconName; text: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View className="flex-row items-center gap-3 min-h-12">
      <Ionicons name={icon} size={22} color={Palette.coral} />
      <Txt variant="heading" className="flex-1">
        {text}
      </Txt>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={text}
        trackColor={{ true: Palette.coral, false: Palette.hairline }}
        thumbColor={Palette.white}
        ios_backgroundColor={Palette.hairline}
      />
    </View>
  );
}
