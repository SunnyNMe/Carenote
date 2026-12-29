import { Ionicons } from '@expo/vector-icons';
import { File, Paths } from 'expo-file-system';
import * as LocalAuthentication from 'expo-local-authentication';
import { router } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { Switch } from 'heroui-native';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';

import { IconDisc, type IconName } from '@/components/bits';
import { PillSegments } from '@/components/choice-chips';
import { Panel } from '@/components/panel';
import { Pressable } from '@/components/pressable';
import { ScreenHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useCareStore } from '@/features/care/store/care-store';
import type { TextScale } from '@/features/care/types/care';
import { isoDate } from '@/features/care/utils/ids';
import { longDate } from '@/features/care/utils/format';
import { deleteAllPhotos } from '@/features/care/utils/photos';
import { DISCLAIMER } from '@/features/care/utils/sheet';
import { confirmDelete } from '@/lib/confirm';

function CardHead({ icon, kicker, title, body }: { icon: IconName; kicker: string; title: string; body?: string }) {
  return (
    <View className="flex-row items-start gap-3">
      <IconDisc icon={icon} />
      <View className="flex-1 gap-0.5">
        <Txt variant="label" className="text-muted">
          {kicker}
        </Txt>
        <Txt variant="title">{title}</Txt>
        {body ? (
          <Txt variant="meta" className="text-muted">
            {body}
          </Txt>
        ) : null}
      </View>
    </View>
  );
}

function Tile({ icon, title, value, onPress, danger }: { icon: IconName; title: string; value: string; onPress?: () => void; danger?: boolean }) {
  const content = (
    <>
      <Ionicons name={icon} size={20} color={danger ? Palette.clay : Palette.forest} />
      <Txt variant="label" className={danger ? 'text-danger' : 'text-foreground'}>
        {title}
      </Txt>
      <Txt variant="tiny" className="text-muted">
        {value}
      </Txt>
    </>
  );
  if (!onPress) {
    return (
      <View className="flex-1 bg-paper rounded-2xl p-3 gap-1" accessible accessibilityLabel={`${title}: ${value}`}>
        {content}
      </View>
    );
  }
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${title}. ${value}`} onPress={onPress} className="flex-1 bg-paper rounded-2xl p-3 gap-1">
      {content}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const settings = useCareStore((s) => s.settings);
  const updateSettings = useCareStore((s) => s.updateSettings);
  const deleteAllData = useCareStore((s) => s.deleteAllData);
  const [method, setMethod] = useState('Passcode');

  useEffect(() => {
    void LocalAuthentication.supportedAuthenticationTypesAsync().then((types) => {
      const T = LocalAuthentication.AuthenticationType;
      if (types.includes(T.FACIAL_RECOGNITION)) setMethod('Face ID');
      else if (types.includes(T.FINGERPRINT)) setMethod('Fingerprint');
    });
  }, []);

  const toggleLock = async (on: boolean) => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: on ? 'Turn on App lock' : 'Turn off App lock',
    });
    if (!result.success) {
      if (result.error === 'not_enrolled' || result.error === 'passcode_not_set') {
        Alert.alert('Set up a lock first', 'Set up Face ID, a fingerprint or a passcode in your device’s settings, then try again.');
      }
      return;
    }
    updateSettings({ lockEnabled: on });
  };

  const exportData = async () => {
    const { profiles, handoffs } = useCareStore.getState();
    const file = new File(Paths.cache, `handoff-sheet-backup-${isoDate(new Date())}.json`);
    if (file.exists) file.delete();
    file.create();
    file.write(JSON.stringify({ app: 'Handoff Sheet', exportedAt: new Date().toISOString(), profiles, handoffs }, null, 2));
    Alert.alert('Private information', 'This backup contains private information. Keep it somewhere only you can reach.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Continue',
        onPress: async () => {
          await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: 'Save backup' });
          updateSettings({ lastExport: new Date().toISOString() });
        },
      },
    ]);
  };

  const wipe = () =>
    confirmDelete({
      title: 'Delete all data?',
      message: 'Every profile, photo and handoff on this device will be permanently removed. This can’t be undone.',
      confirmLabel: 'Delete everything',
      onConfirm: () => {
        deleteAllPhotos();
        deleteAllData();
        router.replace('/welcome');
      },
    });

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-22 gap-6">
      <ScreenHeader title="Settings" subtitle="A safer, calmer experience for your family" />

      <Panel tone="sage" className="gap-4">
        <CardHead icon="shield-checkmark" kicker="Privacy" title="You’re in control" body="Care information never leaves this device unless you share a sheet." />
        <View className="flex-row gap-2">
          <Tile icon="phone-portrait-outline" title="Storage" value="On this device" />
          <Tile icon="eye-off-outline" title="Tracking" value="None" />
          <Tile icon="information-circle-outline" title="Privacy" value="Read more" onPress={() => router.push('/privacy')} />
        </View>
      </Panel>

      <Panel tone="sage" className="gap-4">
        <CardHead icon="lock-closed" kicker="App lock" title="Keep their details safe" />
        <View className="bg-paper rounded-2xl px-4 py-3 gap-3">
          <View className="flex-row items-center gap-3">
            <View className="flex-1">
              <Txt variant="heading">App lock</Txt>
              <Txt variant="meta" className="text-muted">
                {settings.lockEnabled ? 'Enabled' : 'Off'}
              </Txt>
            </View>
            <Switch isSelected={settings.lockEnabled} onSelectedChange={(on) => void toggleLock(on)} accessibilityLabel="App lock" />
          </View>
          <View className="h-px bg-hairline" />
          <View className="flex-row items-center justify-between">
            <Txt variant="body">Lock method</Txt>
            <Txt variant="label" className="text-accent">
              {method}
            </Txt>
          </View>
        </View>
        <Txt variant="meta" className="text-muted">
          Uses {method} from your device. You can change it in your device’s settings.
        </Txt>
      </Panel>

      <Panel tone="sage" className="gap-4">
        <CardHead icon="text" kicker="Appearance" title="Text size" body="Also follows your device’s text size." />
        <PillSegments<TextScale>
          value={settings.textScale}
          onChange={(textScale) => updateSettings({ textScale })}
          options={[
            { value: 'small', label: 'Small', prefix: 'Aa' },
            { value: 'medium', label: 'Medium', prefix: 'Aa' },
            { value: 'large', label: 'Large', prefix: 'Aa' },
          ]}
        />
      </Panel>

      <Panel tone="sage" className="gap-4">
        <CardHead icon="folder-open" kicker="Data management" title="Your data, your choice" />
        <View className="flex-row gap-2">
          <Tile
            icon="download-outline"
            title="Export data"
            value={settings.lastExport ? `Last export ${longDate(new Date(settings.lastExport))}` : 'Save a backup file'}
            onPress={() => void exportData()}
          />
          <Tile icon="trash-outline" title="Delete data" value="Permanently remove" onPress={wipe} danger />
        </View>
      </Panel>

      <View className="flex-row gap-3 px-1">
        <Ionicons name="medkit-outline" size={18} color={Palette.muted} />
        <Txt variant="meta" className="flex-1 text-muted">
          {DISCLAIMER}
        </Txt>
      </View>
    </ScrollView>
  );
}
